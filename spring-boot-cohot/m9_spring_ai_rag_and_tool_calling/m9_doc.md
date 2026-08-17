# Module 9: Spring AI, RAG and Tool Calling

## 1. Introduction to Spring AI
Spring AI provides a Spring-friendly API and abstractions for developing AI applications, integrating portable AI features across models (OpenAI, Ollama, Anthropic, Bedrock) into Spring Boot services.

---

## 2. Core Components & Architecture

### Chat Models (`ChatModel` / `ChatClient`)
Fluid API for interacting with Large Language Models (LLMs).

```java
@RestController
@RequestMapping("/ai")
public class ChatController {

    private final ChatClient chatClient;

    public ChatController(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    @GetMapping("/prompt")
    public String generate(@RequestParam String message) {
        return chatClient.prompt()
                .user(message)
                .call()
                .content();
    }
}
```

---

## 3. Retrieval-Augmented Generation (RAG)

RAG connects LLMs with external custom data (documents, databases) to answer context-specific questions accurately without fine-tuning.

```text
[ Document ] ──> [ ETL Pipeline / Text Splitter ] ──> [ VectorStore (pgvector / Chroma) ]
                                                                 │
[ User Prompt ] ──> [ Retrieve Context ] ────────────────────────┘
                          │
                          ▼
                 [ Augmented Prompt ] ──> [ LLM ] ──> [ Response ]
```

### Implementing RAG with `VectorStore`
```java
@Service
public class RagService {

    private final ChatClient chatClient;
    private final VectorStore vectorStore;

    public RagService(ChatClient.Builder builder, VectorStore vectorStore) {
        this.chatClient = builder.build();
        this.vectorStore = vectorStore;
    }

    public String askWithContext(String query) {
        List<Document> similarDocs = vectorStore.similaritySearch(
                SearchRequest.query(query).withTopK(3)
        );

        String context = similarDocs.stream()
                .map(Document::getContent)
                .collect(Collectors.joining("\n"));

        return chatClient.prompt()
                .user(userSpec -> userSpec.text("""
                    Answer the question based ONLY on the given context:
                    Context: {context}
                    Question: {query}
                    """)
                    .param("context", context)
                    .param("query", query))
                .call()
                .content();
    }
}
```

---

## 4. Function / Tool Calling

Tool calling allows LLMs to invoke external Java methods/APIs dynamically when required to fetch live data or trigger actions.

### Defining a Function Bean
```java
@Configuration
public class ToolsConfig {

    @Bean
    @Description("Fetch current order status by order ID")
    public Function<OrderStatusRequest, OrderStatusResponse> orderStatusTool(OrderService orderService) {
        return request -> orderService.getStatus(request.orderId());
    }
}

public record OrderStatusRequest(String orderId) {}
public record OrderStatusResponse(String orderId, String status) {}
```

### Executing Chat with Tool Calling
```java
@GetMapping("/chat-with-tool")
public String chatWithTool(@RequestParam String prompt) {
    return chatClient.prompt()
            .user(prompt)
            .functions("orderStatusTool") // Enable the registered tool bean
            .call()
            .content();
}
```

---

## 5. Key Best Practices
- **Embedding Models**: Use lightweight embedding models (e.g., `text-embedding-ada-002`, `nomic-embed-text`) for vector indexing.
- **Vector Stores**: Support for PgVector, Redis, Chroma, Qdrant, Pinecone via Spring Data-like repository abstractions.
- **Structured Output Parsing**: Use `BeanOutputConverter` or `.entity(MyDTO.class)` to map LLM JSON outputs directly into Java objects.


Spring AI's tool calling (what used to be called "function calling") lets a chat model invoke your Java methods mid-conversation — it decides a tool is needed, Spring AI executes the matching method, feeds the result back, and the model continues until it has a final answer. Here's how it works today.

## The basics: `@Tool` annotation

The current declarative approach replaced the old `FunctionCallback` boilerplate:

```java
@Component
public class RoomServiceTools {

    @Tool(description = "Get the current status of a room service order")
    public OrderStatus getOrderStatus(
            @ToolParam(description = "The order ID") String orderId) {
        return orderService.findStatus(orderId);
    }

    @Tool(description = "Check if the kitchen is currently accepting new orders")
    public boolean isKitchenOpen() {
        return kitchenService.isOpen();
    }
}
```

