# React Native — Internals, Core Architecture & Expo (Interview Notes)

**Target:** ~2 YOE React Native interview. Every section has the concept, the diagram, and a "say it like this" line you can use verbatim.
**Anchor to your own app:** Syngenta client = **Expo SDK 53 / RN 0.79.6** → New Architecture (Fabric + TurboModules, bridgeless) + **Hermes** by default. When asked "which architecture do you use?" — you're on the New Architecture.

---

## 1. What React Native actually is

React Native is **not** a webview/hybrid framework (that's Cordova/Ionic). Your UI is made of **real platform views** (`UIView` on iOS, `android.view.View` on Android). A JavaScript engine (**Hermes**) runs *inside your app* and executes your React code; React decides *what* the UI should be, and the React Native renderer translates that into native view operations.

```mermaid
flowchart LR
    A["Your JS/TS + React code"] --> B["Metro bundle"]
    B --> C["Hermes engine<br/>runs inside your app"]
    C --> D["RN runtime<br/>Fabric renderer + TurboModules"]
    D --> E["Real native views<br/>UIView / android.view.View"]
```

- Same React core (components, hooks, reconciliation) as the web — only the **renderer** differs: `react-dom` renders DOM nodes, RN renders native views.
- No HTML, no CSS. `<View>`, `<Text>`, `<Image>` map to platform views; styles are plain JS objects laid out by **Yoga** (a C++ flexbox engine).
- Slogan: **"learn once, write anywhere"** — one mental model, per-platform tweaks allowed (`Platform.select`, `.ios.tsx` / `.android.tsx` files).

> 🎤 **Say it like this:** "React Native embeds a real JS engine in the app. React runs in JS and produces a tree description; the native side turns that into actual platform views. There's no browser and no DOM anywhere."

### React vs React Native (2-second table)

| | React (web) | React Native |
|---|---|---|
| Renderer | `react-dom` → DOM | Fabric → native views |
| Elements | `div`, `span` | `View`, `Text` (must wrap all text!) |
| Styling | CSS, cascade, classes | JS objects, Yoga flexbox, no cascade |
| Navigation | react-router etc. | React Navigation / expo-router (native screens) |
| Bundler | Vite/webpack | **Metro** |
| Runtime | Browser engine | **Hermes** inside the app |

---

## 2. Threading model — the 3 threads you must name

| Thread | Runs | Notes |
|---|---|---|
| **UI / Main thread** | View creation, drawing, touch events, native animations | The only thread allowed to touch native views. 60/120 fps = ~16/8 ms budget per frame |
| **JS thread** | Your bundle: React renders, business logic, JS event handlers | One thread — if you block it, JS-driven UI freezes |
| **Background / layout thread** | Yoga layout (shadow tree work) | Old arch called it the "shadow thread"; Fabric can run layout off the JS thread too |
| (+ native module threads) | Each native module can use its own thread/pool | e.g. disk IO, camera |

**Classic question — "What happens if the JS thread is blocked?"**
Buttons stop responding to `onPress`, new list items don't render, JS timers stall — **but** native scrolling keeps working and `useNativeDriver`/Reanimated animations keep running, because those live on the UI thread.

> 🎤 **Say it like this:** "JS thread = decides what to render. UI thread = actually draws. Layout happens on a background thread with Yoga. The golden rule of RN performance is: keep the JS thread free."

---

## 3. Old architecture — The Bridge (know it to explain *why* it was replaced)

Until ~2022 all JS ↔ native communication went over **the Bridge**: an **asynchronous, batched, serialized** message queue.

```mermaid
flowchart LR
    subgraph "JS Thread"
        JS["React render + app logic"]
    end
    subgraph "The Bridge"
        Q["Async batched queue<br/>JSON serialize / deserialize"]
    end
    subgraph "Native Threads"
        SH["Shadow Thread<br/>Yoga layout"]
        UI["Main / UI Thread<br/>create + update views"]
        NM["Native Modules<br/>camera, storage, GPS"]
    end
    JS -- "UI updates + module calls as JSON" --> Q
    Q --> SH
    Q --> NM
    SH --> UI
    UI -- "touch / scroll events as JSON" --> Q
    Q -- "callbacks + events as JSON" --> JS
```

Every call was: JS value → **stringify to JSON** → queue → cross the bridge → **parse** on the other side (and the same on the way back).

### The 5 problems (memorize these — they justify the New Architecture)

1. **Serialization cost** — everything JSON-encoded/decoded in both directions.
2. **Async-only** — JS could never *synchronously* read layout or call native. Caused visual glitches and hacks.
3. **Congestion** — one batched queue; a fast scroll floods it → the famous **blank cells in long lists**.
4. **Eager native modules** — every native module initialized at startup even if unused → slower app start.
5. **No shared memory** — JS and native could only pass copies, never share data (bad for big things like camera frames).

> 🎤 **Say it like this:** "The bridge was an async JSON message queue between two worlds that couldn't see each other's memory. It worked, but serialization, async-only access and queue congestion put a ceiling on performance — that's exactly what the New Architecture removes."

---

## 4. New Architecture — JSI, TurboModules, Fabric, Codegen

Default since **RN 0.76 (Oct 2024)** and in **Expo SDK 52+** (your SDK 53 app runs it). The legacy architecture is frozen and being phased out.

```mermaid
flowchart LR
    subgraph "JS side"
        JS["JS Thread<br/>React + app logic on Hermes"]
    end
    subgraph "C++ core"
        JSI["JSI<br/>direct calls, no JSON, sync possible"]
        FAB["Fabric renderer<br/>C++ Shadow Tree + Yoga"]
        TM["TurboModules<br/>lazy-loaded native modules"]
    end
    subgraph "Platform"
        UI["UI Thread<br/>host views"]
        API["Platform APIs"]
    end
    JS <--> JSI
    JSI <--> FAB
    JSI <--> TM
    FAB --> UI
    TM --> API
```

### 4.1 JSI — JavaScript Interface (the foundation)

- A thin **C++ layer** that replaces the bridge. JS can hold references to C++ **HostObjects** and call their methods **directly** — like calling a normal JS function.
- **No serialization**, calls can be **synchronous**, and both sides can **share memory** (e.g. `react-native-mmkv` storage, VisionCamera frame processors — impossible on the bridge).
- **Engine-agnostic**: Hermes, JSC, V8 all implement the same JSI interface — that's how RN can swap engines.

### 4.2 TurboModules (native modules, upgraded)

- Native modules exposed through JSI instead of the bridge.
- **Lazy**: loaded on first use instead of all at startup → faster launch.
- Methods can be sync or async; modules can be written **once in C++** for both platforms.

### 4.3 Fabric (the new renderer)

- The renderer that owns the **Shadow Tree in C++**, shared between JS and native — no more two copies of the tree kept in sync over a queue.
- Enables **synchronous layout reads** when needed (e.g. `measure()`) and **React 18+ concurrent rendering**: urgent updates (typing, gestures) can interrupt low-priority renders (transitions).

### 4.4 Codegen (build-time glue)

- You write a **typed spec** (TypeScript/Flow) for a module or component; at build time Codegen generates the C++/Obj-C++/Java binding code.
- Gives a **type-safe contract** across the JS ↔ native boundary and removes hand-written boilerplate.

### 4.5 Bridgeless mode + interop

- Since RN 0.74–0.76 the bridge is **completely gone** at runtime (init, errors, dev tools all moved to JSI paths).
- An **interop layer** lets most old bridge-era libraries still run on the New Architecture while they migrate.

> 🎤 **Say it like this:** "JSI replaces the bridge with direct C++ function calls — no JSON, optionally synchronous, shared memory. On top of it: TurboModules make native modules lazy and typed, Fabric moves the shadow tree into C++ and unlocks concurrent rendering, and Codegen generates the type-safe glue from TS specs."

---

## 5. Rendering pipeline — 3 trees, 3 phases

**The 3 trees:**

1. **React Element Tree** (JS) — what your components return from render.
2. **React Shadow Tree** (C++) — Fabric's mirror where **Yoga** computes flexbox layout.
3. **Host View Tree** (platform) — the real `UIView` / `android.view.View` instances on screen.

**The 3 phases (Fabric render pipeline):**

```mermaid
flowchart LR
    A["1. Render<br/>React reconciles the element tree,<br/>creates shadow nodes in C++"] --> B["2. Commit<br/>Yoga computes layout,<br/>new tree promoted to 'next tree'"]
    B --> C["3. Mount<br/>diff old vs new shadow tree,<br/>minimal mutations on UI thread"]
```

- `setState` → React re-renders the affected subtree → new shadow tree → **tree diff** → only the minimal create/update/delete operations hit the UI thread.
- Render and Commit can run **off the main thread**; only Mount must touch the UI thread.
- **Yoga**: RN's C++ implementation of flexbox — the reason `flex`, `alignItems` etc. work identically on iOS/Android, and why there's no CSS cascade or selectors. `StyleSheet.create` today is mostly validation + organization (plain JS objects underneath).

> 🎤 **Say it like this:** "Three trees: element tree in JS, shadow tree in C++ where Yoga does layout, and the host view tree on screen. Pipeline is render → commit → mount, and only mount has to run on the UI thread."

---

## 6. Hermes — the JS engine

Default engine since RN 0.70. Built by Meta **specifically for mobile**.

```mermaid
flowchart LR
    subgraph "Build time"
        SRC["JS / TS source"] --> METRO["Metro + Babel<br/>single JS bundle"]
        METRO --> HBC["Hermes bytecode file"]
    end
    subgraph "Runtime on device"
        HBC --> VM["Hermes VM executes bytecode<br/>no parse/compile at startup"]
    end
```

- **Key idea: ahead-of-time compilation.** Normal engines (JSC/V8) download/load JS text, then parse + compile it at runtime (JIT). Hermes does that work **at build time**, shipping **bytecode** in the binary — the device just loads and runs it.
- **Wins:** much faster **TTI** (time-to-interactive / startup), lower memory, smaller footprint — the right trade for mobile, where startup matters more than long-running JIT peak speed.
- Debugging via **React Native DevTools** (Chrome DevTools–based, replaced Flipper in 0.76).
- JSC moved out of core to a community package in RN 0.79 — Hermes is *the* engine now.

> 🎤 **Say it like this:** "Hermes precompiles the bundle to bytecode at build time, so the app skips parsing and compiling JS at startup — that's why it starts faster and uses less memory than JSC or V8 on mobile."

---

## 7. Metro — the bundler

- RN's dedicated bundler: starts from `index.js`, transforms every module with **Babel**, and produces **one JS bundle** (no web-style code splitting).
- Resolves platform files: `Button.ios.tsx` / `Button.android.tsx` / `Button.native.tsx`.
- **Dev:** serves the bundle over HTTP + **Fast Refresh** (edits hot-swap modules while keeping component state where possible).
- **Prod:** minifies → Hermes compiles to bytecode → embedded in the binary.
- Startup lever: **inline/lazy requires** — modules are evaluated on first use instead of at launch.

**Dev loop in one line:** `npx expo start` → Metro serves the bundle → the app (Expo Go or your dev build) downloads and runs it → save a file → Fast Refresh patches it in.

---

## 8. App startup, step by step (great "walk me through it" answer)

1. OS launches the app → native entry (`MainActivity` / `AppDelegate`) boots the **React Native host**.
2. Host creates the **Hermes runtime** and installs the **JSI bindings** (TurboModule registry, Fabric).
3. Hermes loads the **precompiled bytecode** from the binary and executes it → your `index.js` runs → `AppRegistry.registerComponent(...)` (Expo does this for you via `expo-router`'s entry).
4. React renders the root component → Fabric pipeline (render → commit → mount) builds the host view tree.
5. First frame draws; app is interactive once the JS thread is idle (**TTI**).

---

## 9. Expo — what it adds on top of React Native

Expo is a **framework + SDK + cloud services** on top of RN — the official RN docs recommend starting new apps with it. Same runtime underneath (your Expo app *is* a React Native app on the New Architecture + Hermes); Expo standardizes the tooling around it.

### 9.1 The pieces

| Piece | What it is | One-liner |
|---|---|---|
| **Expo SDK** | ~60 maintained native modules (`expo-camera`, `expo-sqlite`, `expo-notifications`, `expo-file-system`…) | Consistent, tested native APIs so you rarely write native code |
| **Expo Go** | Sandbox app with the SDK preinstalled | Scan QR → run JS instantly. **Cannot run custom native code** — learning/prototyping only |
| **Development build** (`expo-dev-client`) | *Your own* app binary + dev tooling | The real-app path: any native library works. What you use on Syngenta |
| **CNG / Prebuild** | `npx expo prebuild` **generates** `ios/` & `android/` from `app.json` + plugins | Native projects are build artifacts, not hand-maintained code. Replaced "eject" |
| **Config plugins** | JS functions that edit native config (Info.plist, AndroidManifest, gradle) during prebuild | How native setup stays declarative — e.g. adding `expo-sqlite` to plugins in your offline work |
| **Expo Modules API** | Write native modules in **Swift/Kotlin** with a small DSL | TurboModule power without C++/Codegen boilerplate; new-arch ready |
| **Expo Router** | File-based routing (like Next.js) on top of React Navigation | File = screen; typed routes; deep links for free |
| **EAS** | Cloud services: Build / Submit / Update | Below ⬇ |

### 9.2 EAS + the delivery pipeline

```mermaid
flowchart TD
    SRC["App code + app.json + config plugins"] -->|"npx expo prebuild — CNG"| NATIVE["Generated android/ and ios/ projects"]
    NATIVE -->|"EAS Build in the cloud"| BIN["Signed .aab / .ipa"]
    BIN -->|"EAS Submit"| STORE["Play Store / App Store"]
    SRC -->|"JS or asset change only"| OTA["EAS Update — OTA"]
    OTA -->|"same runtimeVersion only"| USERS["Installed apps fetch the new bundle"]
```

- **EAS Build** — native builds in the cloud (iOS builds without owning a Mac), manages signing.
- **EAS Submit** — uploads to the stores.
- **EAS Update** — **over-the-air updates**: ships a new JS bundle + assets to installed apps without a store release. This is the CodePush replacement (Microsoft retired CodePush/App Center in 2025).

**OTA rules (asked a lot):**
- Can change: **JS and assets only.**
- Cannot change: anything native (new native module, permissions, app icon, config plugin change) → those change the **`runtimeVersion`**, which requires a new store build. An update is only delivered to binaries with a **matching runtimeVersion**.

### 9.3 When Expo Go stops being enough

The moment you add a library with native code that isn't inside Expo Go (e.g. `expo-sqlite` beyond the bundled version, `react-native-mmkv`, VisionCamera) → you need a **development build**: add the package → `expo prebuild` → rebuild the binary. Pure JS changes afterwards only need Metro fast-refresh — exactly the workflow in your offline-support POC.

> 🎤 **Say it like this:** "Expo Go is a sandbox for prototyping; real apps use development builds. With Continuous Native Generation the `ios/` and `android/` folders are generated from `app.json` and config plugins, so native configuration is code-reviewed JS instead of hand-edited Xcode/Gradle files. EAS gives us cloud builds, store submission, and OTA updates gated by runtimeVersion."

---

## 10. Performance — the answers interviewers fish for

### Lists (FlatList)
- `FlatList` = **windowed** `VirtualizedList`: renders only items around the viewport (default `windowSize` = 21 viewport-heights), far items are unmounted.
- Tune with `keyExtractor`, `getItemLayout` (skips measuring), `initialNumToRender`, memoized `renderItem` rows.
- Blank areas on fast scroll = JS thread can't produce rows fast enough (much worse on the old bridge).
- **FlashList** (Shopify) actually **recycles** cells like native `RecyclerView` — FlatList doesn't.

### Animations
- `Animated` with **`useNativeDriver: true`**: the animation description is sent to the UI thread **once**, then runs natively — zero per-frame JS work. Limitation: only **non-layout props** (`transform`, `opacity`) — layout props need Yoga, which the native driver can't touch.
- **Reanimated**: "worklets" — small JS functions executed **on the UI thread** in a separate runtime → gesture-driven, 60fps animation even when the JS thread is busy (pairs with `react-native-gesture-handler`, which handles touches natively).

### Re-renders (same as React web, still asked)
- `React.memo` rows, stable callbacks (`useCallback`), don't create objects/arrays inline in hot props, split contexts, colocate state. Zustand selectors (`useStore(s => s.x)`) subscribe narrowly — your stack already does this.

### Startup
- Hermes bytecode (free), lean bundle (watch heavy deps), lazy `require`/dynamic `import` for rarely-used screens, defer non-critical work until after first interaction (`InteractionManager.runAfterInteractions`).

### Measure, don't guess
- **React Native DevTools** (Profiler, console, network), `<Profiler>` for commit timings; on-device release-build testing for real numbers.

---

## 11. Rapid-fire Q&A (model answers)

**Q: Why did React Native move away from the bridge?**
Serialization overhead, async-only access, and queue congestion. JSI gives direct C++ calls with no JSON, optional synchronous access, and shared memory.

**Q: Is React Native code compiled to native code?**
No. JS stays JS (as Hermes bytecode). The *UI* is native views; your logic runs in the Hermes VM. Only libraries' native parts are compiled native code.

**Q: What's the shadow tree?**
A C++ mirror of the React tree where Yoga computes layout before real views are created/updated. In Fabric it's shared between JS and native instead of duplicated.

**Q: Can JS call native synchronously?**
Old arch: never. New arch: yes, via JSI/TurboModule sync methods — used sparingly because it blocks the JS thread (e.g. reading a value from MMKV).

**Q: Why Hermes over JSC/V8?**
Bytecode is precompiled at build time → faster startup and lower memory. Mobile cares about TTI more than long-run JIT throughput.

**Q: Scrolling is smooth but taps do nothing — why?**
JS thread is blocked (heavy computation, huge render). Scrolling is native (UI thread), `onPress` needs JS. Fix: move work off the render path, memoize, batch, or push work to native/Reanimated.

**Q: How do OTA updates work and what are the limits?**
EAS Update delivers a new JS bundle + assets on next launch to apps with a **matching runtimeVersion**. Any native change requires a new store binary.

**Q: Expo vs bare React Native CLI?**
Community CLI = you own and maintain `ios/`/`android/` by hand. Expo = framework with CNG (generated native projects), a maintained SDK, config plugins and EAS — while still allowing any custom native code via dev builds and the Expo Modules API. RN docs recommend Expo as the default.

**Q: What is Codegen?**
A build-time tool that reads typed TS/Flow specs for native modules/components and generates the JSI binding code — type-safe JS↔native contracts without hand-written glue.

**Q: New Architecture migration pain points?**
Old libraries relying on bridge internals need the interop layer or an update; a few unmaintained ones break. Check a library's new-arch support (reactnative.directory) before adopting.

**Q: Where does Yoga fit?**
C++ flexbox engine used in the commit phase to turn style props into x/y/width/height for every shadow node — the same engine on both platforms, which is why layout is consistent.

**Q: What runs on which thread during a gesture-driven animation with Reanimated?**
Touch events → gesture handler (UI thread) → worklet updates shared values and styles on the UI thread. The JS thread is not involved per frame — that's the whole point.

---

## 12. Version milestones cheat sheet

| When | What |
|---|---|
| 2015 | React Native open-sourced (Meta) |
| RN 0.68 (2022) | New Architecture opt-in (Fabric + TurboModules) |
| RN 0.70 (2022) | **Hermes becomes default engine** |
| RN 0.76 (Oct 2024) | **New Architecture + bridgeless by default**, React Native DevTools replaces Flipper |
| Expo SDK 52/53 (2024–25) | New Architecture default for Expo apps (SDK 53 = RN 0.79 — your app) |
| 2025 | CodePush retired → EAS Update; legacy architecture frozen; JSC moved out of core (0.79) |

---

## 13. Read more (official)

- RN architecture docs: <https://reactnative.dev/architecture/overview> (Fabric, render pipeline, threading)
- New Architecture explainer: <https://reactnative.dev/blog/2024/10/23/the-new-architecture-is-here>
- Hermes: <https://reactnative.dev/docs/hermes>
- Expo core concepts: <https://docs.expo.dev/core-concepts/> · CNG: <https://docs.expo.dev/workflow/continuous-native-generation/> · EAS Update: <https://docs.expo.dev/eas-update/how-it-works/>