Key points on the annotation, the name defaults to the method name and must be unique across all tools available to the model in a request, and the description helps the model understand when and how to call the tool, defaulting to the method name if omitted. Spring AI auto-generates the JSON schema for parameters from your method signature — the @ToolParam annotation lets you add a description or mark a parameter optional, since by default all parameters are considered required.

For structured input, you can use a record directly instead of listing individual `@ToolParam`s — a record like `BookRequest(String title, String author, int year)` combined with `@Tool(description = "Add a book using structured input")` lets the model infer the input schema automatically.

Registering tools with `ChatClient`:

```java
String response = chatClient.prompt("What's the status of order 4521?")
    .tools(roomServiceTools)   // per-call
    .call()
    .content();
```

Or as a default on the builder so every request gets them:

```java
@Bean
public ChatClient chatClient(ChatClient.Builder builder, RoomServiceTools tools) {
    return builder.defaultTools(tools).build();
}
```

## What changed in Spring AI 2.0 (GA'd late June 2026)

This is worth knowing since it's a real architectural shift, not just an API tweak. Previously, in 1.x each chat model implementation contained its own private tool execution loop — functional, but buried, with no way to hook into it, observe intermediate steps, or compose it with other behaviors.

2.0 lifts the tool loop into the advisor chain as a first-class, composable component — ChatClient runs every request through an ordered chain of advisors and supports looping, letting an advisor re-enter the downstream chain. Concretely: the core is ToolCallingAdvisor, a recursive advisor that iterates until the model returns a response with no pending tool calls. On each pass it extracts tool definitions from @Tool annotations, java.util.Function implementations, or ToolCallback beans; sends the accumulated conversation history to the LLM; executes any tools the model requests via ToolCallingManager; appends the results; and re-enters the loop.

Why this matters for your use case (concurrency + a POS system likely to grow AI features later):
- Both blocking (.call()) and streaming (.stream()) modes are fully supported, and the advisor exposes four extension points — doInitializeLoop, doBeforeCall, doAfterCall, and doFinalizeLoop — for teams that need approval gates or conditional routing between iterations. That's your hook for things like "don't let the model auto-confirm a charge-to-room payment without a human approval gate."
- Since the loop is just an advisor, where an advisor sits relative to the tool loop — outside (the safe default, used for memory unless you opt in) or inside (where memory can capture the full tool transcript) — is the same dial that governs observability, retries, and any custom advisor you add.
- If you end up with a large tool library (e.g. exposing dozens of PMS operations), there's ToolSearchToolCallingAdvisor, which implements progressive tool disclosure — rather than sending all tool definitions upfront, a pattern that can consume 10–21K tokens per request with large MCP setups, this advisor exposes a built-in toolSearchTool that the model can call with a natural-language query to retrieve only relevant definitions on demand, cutting token consumption 34–64% without measurable accuracy degradation. Enable it with `spring.ai.chat.client.tool-search-advisor.enabled=true`.

## Result conversion

Tool call results are processed through a ToolCallResultConverter before being returned to the AI model, with Spring AI defaulting to DefaultToolCallResultConverter, which leverages Jackson to serialize result objects into JSON strings. You can override this per-tool via the `resultConverter` attribute on `@Tool` if you need custom formatting.

## MCP integration

If you want to expose tools over MCP (or consume MCP servers as tools) rather than just in-process Java methods, that's a separate but closely related piece — say the word and I can go into `McpSyncClient`/`McpToolCallback` wiring, since 2.0 also bumped MCP SDK integration to 2.0.

One practical note for your POS project specifically: given your fixed constraints (three order types, eight-state lifecycle, charge-to-room only), tool calling could be a clean way to expose a natural-language "kitchen assistant" or admin query layer on top of your existing service layer — each `@Tool` method just delegates to your existing Spring services, so it's additive rather than a rearchitecture.

Want me to sketch out what a tool set for your F&B POS module might look like (e.g. order lookup, status transitions, menu availability)?