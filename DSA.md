# Data Structures and Algorithms: Complete Study Notes

> **Created:** 2026-12-20  
> **Order:** the 24 sections of the course "Namaste DSA", with the same numbers. The explanations and the code aren't taken from the course.  
> **Language:** JavaScript (Node.js 24).  
> **Tested:** every solution with the official examples (442 of them), with the biggest input the problem allows (recursion has a limit there, see [Binary Trees](#12-binary-trees)), and nearly all against a slow but simple solution with random inputs. Not handed in on LeetCode itself. Times come from one laptop.  
> **Related notes:** [JavaScript](JAVASCRIPT.md) · [Node.js and TypeScript](NODEJS.md) · [Databases: How an Index Works](DATABASES.md#how-an-index-works) (a tree you use every day) · [my own first solutions](dsa)

**How to read this doc**

Reading solutions feels like learning. It isn't. So every problem here has three doors, and you open them one at a time:

1. **The question**, in one sentence. Now try it, 25 minutes, with a timer.
2. **Hints**, one line for each problem. Stuck? Read that line only, and try again.
3. **Code.** Compare it with yours. If you had to look: close it, and write it again from memory. And again in three days.

There are **180 LeetCode problems** here. You don't need all of them. The **bold** ones first, that's 89, and they cover nearly every idea that's asked.

The functions sometimes have other names than on LeetCode. Put the inside into the function they give you. In the tables, **n** is always the size of the input. (1 lakh = 100,000, 1 crore = 100 lakh.)

## Which Pattern Is It?

Most problems are one of about fifteen ideas in other clothes. Look for these words:

| The problem says | Think of | Section |
|---|---|---|
| "sorted", "in O(log n)" | Binary search | [10](#10-binary-search) |
| "the smallest speed / size / day that still works" | Binary search over the **answer** | [10](#10-binary-search) |
| "two numbers with the sum …", sorted | Two pointers from both ends | [11](#11-two-pointers-and-sliding-window) |
| "longest / shortest **substring** or **subarray** that …" | Sliding window | [11](#11-two-pointers-and-sliding-window) |
| "have I seen this before?", "how often?" | `Set` or `Map` | [15](#15-hashing) |
| "subarray with the sum k" | Running sum plus `Map` | [Beyond the course](#problems-beyond-the-course) |
| "the next greater", "how long until …" | Stack of waiting ones | [9](#9-stacks-and-queues) |
| Brackets, "undo", nested things | Stack | [9](#9-stacks-and-queues) |
| "middle", "circle", "nth from the end" of a list | Slow and fast pointer | [7](#7-linked-lists) |
| "the k biggest", "the k nearest", "always the smallest next" | Heap | [14](#14-heaps) |
| "all combinations", "all ways" (and n is small) | Backtracking | [16](#16-backtracking) |
| "how many ways", "the fewest / the most", with choices | Dynamic programming | [18](#18-dynamic-programming) |
| Intervals, meetings | Sort by start or end, then one walk | [17](#17-greedy) |
| "fewest steps" in a grid or a network | BFS | [19](#19-graphs) |
| "connected?", "how many groups?" | DFS or Union-Find | [19](#19-graphs) |
| "cheapest way", with different costs | Dijkstra | [19](#19-graphs) |
| "must come before", "in which order?" | Topological sort | [19](#19-graphs) |
| "starts with", many words | Trie | [20](#20-tries) |

## How to Solve One You've Never Seen

45 minutes in an interview, and the first ten are the most important:

| Minutes | Do | Say aloud |
|---|---|---|
| 0 to 5 | **Understand.** Make a small example of your own. Ask: empty? one element? doubles? negative? how big is n? | "So if I get [3, 1], the answer is …?" |
| 5 to 8 | **The simple way** first (*brute force*), even if it's slow | "With two loops it's O(n²). Let's see if we can do better" |
| 8 to 13 | **Find the waste.** What do I calculate again and again? Which pattern fits? | "I keep searching for the partner. A Map could remember it" |
| 13 to 30 | **Write it**, with good names | "`start` is the left end of my window" |
| 30 to 38 | **Try it** with your small example, line by line. Then the special cases | "With an empty list the loop doesn't run, we return 0" |
| 38 to 45 | Time and space, what you'd improve | "O(n) time, O(n) space for the Map" |

A silent correct solution is worth less than a spoken good one. They want to know how you think.

## Study Plan

| | What | How much |
|---|---|---|
| Weeks 1, 2 | Sections 1 to 8 | Two bold problems a day, plus repeating |
| Weeks 3, 4 | Sections 9 to 11 | Two a day. The most useful sections for interviews |
| Weeks 5, 6 | Sections 12 to 15 | Two a day |
| Weeks 7, 8 | Sections 16 to 18 | One a day, they're harder |
| Week 9 | Sections 19 and 20 | One or two a day |
| Week 10 | Sections 21 to 23, and [beyond the course](#problems-beyond-the-course) | Two a day |

**Repeat, or it's gone.** Solved today? Do it again in 3 days, in a week and in a month, without looking. Keep a list with four boxes for each problem. A problem you've solved four times is yours. Twenty that are yours are better than a hundred you've seen.

## Contents

- **[Part 1: The Basics](#part-1-the-basics)**
  - [1. Which Language?](#1-which-language)
  - [2. Warm Up](#2-warm-up)
  - [3. Time and Space](#3-time-and-space)
  - [4. Arrays](#4-arrays)
  - [5. Recursion](#5-recursion)
  - [6. Searching and Sorting](#6-searching-and-sorting)
- **[Part 2: Lists, Strings, Stacks](#part-2-lists-strings-stacks)**
  - [7. Linked Lists](#7-linked-lists)
  - [8. Strings](#8-strings)
  - [9. Stacks and Queues](#9-stacks-and-queues)
- **[Part 3: Searching and Windows](#part-3-searching-and-windows)**
  - [10. Binary Search](#10-binary-search)
  - [11. Two Pointers and Sliding Window](#11-two-pointers-and-sliding-window)
- **[Part 4: Trees, Heaps, Maps](#part-4-trees-heaps-maps)**
  - [12. Binary Trees](#12-binary-trees)
  - [13. Binary Search Trees](#13-binary-search-trees)
  - [14. Heaps](#14-heaps)
  - [15. Hashing](#15-hashing)
- **[Part 5: Try Everything, or Choose Well](#part-5-try-everything-or-choose-well)**
  - [16. Backtracking](#16-backtracking)
  - [17. Greedy](#17-greedy)
- **[Part 6: Dynamic Programming and Graphs](#part-6-dynamic-programming-and-graphs)**
  - [18. Dynamic Programming](#18-dynamic-programming)
  - [19. Graphs](#19-graphs)
- **[Part 7: Tries, More Sorting, Harder Ones](#part-7-tries-more-sorting-harder-ones)**
  - [20. Tries](#20-tries)
  - [21. More Sorting](#21-more-sorting)
  - [22. Harder Arrays](#22-harder-arrays)
  - [23. Harder Strings](#23-harder-strings)
  - [24. How to Practise](#24-how-to-practise)
- **[Part 8: Beyond the Course](#part-8-beyond-the-course)**
  - [Problems Beyond the Course](#problems-beyond-the-course)
- **[Part 9: Revision Sheet](#part-9-revision-sheet)**
  - [One Line for Each Pattern](#one-line-for-each-pattern)
  - [What Costs What](#what-costs-what)
  - [Pairs People Mix Up](#pairs-people-mix-up)
  - [The Words They Use](#the-words-they-use)
  - [If There's Only One Week](#if-theres-only-one-week)
  - [Questions Without Code](#questions-without-code)
  - [Two Minutes Before](#two-minutes-before)

________________________________________________________________________________

# Part 1: The Basics

Sections 1 to 6. Small problems, but the ideas (a write pointer, recursion, halving) come back in every later part.

## 1. Which Language?

**The problem:** "Do I need C++ for interviews?" No. Take the language you know best, and nearly everywhere you may choose. JavaScript is fine, if you know its traps:

| Trap | What happens | Do this |
|---|---|---|
| `[10, 9, 1].sort()` | Sorts as **text**: `[1, 10, 9]` | `.sort((a, b) => a - b)` |
| `Math.max(...list)` | Fine with 1.2 lakh numbers, with 1.3 lakh it **crashes** | A loop |
| `queue.shift()` | Moves everything. Emptying a list of 2 lakh: **6.3 seconds** | [Don't take it out](#9-stacks-and-queues), walk through with `for … of` (3 ms) |
| `Array(3).fill([])` | Three times the **same** list | `Array.from({ length: 3 }, () => [])` |
| Very deep recursion | `Maximum call stack size exceeded`. I measured 4,400 to 13,900 calls, depending on the function | A loop with your own stack |
| Numbers above 2⁵³ | `2 ** 53 === 2 ** 53 + 1` is `true` | `BigInt`, or calculate with the rest (`%`) |
| `\|`, `&`, `>>` | Only 32 bits: `5_000_000_000 \| 0` is 705032704 | `Math.floor`, `Math.trunc` |
| `-7 % 3` | `-1`, not 2 | `((a % n) + n) % n` |
| `{}` as a counter | Keys become text, and `constructor` is already there | `Map` |

JavaScript has no heap and no real queue. You [write the heap yourself](#14-heaps). It's 35 lines, and interviewers like to see it.

________________________________________________________________________________

## 2. Warm Up

**The problem:** you know `for` and `if`, but turning a thought into a loop is slow. These small ones train exactly that.

**Digits** come off a number from the right: `n % 10` is the last digit, `Math.floor(n / 10)` removes it.

| `n` | `n % 10` | `Math.floor(n / 10)` |
|---|---|---|
| 472 | 2 | 47 |
| 47 | 7 | 4 |
| 4 | 4 | 0, stop |

**A loop in a loop:** the outer one says *which row*, the inner one *what's in the row*. Say these two sentences before you write a star pattern.

| Problem | Level | What it asks |
|---|---|---|
| Second largest |  | The second biggest number of a list, without sorting |
| Star pattern |  | Print a triangle of stars |
| Count digits |  | How many digits does a number have? |
| [7. Reverse Integer](https://leetcode.com/problems/reverse-integer/) | Medium | Turn the digits of a number around. 0 if it gets too big for 32 bits |
| [9. Palindrome Number](https://leetcode.com/problems/palindrome-number/) | Easy | Is the number the same from both sides? |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| Second largest | Keep two: first and second. A new biggest pushes the old one down. The same number twice doesn't count | n | 1 |
| Star pattern | Which row? Then: how many spaces, how many stars (2 · row − 1) | n² | 1 |
| Count digits | Divide by 10 until it's below 10. And don't forget 0 and the minus | digits | 1 |
| 7. Reverse Integer | Take the last digit off, put it at the end of the result. Do the minus at the end | digits | 1 |
| 9. Palindrome Number | Turn it around and compare. Negative ones never are | digits | 1 |

</details>

<details>
<summary>Code: Second largest</summary>

```js
function secondLargest(nums) {
  let first = -Infinity, second = -Infinity;
  for (const n of nums) {
    if (n > first) { second = first; first = n; }
    else if (n > second && n < first) second = n;
  }
  return second;
}
```

</details>

<details>
<summary>Code: Star pattern</summary>

```js
function stars(height) {
  for (let row = 1; row <= height; row++) {                    // which row?
    let line = ' '.repeat(height - row);
    for (let star = 1; star <= 2 * row - 1; star++) line += '*';   // what's in it?
    console.log(line);
  }
}
```

</details>

<details>
<summary>Code: Count digits</summary>

```js
function countDigits(n) {
  n = Math.abs(n);
  let count = 1;
  while (n >= 10) { n = Math.floor(n / 10); count++; }
  return count;
}
```

</details>

<details>
<summary>Code: 7. Reverse Integer</summary>

```js
function reverseInteger(x) {
  let rest = Math.abs(x), result = 0;
  while (rest > 0) {
    result = result * 10 + rest % 10;        // the last digit goes to the end of the result
    rest = Math.floor(rest / 10);
  }
  if (result > 2 ** 31 - 1) return 0;        // the task wants 32 bits
  return x < 0 ? -result : result;
}
```

</details>

<details>
<summary>Code: 9. Palindrome Number</summary>

```js
const isPalindromeNumber = x => x >= 0 && reverseInteger(x) === x;
```

</details>

________________________________________________________________________________

## 3. Time and Space

**The problem:** your solution is right, and LeetCode says "Time Limit Exceeded".

**Big O** says how the work grows when the input grows. Not seconds, but the shape:

| | Name | n = 1,000 | n = 1 lakh | For example |
|---|---|---|---|---|
| O(1) | Constant | 1 | 1 | `list[5]`, `map.get(key)` |
| O(log n) | Halving | 10 | 17 | Binary search |
| O(n) | One walk | 1,000 | 1 lakh | The biggest number |
| O(n log n) | Sorting | 10,000 | 17 lakh | `sort` |
| O(n²) | Everybody with everybody | 10 lakh | 1,000 crore | Two loops |
| O(2ⁿ) | Yes or no for each one | Never ends | Never ends | All subsets |

I searched for doubles in 1 lakh numbers. Two loops: **5.5 seconds**. With a `Set`: **11 milliseconds**.

**The size of n tells you what they want.** It's at the bottom of every LeetCode problem, read it first:

| n is at most | Good enough | Think of |
|---|---|---|
| 10 to 20 | O(2ⁿ), O(n!) | Backtracking |
| 500 | O(n³) | Three loops, DP |
| 5,000 | O(n²) | Two loops, DP with a table |
| 1 lakh, 10 lakh | O(n log n), O(n) | Sorting, Map, window, heap |
| 10⁹ and more | O(log n), O(1) | Binary search, mathematics |

**How to count:**

1. A loop in a loop: multiply. One after the other: add, and only the bigger one counts.
2. Leave out constants: 3n is O(n).
3. Look for **hidden loops**:

| It looks like one step | It costs |
|---|---|
| `list.includes(x)`, `indexOf` | n |
| `slice`, `[...list]`, `concat` | n |
| `shift()`, `unshift()`, `splice()` | n |
| `sort()` | n log n |
| `push`, `pop`, `map.get`, `set.has` | 1 |

`if (!seen.includes(x)) seen.push(x)` in a loop is O(n²), although there's only one `for`. With 1 lakh numbers: 8 seconds.

**Space** is the **extra** memory. Recursion counts too: each call that's still open needs some.

### Say the complexity

<details>
<summary>1. <code>for (let i = 1; i < n; i *= 2) work();</code></summary>

O(log n). It doubles, so after 20 rounds it's over a million.

</details>

<details>
<summary>2. <code>for (let i = 0; i < n; i++) for (let j = i; j < n; j++) work();</code></summary>

O(n²). It's n + (n − 1) + … + 1 = n² / 2, and the half doesn't count.

</details>

<details>
<summary>3. Sort a list, then one loop over it</summary>

O(n log n) + O(n) = O(n log n). The bigger one wins.

</details>

<details>
<summary>4. A loop over n words, and each word gets sorted. The words have up to k letters</summary>

O(n · k log k). Two different sizes get two different letters. Don't call both n.

</details>

<details>
<summary>5. <code>fib(n) = fib(n - 1) + fib(n - 2)</code>, time and space</summary>

Time O(2ⁿ): each call makes two more. Space only O(n): at any moment just one branch is open. `fib(30)` needed 27 lakh calls.

</details>

________________________________________________________________________________

## 4. Arrays

**The problem:** you walk through a list and want to change it at the same time. Removing with `splice` moves everything behind it, each time: O(n²).

**Idea 1: a read and a write pointer.** One runs ahead and reads. The other one stands where the next good value belongs. Everything before `write` is finished.

| Remove doubles | 1 | 1 | 2 | 2 | 3 | `write` |
|---|---|---|---|---|---|---|
| read 2: new | 1 | **2** | 2 | 2 | 3 | 2 |
| read 3: new | 1 | 2 | **3** | 2 | 3 | 3 |

**Idea 2: carry the best with you.** "The cheapest price up to today" is one variable. So one walk is enough, where the first idea needs two loops.

**Idea 3: from the back.** If the free room is at the end, fill it from the end, then you overwrite nothing.

| Problem | Level | What it asks |
|---|---|---|
| [26. Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) | Easy | The list is sorted. Keep each number once, in the same list. How many are left? |
| [27. Remove Element](https://leetcode.com/problems/remove-element/) | Easy | Remove all 3s (for example) in the same list |
| [344. Reverse String](https://leetcode.com/problems/reverse-string/) | Easy | Turn a list of letters around, without a second list |
| **[121. Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)** | Easy | Prices of each day. Buy once, sell once later. The biggest profit? |
| **[88. Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/)** | Easy | Two sorted lists, the first has free room at the end. Put both into it |
| **[283. Move Zeroes](https://leetcode.com/problems/move-zeroes/)** | Easy | All zeros to the end, the rest stays in order |
| [485. Max Consecutive Ones](https://leetcode.com/problems/max-consecutive-ones/) | Easy | The longest run of ones |
| [268. Missing Number](https://leetcode.com/problems/missing-number/) | Easy | The numbers 0 to n, one is missing. Which one? |
| **[136. Single Number](https://leetcode.com/problems/single-number/)** | Easy | Every number is there twice, only one isn't. No extra memory |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 26. Remove Duplicates from Sorted Array | Write pointer. New means: different from the one before | n | 1 |
| 27. Remove Element | Write pointer. Copy everything that isn't the value | n | 1 |
| 344. Reverse String | Swap from both ends until they meet | n | 1 |
| 121. Best Time to Buy and Sell Stock | Remember the cheapest price so far. What if I sell today? | n | 1 |
| 88. Merge Sorted Array | From the back: the biggest one goes to the last place | n + m | 1 |
| 283. Move Zeroes | Write pointer, but swap instead of copy | n | 1 |
| 485. Max Consecutive Ones | Count up, back to 0 when a zero comes | n | 1 |
| 268. Missing Number | The sum should be n · (n + 1) / 2. The difference is the missing one | n | 1 |
| 136. Single Number | XOR everything: `a ^ a` is 0, so all pairs disappear | n | 1 |

</details>

<details>
<summary>Code: 26. Remove Duplicates from Sorted Array</summary>

```js
function removeDuplicates(nums) {
  let write = 1;                                       // the next free place
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[read - 1]) nums[write++] = nums[read];
  }
  return write;                                        // the first `write` numbers are the result
}
```

</details>

<details>
<summary>Code: 27. Remove Element</summary>

```js
function removeElement(nums, value) {
  let write = 0;
  for (const n of nums) if (n !== value) nums[write++] = n;
  return write;
}
```

</details>

<details>
<summary>Code: 344. Reverse String</summary>

```js
function reverseString(s) {
  let left = 0, right = s.length - 1;
  while (left < right) {
    [s[left], s[right]] = [s[right], s[left]];
    left++;
    right--;
  }
}
```

</details>

<details>
<summary>Code: 121. Best Time to Buy and Sell Stock</summary>

```js
function maxProfit(prices) {
  let cheapest = Infinity, best = 0;
  for (const price of prices) {
    cheapest = Math.min(cheapest, price);              // the best day to buy, up to today
    best = Math.max(best, price - cheapest);           // and if I sell today?
  }
  return best;
}
```

</details>

<details>
<summary>Code: 88. Merge Sorted Array</summary>

```js
function merge(nums1, m, nums2, n) {
  let a = m - 1, b = n - 1;
  for (let write = m + n - 1; b >= 0; write--) {       // from the back, where there's free room
    if (a >= 0 && nums1[a] > nums2[b]) nums1[write] = nums1[a--];
    else nums1[write] = nums2[b--];
  }
}
```

</details>

<details>
<summary>Code: 283. Move Zeroes</summary>

```js
function moveZeroes(nums) {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] === 0) continue;
    [nums[write], nums[read]] = [nums[read], nums[write]];
    write++;
  }
}
```

</details>

<details>
<summary>Code: 485. Max Consecutive Ones</summary>

```js
function findMaxConsecutiveOnes(nums) {
  let run = 0, best = 0;
  for (const n of nums) {
    run = n === 1 ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}
```

</details>

<details>
<summary>Code: 268. Missing Number</summary>

```js
function missingNumber(nums) {
  const n = nums.length;
  return n * (n + 1) / 2 - nums.reduce((sum, x) => sum + x, 0);
}
```

</details>

<details>
<summary>Code: 136. Single Number</summary>

```js
const singleNumber = nums => nums.reduce((result, n) => result ^ n, 0);      // a ^ a is 0, a ^ 0 is a
```

</details>

### Common mistakes

- Returning a new list when the task says "in place" → LeetCode looks at the list you were given
- `nums[i + 1]` at the last place → `undefined`. Compare with the one **before** and start at 1

________________________________________________________________________________

## 5. Recursion

**The problem:** a folder has files and folders, and those have files and folders. How many loops do you need? You don't know. Recursion doesn't care.

A function that calls itself. It needs exactly two things:

```js
function sumTo(n) {
  if (n === 0) return 0;              // 1. when do I stop?
  return n + sumTo(n - 1);            // 2. a smaller version of the same problem
}
```

```text
sumTo(3)  =  3 + sumTo(2)
                 2 + sumTo(1)
                     1 + sumTo(0)
                         0              ← stop, and now everything comes back
                     1 + 0 = 1
                 2 + 1 = 3
             3 + 3 = 6
```

**The trick is trust.** Don't follow all the calls in your head. Believe that `sumTo(n - 1)` is right, and only ask: what do **I** have to add?

Each open call lies on the **call stack**. That's why it needs memory, and why Node.js gives up after roughly 10,000 of them.

| Problem | Level | What it asks |
|---|---|---|
| Sum of a list |  | Add up a list, without a loop |
| Factorial |  | 5! = 5 · 4 · 3 · 2 · 1 |
| [231. Power of Two](https://leetcode.com/problems/power-of-two/) | Easy | Is the number 1, 2, 4, 8, 16 …? |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| Sum of a list | The first one, plus the sum of the rest. An empty list is 0 | n | n |
| Factorial | n times the factorial of n − 1. Stop at 1 | n | n |
| 231. Power of Two | Can I halve it down to 1? Or with bits: `n & (n - 1)` is 0 | log n | log n, or 1 |

</details>

<details>
<summary>Code: Sum of a list</summary>

```js
const sumArray = (nums, i = 0) => (i === nums.length ? 0 : nums[i] + sumArray(nums, i + 1));
```

</details>

<details>
<summary>Code: Factorial</summary>

```js
const factorial = n => (n <= 1 ? 1 : n * factorial(n - 1));
```

</details>

<details>
<summary>Code: 231. Power of Two</summary>

```js
function isPowerOfTwo(n) {
  if (n < 1) return false;
  return n === 1 || (n % 2 === 0 && isPowerOfTwo(n / 2));
}
// without recursion: 8 is 1000, 7 is 0111. They share no bit
const isPowerOfTwoFast = n => n > 0 && (n & (n - 1)) === 0;
```

</details>

### Common mistakes

- No stop, or a stop that's never reached (`n === 0`, but you go down in steps of 2) → stack overflow
- `return` forgotten in front of the recursive call → you get `undefined`
- `nums.slice(1)` in each call → copies the list every time, O(n²). Pass an index instead

________________________________________________________________________________

## 6. Searching and Sorting

**The problem:** find a name in a phone book with 1 lakh entries. Page by page, that's 1 lakh looks. Open it in the middle, throw away the wrong half, again: 17 looks. But it has to be **sorted**.

```js
function search(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {                               // <= : one number left still counts
    const middle = Math.floor((left + right) / 2);
    if (nums[middle] === target) return middle;
    if (nums[middle] < target) left = middle + 1;       // it can only be on the right
    else right = middle - 1;
  }
  return -1;
}
```

**Merge sort** is the one you should be able to write without looking. Cut the list in half, sort both halves (trust!), put them together. That idea is called *divide and conquer*. Putting two sorted lists together is easy, always take the smaller first one:

```js
function mergeSort(nums) {
  if (nums.length <= 1) return nums;
  const middle = nums.length >> 1;
  const left = mergeSort(nums.slice(0, middle)), right = mergeSort(nums.slice(middle));

  const sorted = [];
  let l = 0, r = 0;
  while (l < left.length && r < right.length) {
    sorted.push(left[l] <= right[r] ? left[l++] : right[r++]);     // <= keeps equal ones in order
  }
  return [...sorted, ...left.slice(l), ...right.slice(r)];
}
```

Why n log n? You can halve n only log n times, and on each level you touch every number once.

| | Time | Space | Stable? | Say about it |
|---|---|---|---|---|
| **Bubble** | n² | 1 | Yes | The big ones rise like bubbles. Only for learning |
| **Selection** | n² | 1 | No | Take the smallest, put it in front. Few swaps |
| **Insertion** | n², nearly sorted: n | 1 | Yes | Like cards in your hand. Good for small lists |
| **Merge** | n log n, always | n | Yes | Cut, sort, put together |
| `list.sort()` in JavaScript | n log n | n | Yes | Timsort: merge and insertion together |

**Stable** means: equal ones keep their order. Sort people by name, then by city, and within a city they're still sorted by name.

30,000 numbers on my laptop: bubble 8 seconds, insertion 0.3 seconds, merge 0.03 seconds. Quick, heap, counting and radix sort are in [section 21](#21-more-sorting).

| Problem | Level | What it asks |
|---|---|---|
| Linear search |  | Where is the number in an unsorted list? |
| Bubble, selection, insertion |  | Sort a list, three simple ways |
| **[704. Binary Search](https://leetcode.com/problems/binary-search/)** | Easy | Where is the number in a sorted list? -1 if it isn't there |
| **[912. Sort an Array](https://leetcode.com/problems/sort-an-array/)** | Medium | Sort a list in O(n log n), without `sort()` |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| Linear search | Look at every one | n | 1 |
| Bubble, selection, insertion | Swap neighbours · find the smallest · push each card to its place | n² | 1 |
| 704. Binary Search | The code is above. Each look throws away one half | log n | 1 |
| 912. Sort an Array | Merge sort from above, quick sort or heap sort | n log n | n |

</details>

<details>
<summary>Code: Linear search</summary>

```js
function linearSearch(list, target) {
  for (let i = 0; i < list.length; i++) if (list[i] === target) return i;
  return -1;
}
```

</details>

<details>
<summary>Code: Bubble, selection, insertion</summary>

```js
function bubbleSort(nums) {
  for (let end = nums.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      if (nums[i] <= nums[i + 1]) continue;
      [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];
      swapped = true;
    }
    if (!swapped) break;                                // nothing to do: it's sorted
  }
  return nums;
}

function selectionSort(nums) {
  for (let i = 0; i < nums.length - 1; i++) {
    let smallest = i;
    for (let j = i + 1; j < nums.length; j++) if (nums[j] < nums[smallest]) smallest = j;
    [nums[i], nums[smallest]] = [nums[smallest], nums[i]];
  }
  return nums;
}

function insertionSort(nums) {
  for (let i = 1; i < nums.length; i++) {
    const card = nums[i];                               // like cards in your hand
    let j = i - 1;
    while (j >= 0 && nums[j] > card) { nums[j + 1] = nums[j]; j--; }
    nums[j + 1] = card;
  }
  return nums;
}
```

</details>

### Common mistakes

- Binary search on an unsorted list → gives an answer, and sometimes it's even right
- `left = middle` instead of `middle + 1` → an endless loop

________________________________________________________________________________

# Part 2: Lists, Strings, Stacks

Sections 7 to 9. Mostly about one question: what do I have to remember while I walk through once?

## 7. Linked Lists

**The problem:** in an array, adding something in front moves everything else. In a linked list each item only knows the next one, so you just change an arrow.

```js
class ListNode {
  constructor(val, next = null) { this.val = val; this.next = next; }
}
```

| | Array | Linked list |
|---|---|---|
| The 500th item | At once | 500 steps |
| Add or remove in front | Moves everything | One arrow |
| In the middle, when you're there | Moves the rest | One arrow |
| In real life | Nearly always | Inside caches, queues, undo lists |

In interviews they're loved, because you can see whether somebody thinks carefully. Four tools solve all of them:

**1. A dummy in front.** Removing the first node is always a special case. With a dummy before it, it isn't any more. Return `front.next`.

**2. Slow and fast** (*Floyd*, or *tortoise and hare*). One goes one step, the other two. When the fast one is at the end, the slow one is in the middle. If there's a circle, they meet.

```js
function middleNode(head) {
  let slow = head, fast = head;
  while (fast?.next) {
    slow = slow.next;
    fast = fast.next.next;                // twice as fast: at the end slow is in the middle
  }
  return slow;
}
```

**3. Turning around.** Remember the rest, turn the arrow, go on. Learn this one by heart:

```js
function reverseList(head) {
  let before = null;
  while (head) {
    const next = head.next;               // 1. remember the rest
    head.next = before;                   // 2. turn the arrow around
    before = head;                        // 3. both one step on
    head = next;
  }
  return before;
}
```

**4. A gap.** To find the 3rd from the end: let one pointer go 3 steps ahead, then both together.

**Draw it.** Three boxes, the arrows, and cross out each arrow you change. Nobody does this in their head.

| Problem | Level | What it asks |
|---|---|---|
| [707. Design Linked List](https://leetcode.com/problems/design-linked-list/) | Medium | Build a list with get, add (front, end, at a place) and delete |
| **[876. Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/)** | Easy | The middle node. With two middles the second one |
| **[206. Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/)** | Easy | Turn the list around |
| **[141. Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/)** | Easy | Does the list run in a circle? |
| [234. Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) | Easy | Is it the same from both sides? |
| **[160. Intersection of Two Linked Lists](https://leetcode.com/problems/intersection-of-two-linked-lists/)** | Easy | Two lists that join at some point. Where? |
| [203. Remove Linked List Elements](https://leetcode.com/problems/remove-linked-list-elements/) | Easy | Remove all nodes with a certain value |
| **[19. Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/)** | Medium | Remove the nth node from the end, in one walk |
| [83. Remove Duplicates from Sorted List](https://leetcode.com/problems/remove-duplicates-from-sorted-list/) | Easy | Sorted list: keep each value once |
| [328. Odd Even Linked List](https://leetcode.com/problems/odd-even-linked-list/) | Medium | First all nodes at odd places, then all at even places |
| **[2. Add Two Numbers](https://leetcode.com/problems/add-two-numbers/)** | Medium | Two numbers as lists, last digit first. Add them |
| **[21. Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/)** | Easy | Put two sorted lists together |
| [61. Rotate List](https://leetcode.com/problems/rotate-list/) | Medium | Move the last k nodes to the front |
| [24. Swap Nodes in Pairs](https://leetcode.com/problems/swap-nodes-in-pairs/) | Medium | Swap neighbours: 1 2 3 4 becomes 2 1 4 3 |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 707. Design Linked List | Dummy in front, and one helper: "the node before this place" | n per step | 1 |
| 876. Middle of the Linked List | Slow and fast. The code is above | n | 1 |
| 206. Reverse Linked List | The code is above. Three names: before, head, next | n | 1 |
| 141. Linked List Cycle | A Set of nodes you've seen. Better: slow and fast, they meet | n | n, or 1 |
| 234. Palindrome Linked List | Find the middle, turn the second half around, compare | n | 1 |
| 160. Intersection of Two Linked Lists | At the end, go on in the other list. Then both have walked the same distance | n + m | 1 |
| 203. Remove Linked List Elements | Dummy. Look at the **next** one, and only move on if it stays | n | 1 |
| 19. Remove Nth Node From End of List | A gap of n between two pointers, plus a dummy | n | 1 |
| 83. Remove Duplicates from Sorted List | Is the next one the same? Jump over it, and stay | n | 1 |
| 328. Odd Even Linked List | Two chains, then hang the second one behind the first | n | 1 |
| 2. Add Two Numbers | Like on paper: digit plus digit plus carry. Go on while there's a digit **or** a carry | n | n |
| 21. Merge Two Sorted Lists | Dummy. Take the smaller first one each time, at the end hang on the rest | n + m | 1 |
| 61. Rotate List | Close it to a circle, then open it at the right place. k may be bigger than the list: `k % length` | n | 1 |
| 24. Swap Nodes in Pairs | Three arrows for each pair. Or recursive: swap two, trust the rest | n | 1, or n |

</details>

<details>
<summary>Code: 707. Design Linked List</summary>

```js
class MyLinkedList {
  #front = new ListNode(0);               // a dummy in front. So the first node is nothing special
  #size = 0;

  #nodeBefore(index) {
    let node = this.#front;
    for (let i = 0; i < index; i++) node = node.next;
    return node;
  }
  get(index) {
    if (index < 0 || index >= this.#size) return -1;
    return this.#nodeBefore(index).next.val;
  }
  addAtIndex(index, val) {
    if (index < 0 || index > this.#size) return;
    const before = this.#nodeBefore(index);
    before.next = new ListNode(val, before.next);
    this.#size++;
  }
  deleteAtIndex(index) {
    if (index < 0 || index >= this.#size) return;
    const before = this.#nodeBefore(index);
    before.next = before.next.next;
    this.#size--;
  }
  addAtHead(val) { this.addAtIndex(0, val); }
  addAtTail(val) { this.addAtIndex(this.#size, val); }
}
```

</details>

<details>
<summary>Code: 141. Linked List Cycle</summary>

```js
function hasCycleWithSet(head) {
  const seen = new Set();
  for (let node = head; node; node = node.next) {
    if (seen.has(node)) return true;
    seen.add(node);
  }
  return false;
}

function hasCycle(head) {
  let slow = head, fast = head;
  while (fast?.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;       // on a round track the fast one catches the slow one
  }
  return false;
}
```

</details>

<details>
<summary>Code: 234. Palindrome Linked List</summary>

```js
function isPalindrome(head) {
  let second = reverseList(middleNode(head));       // turn the second half around
  while (second) {
    if (head.val !== second.val) return false;
    head = head.next;
    second = second.next;
  }
  return true;
}
```

</details>

<details>
<summary>Code: 160. Intersection of Two Linked Lists</summary>

```js
function getIntersectionNode(a, b) {
  let first = a, second = b;
  while (first !== second) {
    first = first ? first.next : b;                 // at the end, go on in the other list
    second = second ? second.next : a;              // so both walk a + b steps
  }
  return first;                                     // the common node, or null
}
```

</details>

<details>
<summary>Code: 203. Remove Linked List Elements</summary>

```js
function removeElements(head, val) {
  const front = new ListNode(0, head);
  let node = front;
  while (node.next) {
    if (node.next.val === val) node.next = node.next.next;      // stay, the next one may be wrong too
    else node = node.next;
  }
  return front.next;
}
```

</details>

<details>
<summary>Code: 19. Remove Nth Node From End of List</summary>

```js
function removeNthFromEnd(head, n) {
  const front = new ListNode(0, head);
  let ahead = front, behind = front;
  for (let i = 0; i < n; i++) ahead = ahead.next;               // a gap of n
  while (ahead.next) { ahead = ahead.next; behind = behind.next; }
  behind.next = behind.next.next;
  return front.next;
}
```

Two walks work as well: count first, then go to length − n. The gap saves the second walk.

</details>

<details>
<summary>Code: 83. Remove Duplicates from Sorted List</summary>

```js
function deleteDuplicates(head) {
  let node = head;
  while (node?.next) {
    if (node.val === node.next.val) node.next = node.next.next;
    else node = node.next;
  }
  return head;
}
```

</details>

<details>
<summary>Code: 328. Odd Even Linked List</summary>

```js
function oddEvenList(head) {
  if (!head) return null;
  const evenHead = head.next;
  let odd = head, even = evenHead;
  while (even?.next) {
    odd.next = even.next;
    odd = odd.next;
    even.next = odd.next;
    even = even.next;
  }
  odd.next = evenHead;                                          // hang the even ones behind
  return head;
}
```

</details>

<details>
<summary>Code: 2. Add Two Numbers</summary>

```js
function addTwoNumbers(a, b) {
  const front = new ListNode(0);
  let last = front, carry = 0;
  while (a || b || carry) {
    const sum = (a?.val ?? 0) + (b?.val ?? 0) + carry;
    carry = Math.floor(sum / 10);
    last.next = new ListNode(sum % 10);
    last = last.next;
    a = a?.next;
    b = b?.next;
  }
  return front.next;
}
```

</details>

<details>
<summary>Code: 21. Merge Two Sorted Lists</summary>

```js
function mergeTwoLists(a, b) {
  const front = new ListNode(0);
  let last = front;
  while (a && b) {
    if (a.val <= b.val) { last.next = a; a = a.next; }
    else { last.next = b; b = b.next; }
    last = last.next;
  }
  last.next = a ?? b;                                           // the rest is sorted already
  return front.next;
}
```

</details>

<details>
<summary>Code: 61. Rotate List</summary>

```js
function rotateRight(head, k) {
  if (!head) return null;
  let last = head, length = 1;
  while (last.next) { last = last.next; length++; }
  last.next = head;                                             // close the circle
  for (let i = 0; i < length - (k % length); i++) last = last.next;
  head = last.next;                                             // and open it at the new place
  last.next = null;
  return head;
}
```

</details>

<details>
<summary>Code: 24. Swap Nodes in Pairs</summary>

```js
function swapPairs(head) {
  const front = new ListNode(0, head);
  let before = front;
  while (before.next?.next) {
    const first = before.next, second = first.next;
    first.next = second.next;
    second.next = first;
    before.next = second;
    before = first;
  }
  return front.next;
}

function swapPairsRecursive(head) {
  if (!head?.next) return head;
  const second = head.next;
  head.next = swapPairsRecursive(second.next);                  // trust it: the rest is done
  second.next = head;
  return second;
}
```

</details>

### Common mistakes

- `node.next.next` when `node.next` may be `null` → check both: `while (fast?.next)`
- The old arrow overwritten before you saved it → the rest of the list is gone
- Comparing values instead of nodes → two different nodes may have the same value. `a === b`

________________________________________________________________________________

## 8. Strings

**The problem:** a text can't be changed. `s[0] = 'x'` does nothing. So turn it into a list first (`[...s]`), change that, and put it together with `join('')`.

Nearly all of these need one of two things: **counting letters** or **two pointers**.

```js
function countLetters(s) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  return count;
}
```

If there are only small letters, a list with 26 places is even quicker: `count[c.charCodeAt(0) - 97]++`.

| Problem | Level | What it asks |
|---|---|---|
| [58. Length of Last Word](https://leetcode.com/problems/length-of-last-word/) | Easy | How long is the last word? There may be spaces at the end |
| [2942. Find Words Containing Character](https://leetcode.com/problems/find-words-containing-character/) | Easy | In which words is this letter? |
| [771. Jewels and Stones](https://leetcode.com/problems/jewels-and-stones/) | Easy | How many of my stones are jewels? |
| [3541. Find Most Frequent Vowel and Consonant](https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/) | Easy | The most frequent vowel plus the most frequent other letter |
| [1221. Split a String in Balanced Strings](https://leetcode.com/problems/split-a-string-in-balanced-strings/) | Easy | Cut a text of L and R into as many balanced pieces as possible |
| [541. Reverse String II](https://leetcode.com/problems/reverse-string-ii/) | Easy | In every block of 2k letters, turn the first k around |
| **[125. Valid Palindrome](https://leetcode.com/problems/valid-palindrome/)** | Easy | The same from both sides? Only letters and digits count |
| [1903. Largest Odd Number in String](https://leetcode.com/problems/largest-odd-number-in-string/) | Easy | The biggest odd number that the text starts with |
| **[14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/)** | Easy | The longest start that all words share |
| **[242. Valid Anagram](https://leetcode.com/problems/valid-anagram/)** | Easy | Do both words have the same letters? |
| [205. Isomorphic Strings](https://leetcode.com/problems/isomorphic-strings/) | Easy | Can I swap letters so that one becomes the other? egg → add |
| **[49. Group Anagrams](https://leetcode.com/problems/group-anagrams/)** | Medium | Put words with the same letters into groups |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 58. Length of Last Word | From the back: skip spaces, then count letters | n | 1 |
| 2942. Find Words Containing Character | `includes` for every word | all letters | 1 |
| 771. Jewels and Stones | Jewels into a Set, then one walk | n + m | n |
| 3541. Find Most Frequent Vowel and Consonant | Count, then two maximums | n | 1 |
| 1221. Split a String in Balanced Strings | +1 for L, −1 for R. Every time it's 0, a piece is done | n | 1 |
| 541. Reverse String II | Jump in steps of 2k. The end may be shorter | n | n |
| 125. Valid Palindrome | Clean it first, then two pointers | n | n |
| 1903. Largest Odd Number in String | From the back: the first odd digit. Everything up to there | n | 1 |
| 14. Longest Common Prefix | Letter by letter: does every word have the same one here? | all letters | 1 |
| 242. Valid Anagram | Count one, use it up with the other | n | 1 |
| 205. Isomorphic Strings | Two Maps, there and back. Each letter has one partner | n | 1 |
| 49. Group Anagrams | A key that's the same for the whole group: the sorted letters, or the counts | n · k log k, or n · k | n · k |

</details>

<details>
<summary>Code: 58. Length of Last Word</summary>

```js
function lengthOfLastWord(s) {
  let end = s.length - 1, length = 0;
  while (s[end] === ' ') end--;                                 // spaces at the end
  while (end >= 0 && s[end] !== ' ') { length++; end--; }
  return length;
}
const lengthOfLastWordShort = s => s.trim().split(' ').at(-1).length;      // easier, needs more memory
```

</details>

<details>
<summary>Code: 2942. Find Words Containing Character</summary>

```js
const findWordsContaining = (words, x) => words.flatMap((word, i) => (word.includes(x) ? [i] : []));
```

</details>

<details>
<summary>Code: 771. Jewels and Stones</summary>

```js
function numJewelsInStones(jewels, stones) {
  const isJewel = new Set(jewels);
  return [...stones].filter(stone => isJewel.has(stone)).length;
}
```

</details>

<details>
<summary>Code: 3541. Find Most Frequent Vowel and Consonant</summary>

```js
function maxFreqSum(s) {
  let vowel = 0, other = 0;
  for (const [c, n] of countLetters(s)) {
    if ('aeiou'.includes(c)) vowel = Math.max(vowel, n);
    else other = Math.max(other, n);
  }
  return vowel + other;
}
```

</details>

<details>
<summary>Code: 1221. Split a String in Balanced Strings</summary>

```js
function balancedStringSplit(s) {
  let balance = 0, parts = 0;
  for (const c of s) {
    balance += c === 'L' ? 1 : -1;
    if (balance === 0) parts++;                                 // as early as possible gives the most
  }
  return parts;
}
```

</details>

<details>
<summary>Code: 541. Reverse String II</summary>

```js
function reverseStr(s, k) {
  const chars = [...s];
  for (let start = 0; start < chars.length; start += 2 * k) {
    let left = start, right = Math.min(start + k, chars.length) - 1;
    while (left < right) {
      [chars[left], chars[right]] = [chars[right], chars[left]];
      left++;
      right--;
    }
  }
  return chars.join('');
}
```

</details>

<details>
<summary>Code: 125. Valid Palindrome</summary>

```js
function isPalindromeText(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0, right = clean.length - 1;
  while (left < right) if (clean[left++] !== clean[right--]) return false;
  return true;
}
```

Without the copy (O(1) space): let both pointers jump over everything that isn't a letter or digit.

</details>

<details>
<summary>Code: 1903. Largest Odd Number in String</summary>

```js
function largestOddNumber(num) {
  for (let end = num.length - 1; end >= 0; end--) {
    if (Number(num[end]) % 2 === 1) return num.slice(0, end + 1);
  }
  return '';
}
```

</details>

<details>
<summary>Code: 14. Longest Common Prefix</summary>

```js
function longestCommonPrefix(words) {
  for (let i = 0; i < words[0].length; i++) {
    if (words.some(word => word[i] !== words[0][i])) return words[0].slice(0, i);
  }
  return words[0];
}
```

</details>

<details>
<summary>Code: 242. Valid Anagram</summary>

```js
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = countLetters(s);
  for (const c of t) {
    if (!count.get(c)) return false;                            // missing, or used up
    count.set(c, count.get(c) - 1);
  }
  return true;
}
```

</details>

<details>
<summary>Code: 205. Isomorphic Strings</summary>

```js
function isIsomorphic(s, t) {
  const there = new Map(), back = new Map();
  for (let i = 0; i < s.length; i++) {
    if (!there.has(s[i]) && !back.has(t[i])) { there.set(s[i], t[i]); back.set(t[i], s[i]); }
    if (there.get(s[i]) !== t[i] || back.get(t[i]) !== s[i]) return false;
  }
  return true;
}
```

</details>

<details>
<summary>Code: 49. Group Anagrams</summary>

```js
function groupAnagrams(words, keyOf = sortedKey) {
  const groups = new Map();
  for (const word of words) {
    const key = keyOf(word);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}
const sortedKey = word => [...word].sort().join('');            // 'tea' and 'eat' → 'aet'

function countKey(word) {                                       // without sorting: how often each letter
  const count = new Array(26).fill(0);
  for (const c of word) count[c.charCodeAt(0) - 97]++;
  return count.join(',');
}
```

`Map.groupBy(words, sortedKey)` does the same in one line. Say it, but be able to write it.

</details>

### Common mistakes

- `s.split('')` breaks emojis in two. `[...s]` doesn't
- Building a text with `+=` in a loop is fine in JavaScript (10 lakh letters: 36 ms). In Java it isn't

________________________________________________________________________________

## 9. Stacks and Queues

**The problem:** `{ [ ( ) ] }`: when a bracket closes, which one must it fit to? The **last** one that was opened.

| | Who comes out first? | In JavaScript | In real life |
|---|---|---|---|
| **Stack** | The last one in, like plates | `push`, `pop` | Undo, the call stack, the back button |
| **Queue** | The first one in, like at a counter | `push`, and an index instead of `shift` | Jobs, BFS, messages |

**A queue without `shift()`:** just walk. The list may grow while you walk through it:

```js
const queue = [start];
for (const item of queue) {
  // ... queue.push(next) works here
}
```

**The waiting stack** (people call it *monotonic stack*) is the most useful trick of this section. Question: for each day, how long until it's warmer? Put each day on the stack, it **waits**. When a warm day comes, it answers everybody who's cooler:

| Day | Temperature | Gets its answer now | Still waiting |
|---|---|---|---|
| 0 | 73 | | 73 |
| 1 | 74 | day 0: 1 day | 74 |
| 2 | 71 | | 74, 71 |
| 3 | 69 | | 74, 71, 69 |
| 4 | 72 | day 3: 1 day, day 2: 2 days | 74, 72 |
| 5 | 76 | day 4: 1 day, day 1: 4 days | 76 |

```js
function dailyTemperatures(temps) {
  const result = new Array(temps.length).fill(0);
  const waiting = [];                                           // days that still wait for a warmer one
  for (let day = 0; day < temps.length; day++) {
    while (waiting.length && temps[waiting.at(-1)] < temps[day]) {
      const before = waiting.pop();
      result[before] = day - before;
    }
    waiting.push(day);
  }
  return result;
}
```

It looks like two loops, but it's O(n): each day goes in once and comes out once. Say exactly this sentence in the interview.

| Problem | Level | What it asks |
|---|---|---|
| [225. Implement Stack using Queues](https://leetcode.com/problems/implement-stack-using-queues/) | Easy | A stack, but you only have a queue |
| **[232. Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/)** | Easy | A queue, but you only have stacks |
| **[20. Valid Parentheses](https://leetcode.com/problems/valid-parentheses/)** | Easy | Do all brackets fit? |
| **[155. Min Stack](https://leetcode.com/problems/min-stack/)** | Medium | A stack that always knows its smallest value, in O(1) |
| [1021. Remove Outermost Parentheses](https://leetcode.com/problems/remove-outermost-parentheses/) | Easy | Remove the outer brackets of each part |
| [150. Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) | Medium | Calculate `2 1 + 3 *` |
| [496. Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/) | Easy | For some numbers: the next bigger one to the right |
| [503. Next Greater Element II](https://leetcode.com/problems/next-greater-element-ii/) | Medium | The same in a circle |
| **[739. Daily Temperatures](https://leetcode.com/problems/daily-temperatures/)** | Medium | How many days until it's warmer? |
| **[994. Rotting Oranges](https://leetcode.com/problems/rotting-oranges/)** | Medium | Each minute rotten oranges infect their neighbours. When are all rotten? |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 225. Implement Stack using Queues | After each push, let all the others go around once. Then the new one is in front | push n, pop 1 | n |
| 232. Implement Queue using Stacks | Two stacks. Only when the second is empty, pour the first one over. That turns the order around | 1 on average | n |
| 20. Valid Parentheses | Open ones on the stack. A closing one must fit the top. At the end it must be empty | n | n |
| 155. Min Stack | Save with each value: the smallest up to here | 1 | n |
| 1021. Remove Outermost Parentheses | Count the depth. No stack needed | n | 1 |
| 150. Evaluate Reverse Polish Notation | Numbers on the stack. A sign takes two off. Careful: the second one comes out first | n | n |
| 496. Next Greater Element I | Waiting stack over the long list, answers in a Map | n + m | n |
| 503. Next Greater Element II | Walk around twice with `i % n` | n | n |
| 739. Daily Temperatures | Waiting stack, the code is above | n | n |
| 994. Rotting Oranges | BFS from **all** rotten ones at once. One round is one minute | cells | cells |

</details>

<details>
<summary>Code: 225. Implement Stack using Queues</summary>

```js
class MyStack {
  #queue = [];

  push(x) {
    this.#queue.push(x);
    for (let i = 1; i < this.#queue.length; i++) this.#queue.push(this.#queue.shift());   // x to the front
  }
  pop() { return this.#queue.shift(); }
  top() { return this.#queue[0]; }
  empty() { return this.#queue.length === 0; }
}
```

With two queues it works as well, but one is enough.

</details>

<details>
<summary>Code: 232. Implement Queue using Stacks</summary>

```js
class MyQueue {
  #in = [];
  #out = [];

  push(x) { this.#in.push(x); }
  peek() {
    if (!this.#out.length) while (this.#in.length) this.#out.push(this.#in.pop());   // turned around
    return this.#out.at(-1);
  }
  pop() {
    this.peek();
    return this.#out.pop();
  }
  empty() { return !this.#in.length && !this.#out.length; }
}
```

</details>

<details>
<summary>Code: 20. Valid Parentheses</summary>

```js
function isValid(s) {
  const opener = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const c of s) {
    if (!opener[c]) stack.push(c);
    else if (stack.pop() !== opener[c]) return false;           // the last one opened must fit
  }
  return stack.length === 0;
}
```

</details>

<details>
<summary>Code: 155. Min Stack</summary>

```js
class MinStack {
  #stack = [];                                                  // pairs: [value, smallest so far]

  push(val) { this.#stack.push([val, Math.min(val, this.getMin() ?? val)]); }
  pop() { this.#stack.pop(); }
  top() { return this.#stack.at(-1)[0]; }
  getMin() { return this.#stack.at(-1)?.[1]; }
}
```

</details>

<details>
<summary>Code: 1021. Remove Outermost Parentheses</summary>

```js
function removeOuterParentheses(s) {
  let depth = 0, result = '';
  for (const c of s) {
    if (c === ')') depth--;
    if (depth > 0) result += c;
    if (c === '(') depth++;
  }
  return result;
}
```

</details>

<details>
<summary>Code: 150. Evaluate Reverse Polish Notation</summary>

```js
function evalRPN(tokens) {
  const math = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => Math.trunc(a / b),                           // towards zero, not down
  };
  const stack = [];
  for (const token of tokens) {
    if (!math[token]) { stack.push(Number(token)); continue; }
    const b = stack.pop(), a = stack.pop();                     // the second one comes out first
    stack.push(math[token](a, b));
  }
  return stack[0];
}
```

</details>

<details>
<summary>Code: 496. Next Greater Element I</summary>

```js
function nextGreaterElement(nums1, nums2) {
  const next = new Map(), waiting = [];
  for (const n of nums2) {
    while (waiting.length && waiting.at(-1) < n) next.set(waiting.pop(), n);
    waiting.push(n);
  }
  return nums1.map(n => next.get(n) ?? -1);
}
```

</details>

<details>
<summary>Code: 503. Next Greater Element II</summary>

```js
function nextGreaterElements(nums) {
  const n = nums.length, result = new Array(n).fill(-1), waiting = [];
  for (let i = 0; i < 2 * n; i++) {                             // twice around the circle
    const now = nums[i % n];
    while (waiting.length && nums[waiting.at(-1)] < now) result[waiting.pop()] = now;
    if (i < n) waiting.push(i);
  }
  return result;
}
```

</details>

<details>
<summary>Code: 994. Rotting Oranges</summary>

```js
function orangesRotting(grid) {
  let rotten = [], fresh = 0, minutes = 0;
  grid.forEach((row, r) => row.forEach((cell, c) => {
    if (cell === 2) rotten.push([r, c]);
    if (cell === 1) fresh++;
  }));
  while (rotten.length && fresh) {                              // one round = one minute
    const next = [];
    for (const [r, c] of rotten) {
      for (const [y, x] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (grid[y]?.[x] !== 1) continue;
        grid[y][x] = 2;
        fresh--;
        next.push([y, x]);
      }
    }
    rotten = next;
    minutes++;
  }
  return fresh ? -1 : minutes;
}
```

</details>

### Common mistakes

- `stack.pop()` on an empty list gives `undefined`, not an error → `)` alone must be wrong
- `Math.floor(-7 / 2)` is −4. LeetCode wants −3: `Math.trunc`

________________________________________________________________________________

# Part 3: Searching and Windows

Sections 10 and 11. If you only have two weeks before an interview, do these two, plus hashing and trees.

## 10. Binary Search

**The problem:** everybody knows the idea. And nearly everybody gets stuck at `<` or `<=`, `middle` or `middle + 1`.

So learn **one** form that solves almost all of them. Imagine every place answers a yes/no question, and the answers look like this:

```text
no  no  no  no  YES  yes  yes
                 ↑ find the first yes
```

```js
// no, no, no, yes, yes: finds the first yes. If there's none, you get `right`
function firstTrue(left, right, test) {
  while (left < right) {
    const middle = left + Math.floor((right - left) / 2);
    if (test(middle)) right = middle;                // yes: it's this one, or one before it
    else left = middle + 1;                          // no: it must come later
  }
  return left;
}
```

Then you only have to find the question:

| Problem | The question for `i` |
|---|---|
| First place with a number ≥ 8 | `nums[i] >= 8` |
| First bad version | `isBadVersion(i)` |
| Smallest number in a turned list | `nums[i] <= nums.at(-1)` |
| Top of a mountain | `nums[i] > nums[i + 1]` |
| **How fast do I have to eat?** | `hours(i) <= h` |

The last line is the big one: **search the answer, not the list.** "The smallest speed that's still fast enough". Slow speeds: no, no, no. From some speed on: yes, yes, yes. You see it in problems with ships, pages, days, distances.

```js
function minEatingSpeed(piles, h) {
  const hours = speed => piles.reduce((sum, pile) => sum + Math.ceil(pile / speed), 0);
  return firstTrue(1, Math.max(...piles), speed => hours(speed) <= h);
}
```

**The middle without a trap:** `(left + right) / 2` can get too big in Java or C++. `left + (right - left) / 2` can't. In JavaScript it makes no difference, but they like to hear it.

| Problem | Level | What it asks |
|---|---|---|
| [69. Sqrt(x)](https://leetcode.com/problems/sqrtx/) | Easy | The whole part of the square root, without `Math.sqrt` |
| [374. Guess Number Higher or Lower](https://leetcode.com/problems/guess-number-higher-or-lower/) | Easy | Guess a number. You hear: higher or lower |
| **[33. Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/)** | Medium | A sorted list was turned: 4 5 6 1 2 3. Find a number |
| [278. First Bad Version](https://leetcode.com/problems/first-bad-version/) | Easy | From some version on, all are broken. Which was the first? |
| **[162. Find Peak Element](https://leetcode.com/problems/find-peak-element/)** | Medium | Any place that's higher than its neighbours |
| **[153. Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)** | Medium | The smallest number in a turned list |
| **[34. Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/)** | Medium | The first and the last place of a number |
| [852. Peak Index in a Mountain Array](https://leetcode.com/problems/peak-index-in-a-mountain-array/) | Medium | The top of a list that goes up, then down |
| [540. Single Element in a Sorted Array](https://leetcode.com/problems/single-element-in-a-sorted-array/) | Medium | Sorted, everything twice, one only once |
| [658. Find K Closest Elements](https://leetcode.com/problems/find-k-closest-elements/) | Medium | The k numbers nearest to x |
| **[875. Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/)** | Medium | Koko eats bananas, k per hour. The smallest k so that all are gone within h hours |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 69. Sqrt(x) | The first number whose square is too big, minus one | log n | 1 |
| 374. Guess Number Higher or Lower | Question: is the secret number at most x? | log n | 1 |
| 33. Search in Rotated Sorted Array | One half is always in order. Is it in there? Otherwise the other half | log n | 1 |
| 278. First Bad Version | Exactly the form above | log n | 1 |
| 162. Find Peak Element | Goes down to the right? Then there's a peak here or on the left | log n | 1 |
| 153. Find Minimum in Rotated Sorted Array | Question: is it at most as big as the last one? | log n | 1 |
| 34. Find First and Last Position of Element in Sorted Array | Two searches: first ≥ target, first > target | log n | 1 |
| 852. Peak Index in a Mountain Array | The same code as 162 | log n | 1 |
| 540. Single Element in a Sorted Array | Look at pairs. Before the single one they all fit, behind it none | log n | 1 |
| 658. Find K Closest Elements | Search the **start of the window**: is the left end nearer than the one just behind the right end? | log n + k | k |
| 875. Koko Eating Bananas | Search the answer, the code is above. (Not in the course) | n log m | 1 |

</details>

<details>
<summary>Code: 69. Sqrt(x)</summary>

```js
const mySqrt = x => firstTrue(1, x + 1, n => n * n > x) - 1;
```

</details>

<details>
<summary>Code: 374. Guess Number Higher or Lower</summary>

```js
const guessNumber = n => firstTrue(1, n, x => guess(x) <= 0);       // guess(x) is given by LeetCode
```

</details>

<details>
<summary>Code: 33. Search in Rotated Sorted Array</summary>

```js
function searchRotated(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    if (nums[middle] === target) return middle;
    if (nums[left] <= nums[middle]) {                                // the left half is in order
      if (nums[left] <= target && target < nums[middle]) right = middle - 1;
      else left = middle + 1;
    } else {                                                         // then the right half is
      if (nums[middle] < target && target <= nums[right]) left = middle + 1;
      else right = middle - 1;
    }
  }
  return -1;
}
```

</details>

<details>
<summary>Code: 278. First Bad Version</summary>

```js
const firstBadVersion = n => firstTrue(1, n, isBadVersion);
```

</details>

<details>
<summary>Code: 162. Find Peak Element</summary>

```js
const findPeakElement = nums => firstTrue(0, nums.length - 1, i => nums[i] > nums[i + 1]);
```

</details>

<details>
<summary>Code: 153. Find Minimum in Rotated Sorted Array</summary>

```js
const findMin = nums => nums[firstTrue(0, nums.length - 1, i => nums[i] <= nums.at(-1))];
```

</details>

<details>
<summary>Code: 34. Find First and Last Position of Element in Sorted Array</summary>

```js
function searchRange(nums, target) {
  const first = firstTrue(0, nums.length, i => nums[i] >= target);
  const after = firstTrue(0, nums.length, i => nums[i] > target);
  return first === after ? [-1, -1] : [first, after - 1];
}
```

</details>

<details>
<summary>Code: 540. Single Element in a Sorted Array</summary>

```js
function singleNonDuplicate(nums) {
  const pair = firstTrue(0, (nums.length - 1) / 2, p => nums[2 * p] !== nums[2 * p + 1]);
  return nums[2 * pair];                             // before the single one, all pairs fit
}
```

</details>

<details>
<summary>Code: 658. Find K Closest Elements</summary>

```js
function findClosestElements(arr, k, x) {
  const start = firstTrue(0, arr.length - k, i => x - arr[i] <= arr[i + k] - x);
  return arr.slice(start, start + k);                // search the start of the window, not x
}
```

</details>

### Common mistakes

- `while (left <= right)` together with `right = middle` → never ends. Use `<` with `right = middle`, and `<=` with `right = middle - 1`
- Searching for a number when they ask for its first place → the form above always gives the **first** one

________________________________________________________________________________

## 11. Two Pointers and Sliding Window

**The problem:** all pairs, or all pieces of a text, that's O(n²). But most of them can't be the answer, and you can know it without looking.

**Form 1: from both ends.** Works if moving one end has a clear effect:

| Sorted, sum 9 | Sum | So |
|---|---|---|
| **1** 3 4 6 **8** | 9 | Found |
| **1** 3 4 6 **11** | 12, too big | Only a smaller right end helps |
| **1** 3 4 **6** 11 | 7, too small | Only a bigger left end helps |

```js
function twoSumSorted(numbers, target) {
  let left = 0, right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];     // the task counts from 1
    if (sum < target) left++;                             // too small: only a bigger left helps
    else right--;
  }
}
```

**Form 2: the sliding window.** "The longest piece that …". The right end goes on and on. When the window gets bad, the left end follows until it's good again:

```text
for each right end:
    take the new letter in
    while the window is bad:
        take the left letter out, start + 1
    is it the best so far?
```

```js
function characterReplacement(s, k) {
  const count = {};
  let start = 0, most = 0, best = 0;
  for (let end = 0; end < s.length; end++) {
    count[s[end]] = (count[s[end]] ?? 0) + 1;
    most = Math.max(most, count[s[end]]);
    while (end - start + 1 - most > k) count[s[start++]]--;      // too many others to replace
    best = Math.max(best, end - start + 1);
  }
  return best;
}
```

Again: a loop in a loop, but O(n), because `start` only ever moves forward.

**When does a window not work?** When taking something in can make it better **or** worse, for example sums with negative numbers. Then use a [running sum with a Map](#problems-beyond-the-course).

| Problem | Level | What it asks |
|---|---|---|
| **[1. Two Sum](https://leetcode.com/problems/two-sum/)** | Easy | Which two numbers have the sum? (not sorted) |
| **[167. Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/)** | Medium | The same, but sorted |
| [392. Is Subsequence](https://leetcode.com/problems/is-subsequence/) | Easy | Are the letters of s in t, in the same order? |
| [28. Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) | Easy | Where does the word start in the text? |
| **[11. Container With Most Water](https://leetcode.com/problems/container-with-most-water/)** | Medium | Two walls that hold the most water |
| **[15. 3Sum](https://leetcode.com/problems/3sum/)** | Medium | All triples with the sum 0, no doubles |
| **[42. Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/)** | Hard | How much rain stays between the walls? |
| **[3. Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/)** | Medium | The longest piece without a double letter |
| **[424. Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/)** | Medium | You may change k letters. The longest piece of equal letters? |
| **[567. Permutation in String](https://leetcode.com/problems/permutation-in-string/)** | Medium | Is some order of the word inside the text? |
| **[239. Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/)** | Hard | The biggest number in each window of k |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 1. Two Sum | For each one: have I seen its partner? Map from number to place | n | n |
| 167. Two Sum II - Input Array Is Sorted | From both ends, the code is above | n | 1 |
| 392. Is Subsequence | One pointer in each. The one in s only moves when it fits | n | 1 |
| 28. Find the Index of the First Occurrence in a String | Try every place. Fast version: KMP, never goes back in the text | n · m, KMP n + m | 1, or m |
| 11. Container With Most Water | From both ends. Move the **lower** wall, the higher one can't help any more | n | 1 |
| 15. 3Sum | Sort. Fix one, then two pointers for the rest. Jump over equal ones | n² | 1 |
| 42. Trapping Rain Water | Over each place: the lower one of both highest walls. The lower side is already certain | n | 1 |
| 3. Longest Substring Without Repeating Characters | Remember where you last saw each letter. Seen inside the window? Jump behind it | n | letters |
| 424. Longest Repeating Character Replacement | Window is good if length − most frequent ≤ k. The code is above | n | letters |
| 567. Permutation in String | Window with the letters still needed. One too many: shrink. Right length: found | n | letters |
| 239. Sliding Window Maximum | A waiting list of candidates: a new big one throws out all smaller ones before it | n | k |

</details>

<details>
<summary>Code: 1. Two Sum</summary>

```js
function twoSum(nums, target) {
  const seen = new Map();                                 // number → its place
  for (let i = 0; i < nums.length; i++) {
    const partner = target - nums[i];
    if (seen.has(partner)) return [seen.get(partner), i];
    seen.set(nums[i], i);
  }
}
```

The most famous question of all. The slow way is two loops. The `Map` remembers what you've already seen.

</details>

<details>
<summary>Code: 392. Is Subsequence</summary>

```js
function isSubsequence(s, t) {
  let i = 0;
  for (const c of t) if (c === s[i]) i++;
  return i === s.length;
}
```

</details>

<details>
<summary>Code: 28. Find the Index of the First Occurrence in a String</summary>

```js
function strStr(text, word) {
  for (let i = 0; i + word.length <= text.length; i++) {
    if (text.startsWith(word, i)) return i;
  }
  return -1;
}

function kmp(text, word) {
  const fits = [0];                              // how many letters of the start fit again, up to here
  for (let i = 1, len = 0; i < word.length; i++) {
    while (len > 0 && word[i] !== word[len]) len = fits[len - 1];
    if (word[i] === word[len]) len++;
    fits[i] = len;
  }
  for (let i = 0, len = 0; i < text.length; i++) {
    while (len > 0 && text[i] !== word[len]) len = fits[len - 1];    // fall back, never go back in text
    if (text[i] === word[len]) len++;
    if (len === word.length) return i - len + 1;
  }
  return -1;
}
```

KMP first asks about the word itself: "if it breaks off here, how many letters of the start do I already have again?" In `aaab` after `aaa` that's two. I searched for 2,000 times `a` plus `b` in 2 lakh `a`: letter by letter 2.8 seconds, KMP 7 ms. It's rarely asked, but know the idea.

</details>

<details>
<summary>Code: 11. Container With Most Water</summary>

```js
function maxArea(height) {
  let left = 0, right = height.length - 1, best = 0;
  while (left < right) {
    best = Math.max(best, (right - left) * Math.min(height[left], height[right]));
    if (height[left] < height[right]) left++;             // the lower wall is the limit, so change that one
    else right--;
  }
  return best;
}
```

</details>

<details>
<summary>Code: 15. 3Sum</summary>

```js
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i < nums.length - 2 && nums[i] <= 0; i++) {
    if (nums[i] === nums[i - 1]) continue;                // the same start again
    let left = i + 1, right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum < 0) left++;
      else if (sum > 0) right--;
      else {
        result.push([nums[i], nums[left], nums[right]]);
        while (nums[left] === nums[left + 1]) left++;     // the same pair again
        left++;
        right--;
      }
    }
  }
  return result;
}
```

</details>

<details>
<summary>Code: 42. Trapping Rain Water</summary>

```js
function trap(height) {
  let left = 0, right = height.length - 1, leftMax = 0, rightMax = 0, water = 0;
  while (left < right) {
    if (height[left] < height[right]) {                   // on the right there's a higher wall for sure
      leftMax = Math.max(leftMax, height[left]);
      water += leftMax - height[left++];
    } else {
      rightMax = Math.max(rightMax, height[right]);
      water += rightMax - height[right--];
    }
  }
  return water;
}
```

</details>

<details>
<summary>Code: 3. Longest Substring Without Repeating Characters</summary>

```js
function lengthOfLongestSubstring(s) {
  const last = new Map();                                 // letter → where I saw it last
  let start = 0, best = 0;
  for (let end = 0; end < s.length; end++) {
    if (last.get(s[end]) >= start) start = last.get(s[end]) + 1;
    last.set(s[end], end);
    best = Math.max(best, end - start + 1);
  }
  return best;
}
```

</details>

<details>
<summary>Code: 567. Permutation in String</summary>

```js
function checkInclusion(word, text) {
  const need = new Map();                                 // letter → how many are still missing
  for (const c of word) need.set(c, (need.get(c) ?? 0) + 1);
  let start = 0;
  for (let end = 0; end < text.length; end++) {
    need.set(text[end], (need.get(text[end]) ?? 0) - 1);
    while (need.get(text[end]) < 0) {                     // one too many: make the window smaller
      need.set(text[start], need.get(text[start]) + 1);
      start++;
    }
    if (end - start + 1 === word.length) return true;
  }
  return false;
}
```

</details>

<details>
<summary>Code: 239. Sliding Window Maximum</summary>

```js
function maxSlidingWindow(nums, k) {
  const places = [], result = [];                         // places of numbers, the biggest in front
  let front = 0;
  for (let i = 0; i < nums.length; i++) {
    while (places.length > front && nums[places.at(-1)] <= nums[i]) places.pop();    // can't win any more
    places.push(i);
    if (places[front] <= i - k) front++;                  // fell out of the window
    if (i >= k - 1) result.push(nums[places[front]]);
  }
  return result;
}
```

</details>

(160, where two lists join, belongs here too. It's in [section 7](#7-linked-lists).)

### Common mistakes

- 3Sum without jumping over equal numbers → the same triple several times
- Counting the window wrong → its length is `end - start + 1`

________________________________________________________________________________

# Part 4: Trees, Heaps, Maps

Sections 12 to 15. Trees look hard and are mostly five lines long, once you trust the recursion.

## 12. Binary Trees

**The problem:** folders in folders, answers to answers, the HTML of a page. A loop doesn't know how deep it goes. Recursion doesn't care.

```js
class TreeNode {
  constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }
}
```

```text
        4
      /   \
     2     6
    / \   / \
   1   3 5   7
```

**Four ways through a tree.** The names only say **when the node itself** gets its turn:

| Name | Order | Here | Good for |
|---|---|---|---|
| **Pre**order | Node, left, right | 4 2 1 3 6 5 7 | Copying, saving |
| **In**order | Left, node, right | 1 2 3 4 5 6 7 | Search trees: it comes out **sorted** |
| **Post**order | Left, right, node | 1 3 2 5 7 6 4 | When I need the children's answers first |
| **Level** order | Line by line | 4, 2 6, 1 3 5 7 | "Level", "nearest", "seen from the right" |

```js
function traverse(root) {
  const pre = [], inside = [], post = [];
  function visit(node) {
    if (!node) return;
    pre.push(node.val);                      // before both sides
    visit(node.left);
    inside.push(node.val);                   // between them: sorted, if it's a search tree
    visit(node.right);
    post.push(node.val);                     // after both: the children are done
  }
  visit(root);
  return { pre, inside, post };
}
```

The first three go deep first (**DFS**, with recursion or a stack). The last one goes wide first (**BFS**, with a queue).

**Nearly every tree problem is one of three kinds.** Find out which one, and it's half solved:

| Kind | The question you ask | Examples |
|---|---|---|
| The answer comes **up** | "If both children tell me theirs, what do I tell my parent?" | Depth, balanced, same tree |
| Something goes **down** | "What must my children know from me?" | Path sum, good nodes, valid search tree |
| **Level by level** | "What's in this line?" | Right side view, zigzag |

**The trick in the harder ones:** what I tell my parent isn't what I'm looking for. Diameter: I look for the longest path that turns around at some node. But my parent can only use **one** of my sides. So: return one thing, remember the other one.

```js
function diameterOfBinaryTree(root) {
  let best = 0;
  function depth(node) {
    if (!node) return 0;
    const left = depth(node.left), right = depth(node.right);
    best = Math.max(best, left + right);     // the longest way that turns around here
    return 1 + Math.max(left, right);        // but my parent can only use one side
  }
  depth(root);
  return best;
}
```

| Problem | Level | What it asks |
|---|---|---|
| [144. Binary Tree Preorder Traversal](https://leetcode.com/problems/binary-tree-preorder-traversal/) | Easy | All values, node first |
| [94. Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/) | Easy | All values, left side first |
| [145. Binary Tree Postorder Traversal](https://leetcode.com/problems/binary-tree-postorder-traversal/) | Easy | All values, node last |
| **[102. Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/)** | Medium | Line by line, one list for each level |
| **[104. Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/)** | Easy | How many levels? |
| [112. Path Sum](https://leetcode.com/problems/path-sum/) | Easy | Is there a path from the root to a leaf with this sum? |
| [101. Symmetric Tree](https://leetcode.com/problems/symmetric-tree/) | Easy | Is the left side the mirror of the right side? |
| **[226. Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/)** | Easy | Mirror the whole tree |
| **[100. Same Tree](https://leetcode.com/problems/same-tree/)** | Easy | Are two trees equal? |
| **[110. Balanced Binary Tree](https://leetcode.com/problems/balanced-binary-tree/)** | Easy | Does the height of both sides never differ by more than 1? |
| **[543. Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/)** | Easy | The longest path between any two nodes |
| [103. Binary Tree Zigzag Level Order Traversal](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/) | Medium | Line by line, every second line from right to left |
| [572. Subtree of Another Tree](https://leetcode.com/problems/subtree-of-another-tree/) | Easy | Is the small tree somewhere inside the big one? |
| **[236. Lowest Common Ancestor of a Binary Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/)** | Medium | The lowest node that has both p and q below it |
| **[199. Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/)** | Medium | What do you see when you look from the right? |
| [1448. Count Good Nodes in Binary Tree](https://leetcode.com/problems/count-good-nodes-in-binary-tree/) | Medium | How many nodes are at least as big as everything above them? |
| [116. Populating Next Right Pointers in Each Node](https://leetcode.com/problems/populating-next-right-pointers-in-each-node/) | Medium | Connect each node with its right neighbour. The tree is full |
| [124. Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/) | Hard | The path with the biggest sum, it may start and end anywhere |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 144. Binary Tree Preorder Traversal | Recursion, see above. As a loop: a stack, and the right child goes in first | n | height |
| 94. Binary Tree Inorder Traversal | As a loop: go left as far as possible, take one, go right | n | height |
| 145. Binary Tree Postorder Traversal | As a loop: node, right, left, and then turn the result around | n | height |
| 102. Binary Tree Level Order Traversal | Keep a whole level in a list. The next level is all their children | n | widest level |
| 104. Maximum Depth of Binary Tree | 1 + the deeper side. An empty tree is 0 | n | height |
| 112. Path Sum | Go down with what's left of the sum. Only check at a **leaf** | n | height |
| 101. Symmetric Tree | Compare two nodes: left of one with right of the other | n | height |
| 226. Invert Binary Tree | Swap both sides, at every node | n | height |
| 100. Same Tree | Both empty: yes. One empty: no. Otherwise the value and both sides | n | height |
| 110. Balanced Binary Tree | Return the height, and −1 for "broken already" | n | height |
| 543. Diameter of Binary Tree | At each node: left depth plus right depth. The code is above | n | height |
| 103. Binary Tree Zigzag Level Order Traversal | Like 102, then turn every second list around | n | n |
| 572. Subtree of Another Tree | At every node: are they the same from here? | n · m | height |
| 236. Lowest Common Ancestor of a Binary Tree | Ask both sides. Both found something? Then it's me. Otherwise pass on what was found | n | height |
| 199. Binary Tree Right Side View | The last one of each level | n | n |
| 1448. Count Good Nodes in Binary Tree | Take the biggest value so far down with you | n | height |
| 116. Populating Next Right Pointers in Each Node | Use the arrows of the level above to walk through this one | n | 1 |
| 124. Binary Tree Maximum Path Sum | Like diameter: return one side, remember both. Leave out a side that's below 0 | n | height |

</details>

<details>
<summary>Code: 144. Binary Tree Preorder Traversal</summary>

```js
function preorderLoop(root) {
  const result = [], stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    result.push(node.val);
    if (node.right) stack.push(node.right);  // the right one first, so the left one comes out first
    if (node.left) stack.push(node.left);
  }
  return result;
}
```

</details>

<details>
<summary>Code: 94. Binary Tree Inorder Traversal</summary>

```js
function inorderLoop(root) {
  const result = [], stack = [];
  let node = root;
  while (node || stack.length) {
    while (node) { stack.push(node); node = node.left; }        // as far left as possible
    node = stack.pop();
    result.push(node.val);
    node = node.right;
  }
  return result;
}
```

</details>

<details>
<summary>Code: 145. Binary Tree Postorder Traversal</summary>

```js
function postorderLoop(root) {               // node, right, left ... and then turned around
  const result = [], stack = root ? [root] : [];
  while (stack.length) {
    const node = stack.pop();
    result.push(node.val);
    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }
  return result.reverse();
}

function postorderOneStack(root) {
  const result = [], stack = [];
  let node = root, last = null;
  while (node || stack.length) {
    while (node) { stack.push(node); node = node.left; }
    const top = stack.at(-1);
    if (top.right && top.right !== last) node = top.right;      // its right side isn't done yet
    else { result.push(top.val); last = stack.pop(); }
  }
  return result;
}
```

The second one doesn't turn anything around. It remembers which node was finished last, so it knows whether the right side is done.

</details>

<details>
<summary>Code: 102. Binary Tree Level Order Traversal</summary>

```js
function levelOrder(root) {
  const result = [];
  let level = root ? [root] : [];
  while (level.length) {
    result.push(level.map(node => node.val));
    level = level.flatMap(node => [node.left, node.right]).filter(Boolean);
  }
  return result;
}

function levelOrderRecursive(node, depth = 0, result = []) {
  if (!node) return result;
  (result[depth] ??= []).push(node.val);
  levelOrderRecursive(node.left, depth + 1, result);
  return levelOrderRecursive(node.right, depth + 1, result);
}
```

The second one goes deep first, and puts each value into the list of its depth.

</details>

<details>
<summary>Code: 104. Maximum Depth of Binary Tree</summary>

```js
const maxDepth = node => (node ? 1 + Math.max(maxDepth(node.left), maxDepth(node.right)) : 0);
```

</details>

<details>
<summary>Code: 112. Path Sum</summary>

```js
function hasPathSum(node, target) {
  if (!node) return false;
  const rest = target - node.val;
  if (!node.left && !node.right) return rest === 0;             // only a leaf may end the path
  return hasPathSum(node.left, rest) || hasPathSum(node.right, rest);
}
```

</details>

<details>
<summary>Code: 101. Symmetric Tree</summary>

```js
const isSymmetric = root => isMirror(root, root);

function isMirror(a, b) {
  if (!a || !b) return a === b;
  return a.val === b.val && isMirror(a.left, b.right) && isMirror(a.right, b.left);
}
```

As a loop: a queue with pairs, and the same comparison.

</details>

<details>
<summary>Code: 226. Invert Binary Tree</summary>

```js
function invertTree(node) {
  if (!node) return null;
  [node.left, node.right] = [invertTree(node.right), invertTree(node.left)];
  return node;
}
```

</details>

<details>
<summary>Code: 100. Same Tree</summary>

```js
function isSameTree(a, b) {
  if (!a || !b) return a === b;
  return a.val === b.val && isSameTree(a.left, b.left) && isSameTree(a.right, b.right);
}
```

</details>

<details>
<summary>Code: 110. Balanced Binary Tree</summary>

```js
function isBalanced(root) {
  function height(node) {                    // -1 means: something below isn't balanced
    if (!node) return 0;
    const left = height(node.left), right = height(node.right);
    if (left < 0 || right < 0 || Math.abs(left - right) > 1) return -1;
    return 1 + Math.max(left, right);
  }
  return height(root) >= 0;
}
```

</details>

<details>
<summary>Code: 103. Binary Tree Zigzag Level Order Traversal</summary>

```js
const zigzagLevelOrder = root => levelOrder(root).map((level, i) => (i % 2 ? level.reverse() : level));
```

Uses `levelOrder` from 102.

</details>

<details>
<summary>Code: 572. Subtree of Another Tree</summary>

```js
function isSubtree(root, sub) {
  if (!root) return false;
  return isSameTree(root, sub) || isSubtree(root.left, sub) || isSubtree(root.right, sub);
}
```

Uses `isSameTree` from 100.

</details>

<details>
<summary>Code: 236. Lowest Common Ancestor of a Binary Tree</summary>

```js
function lowestCommonAncestor(node, p, q) {
  if (!node || node === p || node === q) return node;
  const left = lowestCommonAncestor(node.left, p, q), right = lowestCommonAncestor(node.right, p, q);
  return left && right ? node : left ?? right;                  // one on each side: it's this node
}
```

</details>

<details>
<summary>Code: 199. Binary Tree Right Side View</summary>

```js
const rightSideView = root => levelOrder(root).map(level => level.at(-1));
```

Uses `levelOrder` from 102.

</details>

<details>
<summary>Code: 1448. Count Good Nodes in Binary Tree</summary>

```js
function goodNodes(node, biggest = -Infinity) {
  if (!node) return 0;
  const next = Math.max(biggest, node.val);
  return (node.val >= biggest ? 1 : 0) + goodNodes(node.left, next) + goodNodes(node.right, next);
}
```

</details>

<details>
<summary>Code: 116. Populating Next Right Pointers in Each Node</summary>

```js
function connect(root) {
  for (let first = root; first?.left; first = first.left) {     // level by level
    for (let node = first; node; node = node.next) {            // along the arrows we just made
      node.left.next = node.right;
      node.right.next = node.next?.left ?? null;
    }
  }
  return root;
}
```

</details>

<details>
<summary>Code: 124. Binary Tree Maximum Path Sum</summary>

```js
function maxPathSum(root) {
  let best = -Infinity;
  function gain(node) {
    if (!node) return 0;
    const left = Math.max(0, gain(node.left)), right = Math.max(0, gain(node.right));   // leave out losses
    best = Math.max(best, node.val + left + right);
    return node.val + Math.max(left, right);
  }
  gain(root);
  return best;
}
```

</details>

**Height** is log n if the tree is balanced, and n if it's only a long line.

### Common mistakes

- Path sum: `if (!node) return rest === 0` → wrong, a node with one child isn't a leaf
- Balanced: calculating the height at every node again → O(n²). The −1 does it in one walk
- No answer for the empty tree → nearly every tree function starts with `if (!node)`
- "Recursion always works" → if the tree is one long line, `maxDepth` crashes after roughly 10,000 nodes. Then take a loop with your own stack, like in 144. The recursion is still what they want to see, just say this sentence

________________________________________________________________________________

## 13. Binary Search Trees

**The problem:** in a sorted array you search fast, but putting something in moves everything. In a linked list it's the other way round. A search tree can do both: **smaller on the left, bigger on the right**, at every node.

| | Search | Add | In order? |
|---|---|---|---|
| Sorted array | log n | n | Yes |
| Search tree, balanced | log n | log n | Yes |
| Search tree, only one long line | n | n | Yes |
| `Map` | 1 | 1 | No |

Add 1, 2, 3, 4, 5 one after the other, and the "tree" is a line. That's why real ones turn themselves until they're flat again (AVL, red-black tree). You don't have to write that, but know the word **balanced**. The index in a database is a relative of it: [the B-tree](DATABASES.md#how-an-index-works).

When you need "the next bigger one" or "everything between 10 and 20", a tree beats a `Map`.

| Problem | Level | What it asks |
|---|---|---|
| **[98. Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/)** | Medium | Is it a real search tree? |
| [700. Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/) | Easy | Find a value |
| [701. Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/) | Medium | Add a value |
| **[230. Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)** | Medium | The kth smallest value |
| **[235. Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/)** | Medium | The lowest node above both p and q |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 98. Validate Binary Search Tree | Each node gets a lowest and a highest allowed value from above | n | height |
| 700. Search in a Binary Search Tree | Smaller: left. Bigger: right | height | 1 |
| 701. Insert into a Binary Search Tree | Walk down like in the search. The empty place you reach is the right one | height | height |
| 230. Kth Smallest Element in a BST | Inorder is sorted. Stop at the kth one | height + k | height |
| 235. Lowest Common Ancestor of a Binary Search Tree | Both smaller: go left. Both bigger: go right. Otherwise you're there | height | 1 |

</details>

<details>
<summary>Code: 98. Validate Binary Search Tree</summary>

```js
function isValidBST(node, low = -Infinity, high = Infinity) {
  if (!node) return true;
  if (node.val <= low || node.val >= high) return false;
  return isValidBST(node.left, low, node.val) && isValidBST(node.right, node.val, high);
}
```

</details>

<details>
<summary>Code: 700. Search in a Binary Search Tree</summary>

```js
function searchBST(node, val) {
  while (node && node.val !== val) node = val < node.val ? node.left : node.right;
  return node;
}
```

</details>

<details>
<summary>Code: 701. Insert into a Binary Search Tree</summary>

```js
function insertIntoBST(node, val) {
  if (!node) return new TreeNode(val);
  if (val < node.val) node.left = insertIntoBST(node.left, val);
  else node.right = insertIntoBST(node.right, val);
  return node;
}
```

</details>

<details>
<summary>Code: 230. Kth Smallest Element in a BST</summary>

```js
function kthSmallest(root, k) {
  const stack = [];
  let node = root;
  while (true) {
    while (node) { stack.push(node); node = node.left; }
    node = stack.pop();
    if (--k === 0) return node.val;          // left, node, right: that's sorted
    node = node.right;
  }
}
```

</details>

<details>
<summary>Code: 235. Lowest Common Ancestor of a Binary Search Tree</summary>

```js
function lcaInBST(node, p, q) {
  while (true) {
    if (p.val < node.val && q.val < node.val) node = node.left;
    else if (p.val > node.val && q.val > node.val) node = node.right;
    else return node;                        // here they go different ways
  }
}
```

</details>

### Common mistakes

- 98: only comparing with the direct children → a 3 far down on the right side of a 5 isn't noticed. Pass the limits down
- 98: the same value twice isn't allowed there → `<=`, not `<`

________________________________________________________________________________

## 14. Heaps

**The problem:** the waiting room of a hospital. The most urgent one is next, and new people come in all the time. Sorting everybody again for each new one is far too much work.

A heap knows only **one** thing for sure: who's first. The rest is half sorted. That's enough, and it's cheap:

| | Costs |
|---|---|
| Look at the first one | 1 |
| Put one in | log n |
| Take the first one out | log n |
| Build it from n numbers at once | n |

It's a tree: **every parent comes before its children**. But it lies in a simple list, without any arrows:

```text
        1
      /   \
     3     2          as a list:  [1, 3, 2, 7, 4, 5]
    / \   /
   7   4 5            parent of i:    (i - 1) / 2, rounded down
                      children of i:  2i + 1 and 2i + 2
```

```js
class Heap {
  #items = [];
  constructor(comesFirst = (a, b) => a < b) { this.comesFirst = comesFirst; }
  get size() { return this.#items.length; }
  peek() { return this.#items[0]; }

  push(item) {
    const items = this.#items;
    let i = items.push(item) - 1;                      // put it at the end ...
    while (i > 0) {                                    // ... and let it rise
      const parent = (i - 1) >> 1;
      if (!this.comesFirst(items[i], items[parent])) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }
  pop() {
    const items = this.#items, top = items[0], last = items.pop();
    if (items.length === 0) return top;
    items[0] = last;                                   // the last one goes to the top ...
    for (let i = 0; ;) {                               // ... and sinks
      let first = i;
      for (const child of [2 * i + 1, 2 * i + 2]) {
        if (child < items.length && this.comesFirst(items[child], items[first])) first = child;
      }
      if (first === i) return top;
      [items[i], items[first]] = [items[first], items[i]];
      i = first;
    }
  }
}
```

`new Heap()` gives the smallest first, `new Heap((a, b) => a > b)` the biggest, and `new Heap((a, b) => a.price < b.price)` works with objects.

**For the k biggest you need the heap with the smallest on top.** Sounds wrong, and they love to ask it. Think of a team with k places: who plays against the new one? The **weakest** of the team. So that one has to be on top:

```js
function findKthLargest(nums, k) {
  const heap = new Heap();                             // the k biggest so far, the smallest of them on top
  for (const n of nums) {
    heap.push(n);
    if (heap.size > k) heap.pop();
  }
  return heap.peek();
}
```

The 10 biggest of 10 lakh numbers: sorting everything 450 ms, a heap with 10 places 164 ms. And the heap also works when the numbers never stop coming.

In real life: jobs with priorities, the timers inside Node.js, finding the shortest way on a map.

| Problem | Level | What it asks |
|---|---|---|
| Heap sort |  | Sort a list without extra memory |
| **[215. Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/)** | Medium | The kth biggest number |
| **[703. Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/)** | Easy | The same, but numbers keep coming |
| **[1046. Last Stone Weight](https://leetcode.com/problems/last-stone-weight/)** | Easy | Always smash the two heaviest stones. What's left? |
| **[347. Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)** | Medium | The k numbers that come most often |
| [378. Kth Smallest Element in a Sorted Matrix](https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/) | Medium | Rows and columns are sorted. The kth smallest? |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| Heap sort | Make it a heap with the biggest in front. Swap it to the end, let the new first one sink, again | n log n | 1 |
| 215. Kth Largest Element in an Array | A heap with k places, smallest on top. The code is above | n log k | k |
| 703. Kth Largest Element in a Stream | Keep the heap with k places | log k per number | k |
| 1046. Last Stone Weight | A heap with the biggest on top. Put the difference back | n log n | n |
| 347. Top K Frequent Elements | Count. Then a list where place 3 holds all numbers that came three times | n | n |
| 378. Kth Smallest Element in a Sorted Matrix | The first of each row into a heap. Take one out, put its right neighbour in | k log n | n |

</details>

<details>
<summary>Code: Heap sort</summary>

```js
function heapSort(nums) {
  function sink(i, size) {
    while (true) {
      let biggest = i;
      for (const child of [2 * i + 1, 2 * i + 2]) {
        if (child < size && nums[child] > nums[biggest]) biggest = child;
      }
      if (biggest === i) return;
      [nums[i], nums[biggest]] = [nums[biggest], nums[i]];
      i = biggest;
    }
  }
  for (let i = (nums.length >> 1) - 1; i >= 0; i--) sink(i, nums.length);      // build the heap: O(n)
  for (let end = nums.length - 1; end > 0; end--) {
    [nums[0], nums[end]] = [nums[end], nums[0]];                               // the biggest goes to the back
    sink(0, end);
  }
  return nums;
}
```

</details>

<details>
<summary>Code: 703. Kth Largest Element in a Stream</summary>

```js
class KthLargest {
  #heap = new Heap();
  constructor(k, nums) {
    this.k = k;
    for (const n of nums) this.add(n);
  }
  add(n) {
    this.#heap.push(n);
    if (this.#heap.size > this.k) this.#heap.pop();
    return this.#heap.peek();
  }
}
```

</details>

<details>
<summary>Code: 1046. Last Stone Weight</summary>

```js
function lastStoneWeight(stones) {
  const heap = new Heap((a, b) => a > b);              // the biggest first
  for (const stone of stones) heap.push(stone);
  while (heap.size > 1) heap.push(heap.pop() - heap.pop());
  return heap.peek();
}
```

</details>

<details>
<summary>Code: 347. Top K Frequent Elements</summary>

```js
function topKFrequent(nums, k) {
  const count = new Map();
  for (const n of nums) count.set(n, (count.get(n) ?? 0) + 1);
  const byCount = [];                                  // byCount[3] = all that come three times
  for (const [n, times] of count) (byCount[times] ??= []).push(n);
  return byCount.flat().reverse().slice(0, k);         // no heap, no sorting: O(n)
}
```

With a heap it's O(n log k). Say both.

</details>

<details>
<summary>Code: 378. Kth Smallest Element in a Sorted Matrix</summary>

```js
function kthSmallestInMatrix(matrix, k) {
  const heap = new Heap((a, b) => a.val < b.val);
  matrix.forEach((row, r) => heap.push({ val: row[0], r, c: 0 }));       // the first of every row
  while (--k > 0) {
    const { r, c } = heap.pop();
    if (c + 1 < matrix[r].length) heap.push({ val: matrix[r][c + 1], r, c: c + 1 });
  }
  return heap.peek().val;
}
```

</details>

### Common mistakes

- "The list inside is sorted" → it isn't. Only the first one is certain
- A heap with the biggest on top for the k biggest → works, but holds all n

________________________________________________________________________________

## 15. Hashing

**The problem:** "have I seen this before?" You ask it for every element, and every time you walk through the whole list.

A `Map` makes a number out of the key, and the number says which drawer it's in. So it looks into **one** drawer, not through all of them. If two keys land in the same drawer (a **collision**), both lie there, and it has to compare. That's why the honest answer is "O(1) **on average**".

In the course this section solves earlier problems again. The whole art is one question: **what's the key, and what do I remember with it?**

| Problem | Key | What I remember |
|---|---|---|
| [1 Two Sum](#11-two-pointers-and-sliding-window) | The number | Its place |
| [242 Anagram](#8-strings) | The letter | How often |
| [205 Isomorphic](#8-strings) | The letter | Its partner |
| [49 Group Anagrams](#8-strings) | The sorted letters | All words that have them |
| [3 Longest Substring](#11-two-pointers-and-sliding-window) | The letter | Where I saw it last |
| [141 Linked List Cycle](#7-linked-lists) | The node itself | Only that it was there: a `Set` |
| [560 Subarray Sum](#problems-beyond-the-course) | The sum up to here | How often |

| | Use it for |
|---|---|
| `Set` | Only "is it there?" |
| `Map` | Something belongs to the key. Any type of key, remembers the order |
| List with 26 places | Only small letters. The quickest |
| `{}` | Fixed names you know before. Not for counting unknown words |

Count with `map.set(x, (map.get(x) ?? 0) + 1)`. You'll write this line a hundred times.

### Common mistakes

- `map.get([2, 3])` → never finds it, because every `[2, 3]` is a new list. Make a text: `` `${row},${col}` ``
- `if (map.get(x))` → place 0 and count 0 look like "not there". Use `map.has(x)`
- `nums.includes(x)` in a loop and calling it O(n) → it's O(n²)

________________________________________________________________________________

# Part 5: Try Everything, or Choose Well

Sections 16 and 17. Two opposite ideas: look at every possibility, or never look back.

## 16. Backtracking

**The problem:** all subsets of `[1, 2, 3]`. With three loops? And with ten numbers, ten loops? Recursion makes as many loops as you need, one level for each choice.

```text
[]
├── [1]
│   ├── [1, 2]
│   │   └── [1, 2, 3]
│   └── [1, 3]
├── [2]
│   └── [2, 3]
└── [3]
```

It's like a maze: go in, and if it's a dead end, go back to the last crossing and try the next way. Three lines do it: **choose, go on, take it back.**

```js
function subsets(nums) {
  const result = [], path = [];
  function go(start) {
    result.push([...path]);                            // a copy! path goes on changing
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);                              // choose
      go(i + 1);                                       // go on with the rest
      path.pop();                                      // take it back
    }
  }
  go(0);
  return result;
}
```

Why take it back? All calls share the one `path`. If I leave my 1 in there, the next one finds it.

All other problems are this template with one small change:

| The task says | What changes |
|---|---|
| The order doesn't matter (subsets, sums) | The loop begins at `start` |
| The order matters (permutations) | The loop begins at 0, and I remember what's `used` |
| I may take the same one again | `go(i)` instead of `go(i + 1)` |
| There are doubles in the input | Sort first, then skip a number that's equal to the one before **at the same place** |
| Exactly k numbers, or a certain sum | Check it at the top of `go` |
| It can't work any more | Stop right there. That's called **pruning**, and it saves most of the time |

| Problem | Level | What it asks |
|---|---|---|
| **[78. Subsets](https://leetcode.com/problems/subsets/)** | Medium | All subsets |
| [90. Subsets II](https://leetcode.com/problems/subsets-ii/) | Medium | All subsets, but the list has doubles |
| [77. Combinations](https://leetcode.com/problems/combinations/) | Medium | All ways to take k of the numbers 1 to n |
| **[46. Permutations](https://leetcode.com/problems/permutations/)** | Medium | All orders of a list |
| [47. Permutations II](https://leetcode.com/problems/permutations-ii/) | Medium | All orders, but with doubles |
| **[39. Combination Sum](https://leetcode.com/problems/combination-sum/)** | Medium | All ways to reach a sum. Each number as often as you like |
| [40. Combination Sum II](https://leetcode.com/problems/combination-sum-ii/) | Medium | All ways to reach a sum. Each number once, with doubles |
| [216. Combination Sum III](https://leetcode.com/problems/combination-sum-iii/) | Medium | k different digits from 1 to 9 with a certain sum |
| **[17. Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/)** | Medium | Which words can these phone keys make? |
| [131. Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/) | Medium | Cut a word so that each piece reads the same from both sides |
| **[79. Word Search](https://leetcode.com/problems/word-search/)** | Medium | Is the word in the grid, letter next to letter? |
| [51. N-Queens](https://leetcode.com/problems/n-queens/) | Hard | Put n queens on a board, none may hit another |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 78. Subsets | The code is above. Every stop is an answer | n · 2ⁿ | n |
| 90. Subsets II | Sort, then the skip rule from the table | n · 2ⁿ | n |
| 77. Combinations | Save only when there are k. Stop if too few numbers are left | k · how many there are | k |
| 46. Permutations | Each time through the whole list, skip the used ones | n · n! | n |
| 47. Permutations II | Sort. Two equal ones: the second only after the first is used | n · n! | n |
| 39. Combination Sum | `go(i)`, so the same one again. Carry what's left | exponential | target / smallest |
| 40. Combination Sum II | `go(i + 1)` plus the skip rule | n · 2ⁿ | n |
| 216. Combination Sum III | Like 77, and stop when the digit is bigger than the rest | 2⁹ at most | k |
| 17. Letter Combinations of a Phone Number | One level for each digit, one loop over its letters | n · 4ⁿ | n |
| 131. Palindrome Partitioning | Try each end for the first piece. Only go on if it's a palindrome | n · 2ⁿ | n |
| 79. Word Search | Start at every cell. Mark the cell on the way in, unmark it on the way out | cells · 3^length | length |
| 51. N-Queens | One per row. Remember columns and both diagonals: `row - col` and `row + col` stay the same there | n! | n |

</details>

<details>
<summary>Code: 90. Subsets II</summary>

```js
function subsetsWithDup(nums) {
  nums.sort((a, b) => a - b);
  const result = [], path = [];
  function go(start) {
    result.push([...path]);
    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue;      // the same choice at the same place
      path.push(nums[i]);
      go(i + 1);
      path.pop();
    }
  }
  go(0);
  return result;
}
```

</details>

<details>
<summary>Code: 77. Combinations</summary>

```js
function combine(n, k) {
  const result = [], path = [];
  function go(start) {
    if (path.length === k) { result.push([...path]); return; }
    for (let i = start; i <= n - (k - path.length) + 1; i++) {     // enough numbers must be left
      path.push(i);
      go(i + 1);
      path.pop();
    }
  }
  go(1);
  return result;
}
```

</details>

<details>
<summary>Code: 46. Permutations</summary>

```js
function permute(nums) {
  const result = [], path = [], used = new Set();
  function go() {
    if (path.length === nums.length) { result.push([...path]); return; }
    for (const n of nums) {
      if (used.has(n)) continue;
      used.add(n);
      path.push(n);
      go();
      path.pop();
      used.delete(n);
    }
  }
  go();
  return result;
}
```

</details>

<details>
<summary>Code: 47. Permutations II</summary>

```js
function permuteUnique(nums) {
  nums.sort((a, b) => a - b);
  const result = [], path = [], used = [];
  function go() {
    if (path.length === nums.length) { result.push([...path]); return; }
    for (let i = 0; i < nums.length; i++) {
      if (used[i] || (nums[i] === nums[i - 1] && !used[i - 1])) continue;     // twins only in order
      used[i] = true;
      path.push(nums[i]);
      go();
      path.pop();
      used[i] = false;
    }
  }
  go();
  return result;
}
```

</details>

<details>
<summary>Code: 39. Combination Sum</summary>

```js
function combinationSum(candidates, target) {
  const result = [], path = [];
  function go(start, rest) {
    if (rest === 0) { result.push([...path]); return; }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > rest) continue;
      path.push(candidates[i]);
      go(i, rest - candidates[i]);                     // i, not i + 1: I may take it again
      path.pop();
    }
  }
  go(0, target);
  return result;
}
```

</details>

<details>
<summary>Code: 40. Combination Sum II</summary>

```js
function combinationSum2(candidates, target) {
  candidates.sort((a, b) => a - b);
  const result = [], path = [];
  function go(start, rest) {
    if (rest === 0) { result.push([...path]); return; }
    for (let i = start; i < candidates.length && candidates[i] <= rest; i++) {
      if (i > start && candidates[i] === candidates[i - 1]) continue;
      path.push(candidates[i]);
      go(i + 1, rest - candidates[i]);
      path.pop();
    }
  }
  go(0, target);
  return result;
}
```

</details>

<details>
<summary>Code: 216. Combination Sum III</summary>

```js
function combinationSum3(k, n) {
  const result = [], path = [];
  function go(start, rest) {
    if (path.length === k) { if (rest === 0) result.push([...path]); return; }
    for (let digit = start; digit <= 9 && digit <= rest; digit++) {
      path.push(digit);
      go(digit + 1, rest - digit);
      path.pop();
    }
  }
  go(1, n);
  return result;
}
```

</details>

<details>
<summary>Code: 17. Letter Combinations of a Phone Number</summary>

```js
function letterCombinations(digits) {
  const keys = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' };
  if (!digits) return [];
  const result = [];
  function go(word) {
    if (word.length === digits.length) { result.push(word); return; }
    for (const letter of keys[digits[word.length]]) go(word + letter);   // a new text: nothing to take back
  }
  go('');
  return result;
}
```

</details>

<details>
<summary>Code: 131. Palindrome Partitioning</summary>

```js
function partition(s) {
  const result = [], path = [];
  const isPalindrome = text => text === [...text].reverse().join('');
  function go(start) {
    if (start === s.length) { result.push([...path]); return; }
    for (let end = start + 1; end <= s.length; end++) {
      const piece = s.slice(start, end);
      if (!isPalindrome(piece)) continue;
      path.push(piece);
      go(end);
      path.pop();
    }
  }
  go(0);
  return result;
}
```

</details>

<details>
<summary>Code: 79. Word Search</summary>

```js
function exist(board, word) {
  function go(r, c, i) {
    if (i === word.length) return true;
    if (board[r]?.[c] !== word[i]) return false;
    board[r][c] = '#';                                 // don't use it twice
    const found = go(r + 1, c, i + 1) || go(r - 1, c, i + 1) || go(r, c + 1, i + 1) || go(r, c - 1, i + 1);
    board[r][c] = word[i];                             // take it back
    return found;
  }
  return board.some((row, r) => row.some((_, c) => go(r, c, 0)));
}
```

</details>

<details>
<summary>Code: 51. N-Queens</summary>

```js
function solveNQueens(n) {
  const result = [], queens = [];                      // queens[row] = column
  const columns = new Set(), down = new Set(), up = new Set();
  function go(row) {
    if (row === n) {
      result.push(queens.map(col => '.'.repeat(col) + 'Q' + '.'.repeat(n - col - 1)));
      return;
    }
    for (let col = 0; col < n; col++) {
      if (columns.has(col) || down.has(row - col) || up.has(row + col)) continue;
      queens.push(col); columns.add(col); down.add(row - col); up.add(row + col);
      go(row + 1);
      queens.pop(); columns.delete(col); down.delete(row - col); up.delete(row + col);
    }
  }
  go(0);
  return result;
}
```

</details>

### Common mistakes

- `result.push(path)` without a copy → at the end the result is full of the same empty list. `[...path]`
- Filtering doubles at the end → right, but all the work was done already. Skip them early
- n = 50 and backtracking → it never ends. Look at n first, it's probably [dynamic programming](#18-dynamic-programming)

________________________________________________________________________________

## 17. Greedy

**The problem:** give 41 rupees back with as few coins as possible. You take the biggest that fits, again and again. Nobody tries all ways.

**Greedy** means: take what looks best now, never take it back. It's short, fast, and **often wrong**:

| Coins | Amount | Greedy | Best |
|---|---|---|---|
| 1, 5, 10, 20 | 41 | 20 + 20 + 1 | The same, good |
| 1, 3, 4 | 6 | 4 + 1 + 1: three coins | 3 + 3: **two** coins |

**How to decide:** take two minutes and try to break your own idea with a small example. If it breaks, it's [dynamic programming](#18-dynamic-programming). If it holds, say why: "If somebody chose differently, I could swap it for my choice, and it wouldn't get worse."

Most of them are **sort, then one walk**. The question is only: sort by what?

| Task | Sort by | Why |
|---|---|---|
| Merge intervals | Start | Then only neighbours can touch |
| Keep as many meetings as possible | **End** | Who ends first leaves the most room for the others |
| Two cities | The **difference** of the two prices | That's what a wrong choice costs |
| Children and cookies | Size, both lists | The smallest cookie that's enough |

```js
function mergeIntervals(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const result = [];
  for (const [start, end] of intervals) {
    const last = result.at(-1);
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else result.push([start, end]);
  }
  return result;
}
```

| Problem | Level | What it asks |
|---|---|---|
| [1029. Two City Scheduling](https://leetcode.com/problems/two-city-scheduling/) | Medium | Send half of the people to A, half to B, as cheap as possible |
| [455. Assign Cookies](https://leetcode.com/problems/assign-cookies/) | Easy | Each child wants a cookie of at least its size. How many get one? |
| [860. Lemonade Change](https://leetcode.com/problems/lemonade-change/) | Easy | Lemonade costs 5. Can you always give change? |
| **[122. Best Time to Buy and Sell Stock II](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/)** | Medium | Buy and sell as often as you like |
| **[57. Insert Interval](https://leetcode.com/problems/insert-interval/)** | Medium | Sorted intervals without overlap. Add a new one |
| **[56. Merge Intervals](https://leetcode.com/problems/merge-intervals/)** | Medium | Merge all intervals that overlap |
| [763. Partition Labels](https://leetcode.com/problems/partition-labels/) | Medium | Cut a text into many parts, each letter only in one part |
| **[435. Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/)** | Medium | Remove as few intervals as possible, so that none overlap |
| [621. Task Scheduler](https://leetcode.com/problems/task-scheduler/) | Medium | The same task needs a pause of n. How long does everything take? |
| **[134. Gas Station](https://leetcode.com/problems/gas-station/)** | Medium | A round trip with petrol stations. Where do you start? |
| [1094. Car Pooling](https://leetcode.com/problems/car-pooling/) | Medium | Do all passengers fit into the car at every moment? |
| [135. Candy](https://leetcode.com/problems/candy/) | Hard | Every child gets a candy, and more than a neighbour with a lower rating |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 1029. Two City Scheduling | Sort by "price A minus price B". The first half goes to A | n log n | 1 |
| 455. Assign Cookies | Sort both. Each cookie goes to the smallest child that still waits | n log n | 1 |
| 860. Lemonade Change | Count fives and tens. For a 20, give a ten first: fives are more useful | n | 1 |
| 122. Best Time to Buy and Sell Stock II | Take every step that goes up | n | 1 |
| 57. Insert Interval | Three groups: before, touching, after. The touching ones melt together | n | n |
| 56. Merge Intervals | Sort by start. Does it begin before the last one ends? The code is above | n log n | n |
| 763. Partition Labels | Last place of each letter. A part ends when nobody in it reaches further | n | letters |
| 435. Non-overlapping Intervals | Sort by **end**, keep everything that begins after the last kept one | n log n | 1 |
| 621. Task Scheduler | Only the most frequent task counts. Make gaps, fill them | n | letters |
| 134. Gas Station | Tank below 0? None of the stations so far works as a start. Try the next one | n | 1 |
| 1094. Car Pooling | Note only the changes: +3 here, −3 there. Then add up | n + stops | stops |
| 135. Candy | Two walks: first compare with the left one, then with the right one | n | n |

</details>

<details>
<summary>Code: 1029. Two City Scheduling</summary>

```js
function twoCitySchedCost(costs) {
  costs.sort((a, b) => (a[0] - a[1]) - (b[0] - b[1]));          // who saves most by going to A?
  const half = costs.length / 2;
  return costs.reduce((sum, [a, b], i) => sum + (i < half ? a : b), 0);
}
```

</details>

<details>
<summary>Code: 455. Assign Cookies</summary>

```js
function findContentChildren(children, cookies) {
  children.sort((a, b) => a - b);
  cookies.sort((a, b) => a - b);
  let child = 0;
  for (const size of cookies) if (size >= children[child]) child++;
  return child;
}
```

</details>

<details>
<summary>Code: 860. Lemonade Change</summary>

```js
function lemonadeChange(bills) {
  let five = 0, ten = 0;
  for (const bill of bills) {
    if (bill === 5) five++;
    else if (bill === 10) { ten++; five--; }
    else if (ten > 0) { ten--; five--; }                        // the ten first, fives are more useful
    else five -= 3;
    if (five < 0) return false;
  }
  return true;
}
```

</details>

<details>
<summary>Code: 122. Best Time to Buy and Sell Stock II</summary>

```js
function maxProfitMany(prices) {
  let profit = 0;
  for (let i = 1; i < prices.length; i++) profit += Math.max(0, prices[i] - prices[i - 1]);
  return profit;
}
```

</details>

<details>
<summary>Code: 57. Insert Interval</summary>

```js
function insertInterval(intervals, [start, end]) {
  const before = [], after = [];
  for (const [s, e] of intervals) {
    if (e < start) before.push([s, e]);
    else if (s > end) after.push([s, e]);
    else { start = Math.min(start, s); end = Math.max(end, e); }       // they touch: one big one
  }
  return [...before, [start, end], ...after];
}
```

</details>

<details>
<summary>Code: 763. Partition Labels</summary>

```js
function partitionLabels(s) {
  const last = {}, sizes = [];
  [...s].forEach((c, i) => { last[c] = i; });
  let start = 0, end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last[s[i]]);                            // this part must reach at least there
    if (i < end) continue;
    sizes.push(end - start + 1);
    start = i + 1;
  }
  return sizes;
}
```

</details>

<details>
<summary>Code: 435. Non-overlapping Intervals</summary>

```js
function eraseOverlapIntervals(intervals) {
  intervals.sort((a, b) => a[1] - b[1]);                        // who ends first leaves the most room
  let end = -Infinity, removed = 0;
  for (const [s, e] of intervals) {
    if (s >= end) end = e;
    else removed++;
  }
  return removed;
}
```

</details>

<details>
<summary>Code: 621. Task Scheduler</summary>

```js
function leastInterval(tasks, n) {
  const count = {};
  for (const task of tasks) count[task] = (count[task] ?? 0) + 1;
  const counts = Object.values(count), most = Math.max(...counts);
  const alsoMost = counts.filter(c => c === most).length;
  return Math.max(tasks.length, (most - 1) * (n + 1) + alsoMost);
}
```

Three times A with a pause of 2: `A _ _ A _ _ A`. That's (3 − 1) blocks of 3, plus 1. If B also comes three times, plus 2. And it's never less than the number of tasks.

</details>

<details>
<summary>Code: 134. Gas Station</summary>

```js
function canCompleteCircuit(gas, cost) {
  let total = 0, tank = 0, start = 0;
  for (let i = 0; i < gas.length; i++) {
    total += gas[i] - cost[i];
    tank += gas[i] - cost[i];
    if (tank < 0) { start = i + 1; tank = 0; }                  // no start up to here can work
  }
  return total >= 0 ? start : -1;
}
```

Why none of them? I came to each of them with 0 or more in the tank. Starting there with exactly 0 can only be worse.

</details>

<details>
<summary>Code: 1094. Car Pooling</summary>

```js
function carPooling(trips, capacity) {
  const change = new Array(1001).fill(0);                       // at each stop: how many more or fewer
  for (const [people, from, to] of trips) { change[from] += people; change[to] -= people; }
  let inside = 0;
  return change.every(c => (inside += c) <= capacity);
}
```

</details>

<details>
<summary>Code: 135. Candy</summary>

```js
function candy(ratings) {
  const candies = ratings.map(() => 1);
  for (let i = 1; i < ratings.length; i++) {                    // look to the left
    if (ratings[i] > ratings[i - 1]) candies[i] = candies[i - 1] + 1;
  }
  for (let i = ratings.length - 2; i >= 0; i--) {               // look to the right
    if (ratings[i] > ratings[i + 1]) candies[i] = Math.max(candies[i], candies[i + 1] + 1);
  }
  return candies.reduce((a, b) => a + b);
}
```

There's also a way with one walk and no extra list: count how long it goes up and how long it goes down. It's much harder to explain.

</details>

### Common mistakes

- 435: sort by start and keep the first one → one very long meeting throws out ten short ones
- `intervals.sort()` without a function → sorts as text, so `[10, 11]` comes before `[9, 10]`
- Greedy because it's short, without trying to break it

________________________________________________________________________________

# Part 6: Dynamic Programming and Graphs

Sections 18 and 19. The two that people are afraid of. Both have a recipe.

## 18. Dynamic Programming

**The problem:** `fib(5)` needs `fib(4)` and `fib(3)`. But `fib(4)` needs `fib(3)` too, so it's calculated twice. For `fib(30)` that makes **27 lakh** calls, and `fib(40)` takes 1.6 seconds.

Dynamic programming means: **solve each small problem once, and write the answer down.** One function, four steps:

```js
// 1. Recursion. Right, but slow
const fibSlow = n => (n < 2 ? n : fibSlow(n - 1) + fibSlow(n - 2));

// 2. The same, with a notebook (memoization, "top-down")
function fibMemo(n, known = new Map()) {                        // top-down: ask, and remember the answer
  if (n < 2) return n;
  if (!known.has(n)) known.set(n, fibMemo(n - 1, known) + fibMemo(n - 2, known));
  return known.get(n);
}

// 3. Fill a table from the small side ("bottom-up")
function fibTable(n) {                                          // bottom-up: fill a table from the start
  const fib = [0, 1];
  for (let i = 2; i <= n; i++) fib[i] = fib[i - 1] + fib[i - 2];
  return fib[n];
}

// 4. Keep only what you still need
function fib(n) {                                               // only the last two are needed
  let before = 0, now = 1;
  for (let i = 0; i < n; i++) [before, now] = [now, before + now];
  return before;
}
```

In an interview you may stop at step 2 or 3. Step 4 is the extra point.

| | Top-down, with a `Map` | Bottom-up, with a table |
|---|---|---|
| You write | Recursion, plus two lines | A loop |
| It calculates | Only what's needed | Everything |
| Watch out for | The depth of the calls | The right order |
| Take it | To **find** the solution | To make it short and fast |

**How to find it.** Five questions, answer them aloud:

1. What do I **decide** at each step? (Rob this house, or skip it)
2. What does one entry mean? Say **one sentence**: "`fewest[7]` is the fewest coins for 7." No sentence, no solution
3. How do I get it from smaller ones?
4. What's the smallest case?
5. Where's the answer at the end?

House Robber with `[2, 7, 9, 3, 1]`, you may never rob two neighbours:

| House | Best if I skip it | Best if I rob it |
|---|---|---|
| 2 | 0 | 2 |
| 7 | 2 | 0 + 7 = 7 |
| 9 | 7 | 2 + 9 = 11 |
| 3 | 11 | 7 + 3 = 10 |
| 1 | 11 | 11 + 1 = **12** |

**The families.** Nearly all problems are one of these six:

| Family | The sentence | Problems |
|---|---|---|
| Look back one or two steps | "The best up to house i" | 70, 746, 198, 213, 91 |
| Look back at everything | "The best that ends at i" | 300, 139 |
| Go on, or start again? | "The best sum that ends right here" | 53, 152 |
| Fill a bag | "The fewest coins for the sum s" | 322, 518, 416 |
| A grid, or two texts | "The best for i letters of a and j letters of b" | 62, 1143, 72 |
| From the middle, or between two places | "The best between left and right" | 647, 5, 1547 |

The bag, as code. It's the one that's asked most:

```js
function coinChange(coins, amount) {
  const fewest = new Array(amount + 1).fill(Infinity);          // fewest[7]: coins for 7
  fewest[0] = 0;
  for (let sum = 1; sum <= amount; sum++) {
    for (const coin of coins) {
      if (coin <= sum) fewest[sum] = Math.min(fewest[sum], fewest[sum - coin] + 1);
    }
  }
  return fewest[amount] === Infinity ? -1 : fewest[amount];
}
```

And what people mix up there:

| Question | Answer |
|---|---|
| Each number only **once**? | Go through the sums from the **back** (416) |
| As often as I like? | From the front (322, 518) |
| Are 1 + 2 and 2 + 1 the same? | Then the coins are the **outer** loop (518) |

| Problem | Level | What it asks |
|---|---|---|
| **[509. Fibonacci Number](https://leetcode.com/problems/fibonacci-number/)** | Easy | The nth Fibonacci number |
| **[70. Climbing Stairs](https://leetcode.com/problems/climbing-stairs/)** | Easy | One or two steps at a time. How many ways up? |
| [746. Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/) | Easy | Each step costs something. The cheapest way up? |
| **[198. House Robber](https://leetcode.com/problems/house-robber/)** | Medium | The most money, but never two neighbours |
| [213. House Robber II](https://leetcode.com/problems/house-robber-ii/) | Medium | The same, but the houses stand in a circle |
| **[322. Coin Change](https://leetcode.com/problems/coin-change/)** | Medium | The fewest coins for an amount |
| [647. Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/) | Medium | How many pieces read the same from both sides? |
| **[5. Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/)** | Medium | The longest piece that reads the same from both sides |
| [91. Decode Ways](https://leetcode.com/problems/decode-ways/) | Medium | 1 is A, 26 is Z. How many ways to read "226"? |
| **[53. Maximum Subarray](https://leetcode.com/problems/maximum-subarray/)** | Medium | The piece of the list with the biggest sum |
| [152. Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) | Medium | The same with a product |
| **[139. Word Break](https://leetcode.com/problems/word-break/)** | Medium | Can the text be built from these words? |
| **[300. Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/)** | Medium | The longest run that only goes up (with gaps) |
| [416. Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) | Medium | Can the list be split into two halves with the same sum? |
| [518. Coin Change II](https://leetcode.com/problems/coin-change-ii/) | Medium | In how many ways can I pay an amount? |
| **[62. Unique Paths](https://leetcode.com/problems/unique-paths/)** | Medium | Only right and down through a grid. How many ways? |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 509. Fibonacci Number | See above | n | 1 |
| 70. Climbing Stairs | I come from one step below, or from two: add both. It's Fibonacci | n | 1 |
| 746. Min Cost Climbing Stairs | Cheaper of both: from one below, or from two below | n | 1 |
| 198. House Robber | Two numbers: best if I skipped the last house, best if I robbed it | n | 1 |
| 213. House Robber II | Solve it twice: without the first house, and without the last one | n | n |
| 322. Coin Change | Which coin was the last one? Try each. The code is above | amount · coins | amount |
| 647. Palindromic Substrings | No table needed. Every letter, and every gap, is a middle: grow from there | n² | 1 |
| 5. Longest Palindromic Substring | The same, and keep the longest | n² | 1 |
| 91. Decode Ways | The last one alone (not 0), or the last two together (10 to 26) | n | 1 |
| 53. Maximum Subarray | Is the sum before me helpful, or do I start again? (Kadane) | n | 1 |
| 152. Maximum Product Subarray | Remember the biggest **and** the smallest. A minus swaps them | n | 1 |
| 139. Word Break | `can[5]`: the first 5 letters work. Does a word end here, and did it work before it? | n · all words | n |
| 300. Longest Increasing Subsequence | Simple: for each number, look at all before it. Fast: smallest end for each length | n², or n log n | n |
| 416. Partition Equal Subset Sum | Can some numbers reach half of the sum? Each only once, so from the back | n · sum | sum |
| 518. Coin Change II | Coins outside, sums inside | amount · coins | amount |
| 62. Unique Paths | From above plus from the left. One row is enough | rows · columns | columns |

</details>

<details>
<summary>Code: 70. Climbing Stairs</summary>

```js
function climbStairs(n) {
  let before = 1, now = 1;
  for (let step = 2; step <= n; step++) [before, now] = [now, before + now];
  return now;
}
```

</details>

<details>
<summary>Code: 746. Min Cost Climbing Stairs</summary>

```js
function minCostClimbingStairs(cost) {
  let before = 0, now = 0;                                      // you may start on step 0 or 1 for free
  for (let i = 2; i <= cost.length; i++) {
    [before, now] = [now, Math.min(now + cost[i - 1], before + cost[i - 2])];
  }
  return now;
}
```

</details>

<details>
<summary>Code: 198. House Robber</summary>

```js
function rob(houses) {
  let skipped = 0, robbed = 0;                                  // the best if I skip or rob the last house
  for (const money of houses) {
    [skipped, robbed] = [Math.max(skipped, robbed), skipped + money];
  }
  return Math.max(skipped, robbed);
}
```

</details>

<details>
<summary>Code: 213. House Robber II</summary>

```js
function robCircle(houses) {
  if (houses.length === 1) return houses[0];
  return Math.max(rob(houses.slice(1)), rob(houses.slice(0, -1)));      // never the first and the last
}
```

</details>

<details>
<summary>Code: 647. Palindromic Substrings</summary>

```js
function countSubstrings(s) {
  let count = 0;
  function grow(left, right) {
    while (left >= 0 && s[left] === s[right] && right < s.length) { count++; left--; right++; }
  }
  for (let i = 0; i < s.length; i++) {
    grow(i, i);                                                 // the middle is a letter: aba
    grow(i, i + 1);                                             // or between two letters: abba
  }
  return count;
}
```

</details>

<details>
<summary>Code: 5. Longest Palindromic Substring</summary>

```js
function longestPalindrome(s) {
  let best = '';
  function grow(left, right) {
    while (left >= 0 && s[left] === s[right] && right < s.length) { left--; right++; }
    if (right - left - 1 > best.length) best = s.slice(left + 1, right);
  }
  for (let i = 0; i < s.length; i++) {
    grow(i, i);
    grow(i, i + 1);
  }
  return best;
}
```

</details>

<details>
<summary>Code: 91. Decode Ways</summary>

```js
function numDecodings(s) {
  let before = 1, now = s[0] === '0' ? 0 : 1;
  for (let i = 1; i < s.length; i++) {
    const two = Number(s.slice(i - 1, i + 1));
    const ways = (s[i] !== '0' ? now : 0) + (two >= 10 && two <= 26 ? before : 0);
    [before, now] = [now, ways];
  }
  return now;
}
```

</details>

<details>
<summary>Code: 53. Maximum Subarray</summary>

```js
function maxSubArray(nums) {
  let here = 0, best = -Infinity;                               // `here`: the best that ends right here
  for (const n of nums) {
    here = Math.max(n, here + n);                               // go on, or start again?
    best = Math.max(best, here);
  }
  return best;
}
```

</details>

<details>
<summary>Code: 152. Maximum Product Subarray</summary>

```js
function maxProduct(nums) {
  let high = 1, low = 1, best = -Infinity;
  for (const n of nums) {                                       // a minus turns the lowest into the highest
    [high, low] = [Math.max(n, high * n, low * n), Math.min(n, high * n, low * n)];
    best = Math.max(best, high);
  }
  return best;
}
```

</details>

<details>
<summary>Code: 139. Word Break</summary>

```js
function wordBreak(s, words) {
  const can = [true];                                           // can[5]: the first 5 letters work
  for (let end = 1; end <= s.length; end++) {
    can[end] = words.some(word => can[end - word.length] && s.endsWith(word, end));
  }
  return can[s.length];
}
```

</details>

<details>
<summary>Code: 300. Longest Increasing Subsequence</summary>

```js
function lisSimple(nums) {
  const best = nums.map(() => 1);                               // the longest run that ends at i
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < i; j++) if (nums[j] < nums[i]) best[i] = Math.max(best[i], best[j] + 1);
  }
  return Math.max(...best);
}

function lengthOfLIS(nums) {
  const ends = [];                                              // ends[2]: smallest end of a run of 3
  for (const n of nums) {
    ends[firstTrue(0, ends.length, i => ends[i] >= n)] = n;
  }
  return ends.length;
}
```

The second one uses `firstTrue` from [section 10](#10-binary-search). Careful: `ends` isn't the run itself, only its length is right.

</details>

<details>
<summary>Code: 416. Partition Equal Subset Sum</summary>

```js
function canPartition(nums) {
  const sum = nums.reduce((a, b) => a + b);
  if (sum % 2) return false;
  const can = [true];                                           // can[7]: some numbers add up to 7
  for (const n of nums) {
    for (let s = sum / 2; s >= n; s--) can[s] ||= can[s - n];   // from the back: each number only once
  }
  return Boolean(can[sum / 2]);
}
```

</details>

<details>
<summary>Code: 518. Coin Change II</summary>

```js
function change(amount, coins) {
  const ways = new Array(amount + 1).fill(0);
  ways[0] = 1;
  for (const coin of coins) {                                   // coins outside: 1+2 and 2+1 count once
    for (let sum = coin; sum <= amount; sum++) ways[sum] += ways[sum - coin];
  }
  return ways[amount];
}
```

</details>

<details>
<summary>Code: 62. Unique Paths</summary>

```js
function uniquePaths(rows, columns) {
  const ways = new Array(columns).fill(1);
  for (let r = 1; r < rows; r++) {
    for (let c = 1; c < columns; c++) ways[c] += ways[c - 1];   // from above plus from the left
  }
  return ways.at(-1);
}
```

</details>

### Common mistakes

- `fill(0)` when you look for the **smallest** → 0 always wins. Start with `Infinity`
- 53: `best = 0` at the start → a list with only negative numbers gives 0. Start with `-Infinity`
- Starting with the table → first write the slow recursion. The table is the same thing, turned around

________________________________________________________________________________

## 19. Graphs

**The problem:** friends of friends, flights, courses that need other courses. Dots and lines. A tree is a graph too, just without circles.

**How to store it.** Nearly always as a list of neighbours:

```js
function buildGraph(n, edges, directed = false) {
  const graph = Array.from({ length: n }, () => []);            // graph[2]: the neighbours of 2
  for (const [a, b] of edges) {
    graph[a].push(b);
    if (!directed) graph[b].push(a);
  }
  return graph;
}
```

| | Memory | Good for |
|---|---|---|
| **List of neighbours** (*adjacency list*) | n + e | Nearly everything |
| Table n × n (*adjacency matrix*) | n² | Few nodes, many lines. "Is a next to b?" at once |
| Only the lines (*edge list*) | e | Kruskal, Bellman-Ford |

(n: how many dots, called *nodes* or *vertices*. e: how many lines, called *edges*.) A **grid** is a graph as well, you don't have to build it. The neighbours are up, down, left and right.

### Walking through: BFS and DFS

```js
function bfs(graph, start) {
  const seen = new Set([start]), queue = [start];
  for (const node of queue) {                                   // the list grows while we walk through it
    for (const next of graph[node]) {
      if (seen.has(next)) continue;
      seen.add(next);                                           // mark it when it goes in, not later
      queue.push(next);
    }
  }
  return queue;                                                 // near ones first
}

function dfs(graph, node, seen = new Set()) {
  seen.add(node);
  for (const next of graph[node]) if (!seen.has(next)) dfs(graph, next, seen);
  return [...seen];
}
```

The same without recursion, for deep graphs. A chain of 5,000 nodes can already be too much for the short one:

```js
function dfsLoop(graph, start) {
  const seen = new Set(), stack = [start];
  while (stack.length) {
    const node = stack.pop();
    if (seen.has(node)) continue;
    seen.add(node);
    for (const next of graph[node]) if (!seen.has(next)) stack.push(next);
  }
  return [...seen];
}
```

| | BFS, like a wave | DFS, like a maze |
|---|---|---|
| Uses | A queue | Recursion, or a stack |
| Finds | **The fewest steps** (*shortest path*) | Some path, all paths, circles |
| Think of | "Nearest", "fewest", "each minute" | "Is there a way?", "how many groups?" |

**`seen` is the whole difference to a tree.** Without it you run in circles forever. And mark a node when it goes **into** the queue. If you wait until it comes out, it's in there many times.

How many steps is it to everybody? BFS, plus one line:

```js
function distances(graph, start) {
  const distance = new Array(graph.length).fill(Infinity), queue = [start];
  distance[start] = 0;
  for (const node of queue) {
    for (const next of graph[node]) {
      if (distance[next] < Infinity) continue;
      distance[next] = distance[node] + 1;
      queue.push(next);
    }
  }
  return distance;
}
```

### What comes first? Topological sort

Course B needs course A. In which order can I do them all? Start with everything that waits for nobody. When it's done, others get free:

```js
function findOrder(n, prerequisites) {
  const graph = Array.from({ length: n }, () => []), waitsFor = new Array(n).fill(0);
  for (const [course, before] of prerequisites) {
    graph[before].push(course);
    waitsFor[course]++;
  }
  const order = [];
  for (let i = 0; i < n; i++) if (waitsFor[i] === 0) order.push(i);       // can start now
  for (const course of order) {
    for (const next of graph[course]) if (--waitsFor[next] === 0) order.push(next);
  }
  return order.length === n ? order : [];                       // some never got free: a circle
}
```

That's **Kahn's algorithm**, and `waitsFor` is called the *in-degree*. If some never get free, they wait for each other: there's a **circle** (*cycle*). `npm install` and build tools have exactly this problem.

### The cheapest way: shortest path

| | When | Time | Costs below 0? |
|---|---|---|---|
| **BFS** | Every step costs the same | n + e | There are no costs |
| **Dijkstra** | Different costs | e log n | **No**, then it's wrong |
| **Bellman-Ford** | Costs below 0, or "with at most k flights" | n · e | Yes, and it notices endless circles |
| **Floyd-Warshall** | From everywhere to everywhere, up to about 400 nodes | n³ | Yes |

Dijkstra is BFS with a [heap](#14-heaps) instead of a queue: the nearest one is always next.

```js
function dijkstra(graph, start) {                               // graph[a] = [[b, cost], ...]
  const distance = new Array(graph.length).fill(Infinity);
  const heap = new Heap((a, b) => a[1] < b[1]);
  distance[start] = 0;
  heap.push([start, 0]);
  while (heap.size) {
    const [node, d] = heap.pop();                               // the nearest one is final
    if (d > distance[node]) continue;                           // an old note, there was a shorter way
    for (const [next, cost] of graph[node]) {
      if (d + cost >= distance[next]) continue;
      distance[next] = d + cost;
      heap.push([next, d + cost]);
    }
  }
  return distance;
}
```

### Who belongs together? Union-Find

Everybody has a boss, and the boss has a boss. Two people are in the same group if the boss at the very top is the same.

```js
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);       // everybody is their own boss
    this.size = new Array(n).fill(1);
    this.groups = n;
  }
  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];             // shorten the way for next time
      x = this.parent[x];
    }
    return x;
  }
  union(a, b) {
    a = this.find(a);
    b = this.find(b);
    if (a === b) return false;                                  // they were connected already
    if (this.size[a] < this.size[b]) [a, b] = [b, a];
    this.parent[b] = a;                                         // the small group joins the big one
    this.size[a] += this.size[b];
    this.groups--;
    return true;
  }
}
```

Both tricks together (shorten the way, small joins big) make it nearly O(1).

**The cheapest cables that connect everything** (*minimum spanning tree*). For n houses you need exactly n − 1 cables:

| | Idea | Good when |
|---|---|---|
| **Kruskal** | Sort all cables, take the cheapest that doesn't close a circle (Union-Find) | You have a list of lines |
| **Prim** | Start at one house, always add the cheapest cable to a new one (heap) | You have neighbours, or many lines |

| Problem | Level | What it asks |
|---|---|---|
| **[1971. Find if Path Exists in Graph](https://leetcode.com/problems/find-if-path-exists-in-graph/)** | Easy | Is there a path from a to b? |
| **[797. All Paths From Source to Target](https://leetcode.com/problems/all-paths-from-source-to-target/)** | Medium | All paths from the first to the last node. No circles |
| [332. Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/) | Hard | Use every flight ticket once, start at JFK, smallest names first |
| Circle without directions |  | Is there a circle in a graph with lines both ways? |
| **[207. Course Schedule](https://leetcode.com/problems/course-schedule/)** | Medium | Can I finish all courses? |
| **[210. Course Schedule II](https://leetcode.com/problems/course-schedule-ii/)** | Medium | In which order? |
| Topological sort with DFS |  | The same order, the other way |
| **[743. Network Delay Time](https://leetcode.com/problems/network-delay-time/)** | Medium | A signal starts at k. When has everybody got it? |
| Bellman-Ford |  | Cheapest ways, costs may be below 0 |
| Floyd-Warshall |  | Cheapest ways between all pairs |
| Kruskal |  | The cheapest cables that connect everything |
| Prim |  | The same |
| [1319. Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) | Medium | Computers in groups. How many cables must I move to connect all? |
| **[787. Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/)** | Medium | The cheapest flight with at most k stops |
| [1976. Number of Ways to Arrive at Destination](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/) | Medium | How many ways are the fastest? |
| [1584. Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) | Medium | Connect all points on a map as cheap as possible |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 1971. Find if Path Exists in Graph | BFS, or Union-Find: same group? Up to 2 lakh nodes, so no recursion | n + e | n + e |
| 797. All Paths From Source to Target | Backtracking. Without `seen`, because other ways may pass here too | n · 2ⁿ | n |
| 332. Reconstruct Itinerary | DFS that uses up tickets. An airport goes into the result when it's stuck. Turn it around | e log e | e |
| Circle without directions | DFS. A seen neighbour means a circle, unless I just came from there | n + e | n |
| 207. Course Schedule | No circle? The code is above | n + e | n + e |
| 210. Course Schedule II | The code is above | n + e | n + e |
| Topological sort with DFS | Three states: new, open, done. Meeting an open one is a circle. Put each in when it's done, turn it around | n + e | n |
| 743. Network Delay Time | Dijkstra, then the biggest distance | e log n | n + e |
| Bellman-Ford | Go through all lines, n − 1 times. Still changes in round n? An endless circle | n · e | n |
| Floyd-Warshall | Is it cheaper to go **via** this node? Ask it for every node. `via` is the outer loop | n³ | n² |
| Kruskal | Sort by price, Union-Find against circles | e log e | n |
| Prim | A heap with all cables that lead out of my group | e log n | n + e |
| 1319. Number of Operations to Make Network Connected | Groups − 1, if there are at least n − 1 cables | e | n |
| 787. Cheapest Flights Within K Stops | Bellman-Ford with k + 1 rounds, each on a copy of the round before | k · (n + e) | n |
| 1976. Number of Ways to Arrive at Destination | Dijkstra, and count: faster means take over the number, equally fast means add it | e log n | n + e |
| 1584. Min Cost to Connect All Points | Every point has a line to every other. So Prim without a heap | n² | n |

</details>

<details>
<summary>Code: 1971. Find if Path Exists in Graph</summary>

```js
const validPath = (n, edges, source, destination) => bfs(buildGraph(n, edges), source).includes(destination);
```

</details>

<details>
<summary>Code: 797. All Paths From Source to Target</summary>

```js
function allPathsSourceTarget(graph) {
  const result = [], path = [0];
  function go(node) {
    if (node === graph.length - 1) { result.push([...path]); return; }
    for (const next of graph[node]) {
      path.push(next);
      go(next);
      path.pop();
    }
  }
  go(0);                                                        // no `seen`: there are no circles here
  return result;
}
```

</details>

<details>
<summary>Code: 332. Reconstruct Itinerary</summary>

```js
function findItinerary(tickets) {
  const flights = {}, route = [];
  for (const [from, to] of tickets.sort().reverse()) (flights[from] ??= []).push(to);   // pop gives A before B
  function fly(airport) {
    while (flights[airport]?.length) fly(flights[airport].pop());
    route.push(airport);                                        // no ticket left here: it's the end
  }
  fly('JFK');
  return route.reverse();
}
```

</details>

<details>
<summary>Code: Circle without directions</summary>

```js
function hasCycle(graph) {
  const seen = new Set();
  function visit(node, parent) {
    seen.add(node);
    return graph[node].some(next => (seen.has(next) ? next !== parent : visit(next, node)));
  }
  return graph.some((_, node) => !seen.has(node) && visit(node, -1));
}
```

</details>

<details>
<summary>Code: 207. Course Schedule</summary>

```js
const canFinish = (n, prerequisites) => findOrder(n, prerequisites).length === n;
```

</details>

<details>
<summary>Code: Topological sort with DFS</summary>

```js
function topologicalOrder(graph) {
  const state = new Array(graph.length).fill('new'), order = [];
  function visit(node) {
    if (state[node] === 'open') throw new Error('There is a circle');
    if (state[node] === 'done') return;
    state[node] = 'open';
    for (const next of graph[node]) visit(next);
    state[node] = 'done';
    order.push(node);                                           // everything behind it is in already
  }
  graph.forEach((_, node) => visit(node));
  return order.reverse();
}
```

</details>

<details>
<summary>Code: 743. Network Delay Time</summary>

```js
function networkDelayTime(times, n, k) {
  const graph = Array.from({ length: n + 1 }, () => []);        // the task counts from 1
  for (const [from, to, time] of times) graph[from].push([to, time]);
  const longest = Math.max(...dijkstra(graph, k).slice(1));
  return longest === Infinity ? -1 : longest;
}
```

</details>

<details>
<summary>Code: Bellman-Ford</summary>

```js
function bellmanFord(n, edges, start) {
  const distance = new Array(n).fill(Infinity);
  distance[start] = 0;
  for (let round = 1; round <= n; round++) {
    let changed = false;
    for (const [a, b, cost] of edges) {
      if (distance[a] + cost >= distance[b]) continue;
      distance[b] = distance[a] + cost;
      changed = true;
    }
    if (!changed) return distance;
  }
  return null;                                                  // it never ends: a circle below zero
}
```

</details>

<details>
<summary>Code: Floyd-Warshall</summary>

```js
function floydWarshall(d) {                                     // d[a][b]: cost, Infinity, or 0 to itself
  for (let via = 0; via < d.length; via++) {
    for (let a = 0; a < d.length; a++) {
      for (let b = 0; b < d.length; b++) d[a][b] = Math.min(d[a][b], d[a][via] + d[via][b]);
    }
  }
  return d;
}
```

</details>

<details>
<summary>Code: Kruskal</summary>

```js
function kruskal(n, edges) {
  const groups = new UnionFind(n);
  let cost = 0;
  for (const [a, b, price] of edges.toSorted((x, y) => x[2] - y[2])) {
    if (groups.union(a, b)) cost += price;                      // cheapest first, but never a circle
  }
  return groups.groups === 1 ? cost : -1;
}
```

</details>

<details>
<summary>Code: Prim</summary>

```js
function prim(graph) {
  const inside = new Set(), heap = new Heap((a, b) => a[1] < b[1]);
  let cost = 0;
  heap.push([0, 0]);
  while (heap.size) {
    const [node, price] = heap.pop();
    if (inside.has(node)) continue;
    inside.add(node);
    cost += price;
    for (const edge of graph[node]) if (!inside.has(edge[0])) heap.push(edge);
  }
  return inside.size === graph.length ? cost : -1;
}
```

</details>

<details>
<summary>Code: 1319. Number of Operations to Make Network Connected</summary>

```js
function makeConnected(n, cables) {
  if (cables.length < n - 1) return -1;                         // not enough cables at all
  const groups = new UnionFind(n);
  for (const [a, b] of cables) groups.union(a, b);
  return groups.groups - 1;
}
```

</details>

<details>
<summary>Code: 787. Cheapest Flights Within K Stops</summary>

```js
function findCheapestPrice(n, flights, from, to, k) {
  let price = new Array(n).fill(Infinity);
  price[from] = 0;
  for (let flight = 1; flight <= k + 1; flight++) {             // k stops = k + 1 flights
    const next = [...price];                                    // read the old round, write the new one
    for (const [a, b, cost] of flights) next[b] = Math.min(next[b], price[a] + cost);
    price = next;
  }
  return price[to] === Infinity ? -1 : price[to];
}
```

</details>

<details>
<summary>Code: 1976. Number of Ways to Arrive at Destination</summary>

```js
function countPaths(n, roads) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b, time] of roads) { graph[a].push([b, time]); graph[b].push([a, time]); }
  const time = new Array(n).fill(Infinity), ways = new Array(n).fill(0);
  const heap = new Heap((a, b) => a[1] < b[1]);
  time[0] = 0;
  ways[0] = 1;
  heap.push([0, 0]);
  while (heap.size) {
    const [node, t] = heap.pop();
    if (t > time[node]) continue;
    for (const [next, cost] of graph[node]) {
      if (t + cost < time[next]) {                              // faster: forget the old ways
        time[next] = t + cost;
        ways[next] = ways[node];
        heap.push([next, time[next]]);
      } else if (t + cost === time[next]) {                     // as fast: more ways
        ways[next] = (ways[next] + ways[node]) % 1_000_000_007;
      }
    }
  }
  return ways[n - 1];
}
```

</details>

<details>
<summary>Code: 1584. Min Cost to Connect All Points</summary>

```js
function minCostConnectPoints(points) {
  const toTree = new Array(points.length).fill(Infinity);       // cheapest way to connect each point
  const open = new Set(points.keys());
  let now = 0, cost = 0;
  open.delete(0);
  while (open.size) {
    let nearest = -1;
    for (const i of open) {
      const [x, y] = points[i], [a, b] = points[now];
      toTree[i] = Math.min(toTree[i], Math.abs(x - a) + Math.abs(y - b));
      if (nearest < 0 || toTree[i] < toTree[nearest]) nearest = i;
    }
    cost += toTree[nearest];
    open.delete(nearest);
    now = nearest;
  }
  return cost;
}
```

</details>

Right after this section, do **200 Number of Islands** from [Beyond the Course](#problems-beyond-the-course). It isn't in the course, and it's the graph problem that's asked most. (994 Rotting Oranges is in [section 9](#9-stacks-and-queues).)

### Common mistakes

- DFS for the **shortest** way → it finds a way, not the shortest one
- Dijkstra with a cost below 0 → maybe a wrong answer, and no error
- 787 with plain Dijkstra → a cheap way with too many stops hides the allowed one

________________________________________________________________________________

# Part 7: Tries, More Sorting, Harder Ones

Sections 20 to 24. Read them once. Only the bold problems are asked often.

## 20. Tries

**The problem:** a search box. The user types "ca", and you want all words that start with it. With 1 lakh words you'd look at all of them, for every key they press.

A trie (say "try") is a tree of letters. Words with the same start share the same way:

```text
(root)
  └─ c
     └─ a
        ├─ r  ✓        car
        └─ t  ✓        cat
           └─ s  ✓     cats
```

```js
class Trie {
  #root = new Map();

  insert(word) {
    let node = this.#root;
    for (const c of word) {
      if (!node.has(c)) node.set(c, new Map());
      node = node.get(c);
    }
    node.set('end', true);                                      // a word ends here
  }
  #walk(text) {
    let node = this.#root;
    for (const c of text) node = node?.get(c);
    return node;
  }
  search(word) { return Boolean(this.#walk(word)?.has('end')); }
  startsWith(prefix) { return Boolean(this.#walk(prefix)); }
}
```

The ✓ is important: without it you can't tell "ca" (only a start) from "cat" (a word).

| | `Set` | Trie |
|---|---|---|
| Is "cat" in it? | Quick | Quick: 3 steps |
| What starts with "ca"? | Look at **every** word | 2 steps, then only the right ones |
| Memory | Less | More, a Map for each letter |

How many words there are doesn't matter, only how long they are. In real life: suggestions while typing, phone numbers, the router in Fastify (`/users/:id`).

| Problem | Level | What it asks |
|---|---|---|
| **[208. Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/)** | Medium | Build it: `insert`, `search`, `startsWith` |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 208. Implement Trie (Prefix Tree) | A Map in a Map in a Map, and a mark where a word ends. The code is above | length of the word | all letters |

</details>

________________________________________________________________________________

## 21. More Sorting

**The problem:** merge sort needs a second list. And sorting the ages of 1 crore people by comparing them is silly: there are only about 120 different ages.

**Quick sort:** pick one number (the **pivot**). Smaller ones to the left, bigger ones to the right. Then both sides again.

```js
function quickSort(nums, left = 0, right = nums.length - 1) {
  if (left >= right) return nums;
  const pivot = nums[left + Math.floor(Math.random() * (right - left + 1))];    // by chance: no worst case
  let i = left, j = right;
  while (i <= j) {
    while (nums[i] < pivot) i++;
    while (nums[j] > pivot) j--;
    if (i > j) break;
    [nums[i], nums[j]] = [nums[j], nums[i]];
    i++;
    j--;
  }
  quickSort(nums, left, j);                                     // small ones left, big ones right
  quickSort(nums, i, right);
  return nums;
}
```

If you always pick the first number and the list is sorted already, one side is always empty: O(n²). A **random** pivot makes that practically impossible. Say this without being asked.

**Sorting without comparing.** Nothing that compares can be better than n log n. But you can count:

| | Time | Space | Stable? | Take it for |
|---|---|---|---|---|
| **Quick** | n log n, worst n² | log n | No | The normal case |
| **Heap** | n log n, always | 1 | No | When there's no memory left |
| **Merge** | n log n, always | n | Yes | When equal ones must keep their order, or for huge files |
| **Counting** | n + k | n + k | Yes | Small whole numbers: ages, marks (k is the biggest) |
| **Radix** | digits · n | n | Yes | Long whole numbers |
| **Bucket** | n, worst n² | n | Yes | Numbers that are spread evenly |

10 lakh random numbers up to 100 crore on my laptop:

| Quick | Built in `sort` | Heap | Merge | Radix |
|---|---|---|---|---|
| 241 ms | 430 ms | 486 ms | 1,120 ms | 1,391 ms |

Radix is O(n), and the slowest! It walks through the list nine times, once per digit, and builds a new one each time. **Big O tells you how it grows, not how fast it is.** And in real code, take `sort()`.

| Problem | Level | What it asks |
|---|---|---|
| Counting sort |  | Sort small whole numbers without comparing them |
| Radix sort |  | Sort long numbers |
| Bucket sort |  | Sort numbers between 0 and 1 |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| Counting sort | How many of each are there? From that you know where each number begins | n + k | n + k |
| Radix sort | Counting sort by the last digit, then by the one before, and so on | digits · n | n |
| Bucket sort | Put 0.37 of 100 numbers into bucket 37. Sort each small bucket | n | n |

</details>

<details>
<summary>Code: Counting sort</summary>

```js
function countingSort(items, keyOf, max) {                      // keys from 0 to max
  const start = new Array(max + 2).fill(0);
  for (const item of items) start[keyOf(item) + 1]++;           // how many have each key?
  for (let k = 1; k < start.length; k++) start[k] += start[k - 1];      // so where does each key start?
  const result = [];
  for (const item of items) result[start[keyOf(item)]++] = item;        // equal ones stay in order
  return result;
}
```

Walking from the front into the starting places keeps equal ones in order. Radix sort needs exactly that.

</details>

<details>
<summary>Code: Radix sort</summary>

```js
function radixSort(nums) {                                      // 0 and above: ones, tens, hundreds ...
  const biggest = nums.reduce((a, b) => Math.max(a, b), 0);
  for (let place = 1; place <= biggest; place *= 10) {
    nums = countingSort(nums, n => Math.floor(n / place) % 10, 9);
  }
  return nums;
}
```

</details>

<details>
<summary>Code: Bucket sort</summary>

```js
function bucketSort(nums) {                                     // numbers from 0 to below 1, well spread
  const buckets = Array.from({ length: nums.length }, () => []);
  for (const n of nums) buckets[Math.floor(n * nums.length)].push(n);
  return buckets.flatMap(bucket => insertionSort(bucket));
}
```

Uses `insertionSort` from [section 6](#6-searching-and-sorting).

</details>

________________________________________________________________________________

## 22. Harder Arrays

**The problem:** four famous ones. Each of them gets easy when you turn the question around.

**The eggs.** You have 2 eggs and 100 floors. From which floor on do they break? "How many tries do I need?" is hard. Ask the other way round: **how many floors can I check** with e eggs and t tries?

One throw: it breaks (then look below, with one egg less), or it doesn't (look above). So: floors below + this one + floors above.

| Tries | With 1 egg | With 2 eggs | With 3 eggs |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | 6 | 7 |
| 4 | 4 | 10 | 14 |

With 2 eggs and 100 floors it's 14 tries.

| Problem | Level | What it asks |
|---|---|---|
| **[55. Jump Game](https://leetcode.com/problems/jump-game/)** | Medium | Each number says how far you can jump. Do you reach the end? |
| [45. Jump Game II](https://leetcode.com/problems/jump-game-ii/) | Medium | The fewest jumps to the end |
| [1547. Minimum Cost to Cut a Stick](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/) | Hard | Cut a stick at given places. Each cut costs the length of the piece. The cheapest order? |
| [887. Super Egg Drop](https://leetcode.com/problems/super-egg-drop/) | Hard | The eggs |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 55. Jump Game | Only remember the furthest place you can reach. Are you past it? Stuck | n | 1 |
| 45. Jump Game II | It's BFS without a queue: one jump reaches a whole area. At its end, jump again | n | 1 |
| 1547. Minimum Cost to Cut a Stick | Which cut is the **first** between two marks? Try each one, remember the results | m³ | m² |
| 887. Super Egg Drop | The table above. Increase the tries until it's enough floors | eggs · tries | eggs |

</details>

<details>
<summary>Code: 55. Jump Game</summary>

```js
function canJump(nums) {
  let reach = 0;
  for (let i = 0; i <= reach; i++) {
    reach = Math.max(reach, i + nums[i]);
    if (reach >= nums.length - 1) return true;
  }
  return false;                                                 // stuck: i went past reach
}
```

With DP it works too: "can I get from here to a good place?", from the back. That's O(n²), and the greedy way makes it O(n).

</details>

<details>
<summary>Code: 45. Jump Game II</summary>

```js
function jump(nums) {
  let jumps = 0, end = 0, reach = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    reach = Math.max(reach, i + nums[i]);
    if (i === end) { jumps++; end = reach; }                    // this jump ends here, take the best next one
  }
  return jumps;
}
```

</details>

<details>
<summary>Code: 1547. Minimum Cost to Cut a Stick</summary>

```js
function minCost(n, cuts) {
  const marks = [0, ...cuts.toSorted((a, b) => a - b), n], known = new Map();
  function cost(left, right) {                                  // all cuts between these two marks
    if (right - left < 2) return 0;
    const key = left * marks.length + right;
    if (known.has(key)) return known.get(key);
    let best = Infinity;
    for (let m = left + 1; m < right; m++) best = Math.min(best, cost(left, m) + cost(m, right));
    known.set(key, best + marks[right] - marks[left]);
    return known.get(key);
  }
  return cost(0, marks.length - 1);
}
```

m: how many cuts there are.

</details>

<details>
<summary>Code: 887. Super Egg Drop</summary>

```js
function superEggDrop(eggs, floors) {
  const reach = new Array(eggs + 1).fill(0);                    // floors I can check with e eggs
  let tries = 0;
  while (reach[eggs] < floors) {
    tries++;                                                    // it breaks: look below. It doesn't: above
    for (let e = eggs; e > 0; e--) reach[e] = reach[e - 1] + 1 + reach[e];
  }
  return tries;
}
```

</details>

________________________________________________________________________________

## 23. Harder Strings

**The problem:** everything from [section 8](#8-strings), plus a stack, a count or a clever trick.

**Rabin-Karp** finds a word in a text with a number instead of letters. Each window of the text gets a number (a **hash**). Moving by one letter, you don't calculate it again: take the first letter out, take the new one in. Only if the numbers are equal do you compare the letters. It's useful when you search for **many** words at once, for example to find copied texts.

| Problem | Level | What it asks |
|---|---|---|
| **[921. Minimum Add to Make Parentheses Valid](https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/)** | Medium | How many brackets are missing until everything fits? |
| **[151. Reverse Words in a String](https://leetcode.com/problems/reverse-words-in-a-string/)** | Medium | Turn the order of the words around. Remove extra spaces |
| [1781. Sum of Beauty of All Substrings](https://leetcode.com/problems/sum-of-beauty-of-all-substrings/) | Medium | For every piece: most frequent letter minus rarest one. Add everything up |
| **[394. Decode String](https://leetcode.com/problems/decode-string/)** | Medium | Turn `3[a2[c]]` into `accaccacc` |
| [38. Count and Say](https://leetcode.com/problems/count-and-say/) | Medium | 1, 11, 21, 1211: each line reads the line before aloud |
| [767. Reorganize String](https://leetcode.com/problems/reorganize-string/) | Medium | Reorder the letters so that no two equal ones are neighbours |
| [686. Repeated String Match](https://leetcode.com/problems/repeated-string-match/) | Medium | How often do I have to repeat a, until b is in it? |
| Rabin-Karp |  | Where does the word begin? |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 921. Minimum Add to Make Parentheses Valid | Count open ones. A closing one without a partner is missing one, too | n | 1 |
| 151. Reverse Words in a String | Split at spaces, turn around, join | n | n |
| 1781. Sum of Beauty of All Substrings | For each start, let the end grow and keep counting. Don't count again | n² · 26 | 26 |
| 394. Decode String | At `[` put the text so far and the number on a stack. At `]` take them back | result | result |
| 38. Count and Say | Replace each run of equal digits with "how many, which one" | all letters | result |
| 767. Reorganize String | The most frequent first, on places 0, 2, 4 and so on, then 1, 3, 5 | n | n |
| 686. Repeated String Match | As often as the length needs, or once more. Never more than that | n · m | n + m |
| Rabin-Karp | A number for the window that rolls along | n + m | 1 |

</details>

<details>
<summary>Code: 921. Minimum Add to Make Parentheses Valid</summary>

```js
function minAddToMakeValid(s) {
  let open = 0, missing = 0;
  for (const c of s) {
    if (c === '(') open++;
    else if (open > 0) open--;
    else missing++;
  }
  return open + missing;
}
```

</details>

<details>
<summary>Code: 151. Reverse Words in a String</summary>

```js
const reverseWords = s => s.trim().split(/\s+/).reverse().join(' ');
```

They sometimes ask for it without `split` and `reverse`: from the back, collect one word after the other.

</details>

<details>
<summary>Code: 1781. Sum of Beauty of All Substrings</summary>

```js
function beautySum(s) {
  let sum = 0;
  for (let start = 0; start < s.length; start++) {
    const count = new Array(26).fill(0);
    for (let end = start; end < s.length; end++) {              // one letter more, not all again
      count[s.charCodeAt(end) - 97]++;
      const used = count.filter(n => n > 0);
      sum += Math.max(...used) - Math.min(...used);
    }
  }
  return sum;
}
```

</details>

<details>
<summary>Code: 394. Decode String</summary>

```js
function decodeString(s) {
  const stack = [];
  let text = '', times = 0;
  for (const c of s) {
    if (c >= '0' && c <= '9') times = times * 10 + Number(c);
    else if (c === '[') { stack.push([text, times]); text = ''; times = 0; }
    else if (c === ']') { const [before, n] = stack.pop(); text = before + text.repeat(n); }
    else text += c;
  }
  return text;
}
```

</details>

<details>
<summary>Code: 38. Count and Say</summary>

```js
function countAndSay(n) {
  let text = '1';
  while (--n > 0) text = text.replace(/(\d)\1*/g, run => run.length + run[0]);      // '111' → '31'
  return text;
}
```

</details>

<details>
<summary>Code: 767. Reorganize String</summary>

```js
function reorganizeString(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  const sorted = Object.entries(count).sort((a, b) => b[1] - a[1]);
  if (sorted[0][1] > Math.ceil(s.length / 2)) return '';        // too many of one letter
  const result = [];
  let place = 0;
  for (const [c, times] of sorted) {                            // places 0, 2, 4 ... then 1, 3, 5 ...
    for (let i = 0; i < times; i++) {
      result[place] = c;
      place += 2;
      if (place >= s.length) place = 1;
    }
  }
  return result.join('');
}
```

It's impossible if one letter needs more than half of the places (rounded up).

</details>

<details>
<summary>Code: 686. Repeated String Match</summary>

```js
function repeatedStringMatch(a, b) {
  const times = Math.ceil(b.length / a.length);
  if (a.repeat(times).includes(b)) return times;
  return a.repeat(times + 1).includes(b) ? times + 1 : -1;      // b may start in the middle of a
}
```

</details>

<details>
<summary>Code: Rabin-Karp</summary>

```js
function rabinKarp(text, word) {
  const BASE = 256, MOD = 1_000_003;
  let wanted = 0, hash = 0, first = 1;                          // first: the weight of the first letter
  for (let i = 0; i < word.length; i++) {
    wanted = (wanted * BASE + word.charCodeAt(i)) % MOD;
    hash = (hash * BASE + text.charCodeAt(i)) % MOD;
    if (i > 0) first = (first * BASE) % MOD;
  }
  for (let i = 0; i + word.length <= text.length; i++) {
    if (hash === wanted && text.startsWith(word, i)) return i;  // equal hash: look closely
    const without = (hash - (text.charCodeAt(i) * first) % MOD + MOD) % MOD;
    hash = (without * BASE + text.charCodeAt(i + word.length)) % MOD;      // one out, one in
  }
  return -1;
}
```

</details>

________________________________________________________________________________

## 24. How to Practise

The course ends with talks about the career. This is the part about practising.

**When you're stuck,** in this order, and not longer than 25 minutes altogether:

1. Solve a tiny example by hand. How did **you** do it? Write that down
2. Solve an easier version: sorted input, only positive numbers, only two elements
3. Look at [Which Pattern Is It?](#which-pattern-is-it) and at the size of n
4. Read the hint, try again for ten minutes
5. Read the code, close it, write it yourself. Then put it on the list for repetition

Reading a solution isn't cheating. Not repeating it is.

**Your list** can be a simple table. The last column is the most valuable one, in your own words:

```text
| Problem                | First   | 3 days | 1 week | 1 month | My one line                                 |
|------------------------|---------|--------|--------|---------|---------------------------------------------|
| 739 Daily Temperatures | 20 Dec  | ✓      |        |         | Cold days wait on a stack for a warm one    |
| 33 Rotated Array       | 21 Dec  |        |        |         | One half is always in order. Is it in there? |
```

**Once a week, for real:** two unknown problems, 45 minutes, aloud, in an editor without help. Better with a friend, good with a recording of yourself. It feels terrible. That's the point: the first time shouldn't be the real interview.

________________________________________________________________________________

# Part 8: Beyond the Course

The course doesn't have these, and interviewers ask them all the time. Do them after section 19.

## Problems Beyond the Course

**The problem:** "How many pieces of the list have the sum 3?" A window doesn't work when there are negative numbers: a longer piece isn't always bigger.

**The running sum** (*prefix sum*). Add up from the start. If the sum was 1 earlier and is 4 now, then the piece in between has the sum 3. So for each place ask: how often did I see `sum - 3` before?

`[1, 2, 1, 2]`, looking for 3:

| Number | Sum so far | Sum − 3 | Seen before? | Found |
|---|---|---|---|---|
| (start) | 0 | | | 0 |
| 1 | 1 | −2 | No | 0 |
| 2 | 3 | 0 | Yes, the start | 1 |
| 1 | 4 | 1 | Yes | 2 |
| 2 | 6 | 3 | Yes | **3** |

```js
function subarraySum(nums, k) {
  const seen = new Map([[0, 1]]);                               // sum from the start → how often
  let sum = 0, count = 0;
  for (const n of nums) {
    sum += n;
    count += seen.get(sum - k) ?? 0;                            // the part in between is k
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return count;
}
```

**Islands.** The grid is the graph. Every time you find land: one more island, and sink all of it, so nobody counts it again. With recursion it's a bit shorter, but 300 × 300 cells of land can go 90,000 calls deep, and that crashes:

```js
function numIslands(grid) {
  let islands = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] !== '1') continue;
      islands++;
      const stack = [[r, c]];
      while (stack.length) {                                    // sink the whole island
        const [y, x] = stack.pop();
        if (grid[y]?.[x] !== '1') continue;
        grid[y][x] = '0';
        stack.push([y + 1, x], [y - 1, x], [y, x + 1], [y, x - 1]);
      }
    }
  }
  return islands;
}
```

**The LRU cache.** A cache with few places throws out what nobody used for the longest time. Everything must be O(1). The classic answer is a `Map` plus a [list with arrows in both directions](#7-linked-lists). In JavaScript a `Map` remembers the order by itself. Say both:

```js
class LRUCache {
  #map = new Map();                                             // a Map remembers the order
  constructor(capacity) { this.capacity = capacity; }

  get(key) {
    if (!this.#map.has(key)) return -1;
    const value = this.#map.get(key);
    this.#map.delete(key);                                      // out and in again: now it's the newest
    this.#map.set(key, value);
    return value;
  }
  put(key, value) {
    this.#map.delete(key);
    this.#map.set(key, value);
    if (this.#map.size > this.capacity) this.#map.delete(this.#map.keys().next().value);      // the oldest
  }
}
```

| Problem | Level | What it asks |
|---|---|---|
| [217. Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) | Easy | Is any number there twice? |
| **[238. Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/)** | Medium | For each place: the product of all the others. Without dividing |
| **[128. Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/)** | Medium | The longest run like 4, 5, 6, 7, in any order, in O(n) |
| **[560. Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)** | Medium | How many pieces have the sum k? |
| [75. Sort Colors](https://leetcode.com/problems/sort-colors/) | Medium | Sort a list that has only 0, 1 and 2, in one walk |
| [189. Rotate Array](https://leetcode.com/problems/rotate-array/) | Medium | Move everything k places to the right, without a second list |
| [54. Spiral Matrix](https://leetcode.com/problems/spiral-matrix/) | Medium | Read a grid like a snail, from outside to inside |
| **[76. Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/)** | Hard | The shortest piece that contains all letters of a word |
| [142. Linked List Cycle II](https://leetcode.com/problems/linked-list-cycle-ii/) | Medium | Where does the circle of a linked list begin? |
| **[23. Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/)** | Hard | Put k sorted lists together |
| [295. Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) | Hard | Numbers keep coming. What's the middle one now? |
| [297. Serialize and Deserialize Binary Tree](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/) | Hard | Turn a tree into a text, and back |
| **[200. Number of Islands](https://leetcode.com/problems/number-of-islands/)** | Medium | How many islands are in the grid? |
| [133. Clone Graph](https://leetcode.com/problems/clone-graph/) | Medium | Copy a graph |
| [127. Word Ladder](https://leetcode.com/problems/word-ladder/) | Hard | From one word to another, one letter at a time. How many steps? |
| **[1143. Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/)** | Medium | The longest run of letters that both words share (with gaps) |
| [72. Edit Distance](https://leetcode.com/problems/edit-distance/) | Medium | How many changes make one word into the other? |
| **[146. LRU Cache](https://leetcode.com/problems/lru-cache/)** | Medium | A cache with few places, everything in O(1) |

<details>
<summary>Hints, with time and space</summary>

| Problem | The trick | Time | Space |
|---|---|---|---|
| 217. Contains Duplicate | A Set is smaller than the list | n | n |
| 238. Product of Array Except Self | Everything on the left times everything on the right. Two walks | n | 1 |
| 128. Longest Consecutive Sequence | Set. Only start counting at a number that has no one before it | n | n |
| 560. Subarray Sum Equals K | Running sum plus Map. The code is above | n | n |
| 75. Sort Colors | Three pointers: 0 to the front, 2 to the back. After a swap with the back, look at this place again | n | 1 |
| 189. Rotate Array | Turn around everything, then the first k, then the rest | n | 1 |
| 54. Spiral Matrix | Take the top row, turn the rest to the left, again | cells · side | cells |
| 76. Minimum Window Substring | Window: grow until everything is in, then shrink while it still is | n + m | letters |
| 142. Linked List Cycle II | They meet somewhere. Put one back to the start, both go one step at a time: they meet at the beginning of the circle | n | 1 |
| 23. Merge k Sorted Lists | A heap with the first node of each list | n log k | k |
| 295. Find Median from Data Stream | Two heaps: the small half with its biggest on top, the big half with its smallest on top | log n per number | n |
| 297. Serialize and Deserialize Binary Tree | Preorder, with a mark for "nothing here". Read it in the same order | n | n |
| 200. Number of Islands | Find land, count, sink it. The code is above | cells | cells |
| 133. Clone Graph | A Map from each old node to its copy. Put it in **before** you go on | n + e | n |
| 127. Word Ladder | BFS. The neighbours of a word: change every letter to every other letter | words · 26 · length² | words |
| 1143. Longest Common Subsequence | Table. Last letters equal: 1 + both shorter. Otherwise leave one out | n · m | n · m |
| 72. Edit Distance | The same table: change, add or remove a letter | n · m | n · m |
| 146. LRU Cache | Take it out and put it in again, so it's the newest. The code is above | 1 | places |

</details>

<details>
<summary>Code: 217. Contains Duplicate</summary>

```js
const containsDuplicate = nums => new Set(nums).size < nums.length;
```

</details>

<details>
<summary>Code: 238. Product of Array Except Self</summary>

```js
function productExceptSelf(nums) {
  const result = [];
  let left = 1, right = 1;
  for (let i = 0; i < nums.length; i++) { result[i] = left; left *= nums[i]; }            // all before me
  for (let i = nums.length - 1; i >= 0; i--) { result[i] *= right; right *= nums[i]; }    // all after me
  return result;
}
```

The result list doesn't count as extra memory.

</details>

<details>
<summary>Code: 128. Longest Consecutive Sequence</summary>

```js
function longestConsecutive(nums) {
  const all = new Set(nums);
  let best = 0;
  for (const n of all) {
    if (all.has(n - 1)) continue;                               // only count from the start of a run
    let end = n;
    while (all.has(end + 1)) end++;
    best = Math.max(best, end - n + 1);
  }
  return best;
}
```

</details>

<details>
<summary>Code: 75. Sort Colors</summary>

```js
function sortColors(nums) {
  let red = 0, blue = nums.length - 1, i = 0;
  while (i <= blue) {
    if (nums[i] === 0) { [nums[i], nums[red]] = [nums[red], nums[i]]; red++; i++; }
    else if (nums[i] === 2) { [nums[i], nums[blue]] = [nums[blue], nums[i]]; blue--; }    // look at i again
    else i++;
  }
}
```

</details>

<details>
<summary>Code: 189. Rotate Array</summary>

```js
function rotate(nums, k) {
  k %= nums.length;
  const turn = (left, right) => {
    while (left < right) { [nums[left], nums[right]] = [nums[right], nums[left]]; left++; right--; }
  };
  turn(0, nums.length - 1);                                     // all, then both parts
  turn(0, k - 1);
  turn(k, nums.length - 1);
}
```

</details>

<details>
<summary>Code: 54. Spiral Matrix</summary>

```js
function spiralOrder(matrix) {
  const result = [];
  while (matrix.length) {
    result.push(...matrix.shift());                             // take the top row
    matrix = matrix[0]?.map((_, c) => matrix.map(row => row[c])).reverse() ?? [];         // turn it left
  }
  return result;
}
```

Short, but it copies the rest for every row. With four borders that move inwards, each cell is looked at once. Say that too.

</details>

<details>
<summary>Code: 76. Minimum Window Substring</summary>

```js
function minWindow(s, t) {
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) ?? 0) + 1);
  let missing = t.length, start = 0, best = '';
  for (let end = 0; end < s.length; end++) {
    const left = need.get(s[end]) ?? 0;
    if (left > 0) missing--;
    need.set(s[end], left - 1);
    while (missing === 0) {                               // it's all in: make it as small as possible
      if (!best || end - start + 1 < best.length) best = s.slice(start, end + 1);
      need.set(s[start], need.get(s[start]) + 1);
      if (need.get(s[start]) > 0) missing++;
      start++;
    }
  }
  return best;
}
```

</details>

<details>
<summary>Code: 142. Linked List Cycle II</summary>

```js
function detectCycle(head) {
  let slow = head, fast = head;
  while (fast?.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow !== fast) continue;
    while (head !== slow) { head = head.next; slow = slow.next; }     // same distance from both
    return head;
  }
  return null;
}
```

</details>

<details>
<summary>Code: 23. Merge k Sorted Lists</summary>

```js
function mergeKLists(lists) {
  const heap = new Heap((a, b) => a.val < b.val), front = new ListNode(0);
  for (const head of lists) if (head) heap.push(head);
  let last = front;
  while (heap.size) {
    last = last.next = heap.pop();                     // the smallest of all first nodes
    if (last.next) heap.push(last.next);
  }
  return front.next;
}
```

</details>

<details>
<summary>Code: 295. Find Median from Data Stream</summary>

```js
class MedianFinder {
  #low = new Heap((a, b) => a > b);                    // the smaller half, its biggest on top
  #high = new Heap();                                  // the bigger half, its smallest on top

  addNum(n) {
    this.#low.push(n);
    this.#high.push(this.#low.pop());
    if (this.#high.size > this.#low.size) this.#low.push(this.#high.pop());
  }
  findMedian() {
    if (this.#low.size > this.#high.size) return this.#low.peek();
    return (this.#low.peek() + this.#high.peek()) / 2;
  }
}
```

</details>

<details>
<summary>Code: 297. Serialize and Deserialize Binary Tree</summary>

```js
const serialize = node => (node ? `${node.val},${serialize(node.left)},${serialize(node.right)}` : '#');

function deserialize(text) {
  const parts = text.split(',');
  let i = 0;
  function build() {
    const part = parts[i++];
    if (part === '#') return null;
    return new TreeNode(Number(part), build(), build());        // the same order as before
  }
  return build();
}
```

</details>

<details>
<summary>Code: 133. Clone Graph</summary>

```js
function cloneGraph(node, copies = new Map()) {
  if (!node) return null;
  if (copies.has(node)) return copies.get(node);
  const copy = { val: node.val, neighbors: [] };                // on LeetCode: new _Node(node.val)
  copies.set(node, copy);                                       // before going on, because of circles
  copy.neighbors = node.neighbors.map(next => cloneGraph(next, copies));
  return copy;
}
```

</details>

<details>
<summary>Code: 127. Word Ladder</summary>

```js
function ladderLength(begin, end, wordList) {
  const open = new Set(wordList);
  let level = [begin], steps = 1;
  while (level.length) {
    if (level.includes(end)) return steps;
    const next = [];
    for (const word of level) {
      for (let i = 0; i < word.length; i++) {
        for (const c of 'abcdefghijklmnopqrstuvwxyz') {
          const changed = word.slice(0, i) + c + word.slice(i + 1);
          if (open.delete(changed)) next.push(changed);         // in the list, and not used yet
        }
      }
    }
    level = next;
    steps++;
  }
  return 0;
}
```

</details>

<details>
<summary>Code: 1143. Longest Common Subsequence</summary>

```js
function longestCommonSubsequence(a, b) {
  const best = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      best[i][j] = a[i - 1] === b[j - 1]
        ? best[i - 1][j - 1] + 1                                // the same letter: take it
        : Math.max(best[i - 1][j], best[i][j - 1]);             // leave one out, in a or in b
    }
  }
  return best[a.length][b.length];
}
```

</details>

<details>
<summary>Code: 72. Edit Distance</summary>

```js
function minDistance(a, b) {
  const steps = Array.from({ length: a.length + 1 }, (_, i) => [i]);       // delete i letters
  for (let j = 1; j <= b.length; j++) steps[0][j] = j;                     // add j letters
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      steps[i][j] = a[i - 1] === b[j - 1]
        ? steps[i - 1][j - 1]
        : 1 + Math.min(steps[i - 1][j - 1], steps[i - 1][j], steps[i][j - 1]);   // change, delete, add
    }
  }
  return steps[a.length][b.length];
}
```

</details>

________________________________________________________________________________

# Part 9: Revision Sheet

For the evening before. One hour.

## One Line for Each Pattern

Cover the right side, and say it aloud:

| Pattern | The line |
|---|---|
| Write pointer | Everything before `write` is finished |
| Two pointers | Move the side that can't get better any more |
| Window | Take one in, shrink while it's bad, compare |
| Binary search | No, no, no, **yes**: find the first yes |
| Slow and fast | Fast at the end means slow in the middle |
| Turning a list around | Save the rest, turn the arrow, move on |
| Waiting stack | It waits until somebody bigger comes |
| Tree | Trust both children, then do my own small part |
| Heap for the k biggest | The smallest of my team is on top |
| Backtracking | Choose, go on, take it back |
| Greedy | Sort by the right thing, one walk. And try to break it |
| Dynamic programming | "One entry means …" Say the sentence first |
| BFS | A queue and `seen`. The first time I arrive is the shortest way |
| Topological sort | Start with everyone who waits for nobody |
| Dijkstra | BFS with a heap. Never with costs below 0 |
| Union-Find | Same boss, same group |
| Running sum | `sum - k` seen before? |

## What Costs What

| | Find by place | Find a value | Add | Remove |
|---|---|---|---|---|
| Array | 1 | n | End 1, front n | End 1, front n |
| Linked list | n | n | 1, if you're there | 1, if you're there |
| `Map`, `Set` | | 1 | 1 | 1 |
| Search tree, balanced | | log n | log n | log n |
| Heap | First one: 1 | n | log n | First one: log n |
| Trie | | Word length | Word length | Word length |

## Pairs People Mix Up

| | | |
|---|---|---|
| **Substring** | **Subsequence** | Without gaps · with gaps, but in order. (Subset: any order) |
| **Combination** | **Permutation** | Order doesn't matter: `start` · order matters: `used` |
| **Stack** | **Queue** | Last in, first out · first in, first out |
| **BFS** | **DFS** | Shortest way · all ways, circles |
| **Heap** | **Search tree** | Only the first one is known · everything is in order |
| **Memoization** | **Table** | From the top with recursion · from the bottom with a loop |
| **Greedy** | **Dynamic programming** | One choice, never back · all choices, each answer written down |
| **Dijkstra** | **Bellman-Ford** | Fast · also with costs below 0 |
| **Kruskal** | **Prim** | Sorts all lines · grows from one node |
| **Stable** | **Not stable** | Equal ones keep their order · they may swap |
| **Subarray sum, only positive** | **With negative numbers** | Window · running sum with a Map |

## The Words They Use

In the interview they use the official names. These are the ones from this note:

| They say | It means |
|---|---|
| **Brute force** | The simple, slow way. Always say it first |
| **In place** | No second list: change the one you got |
| **Edge case** | Empty, one element, all equal, very big |
| **Prefix sum** | Running sum from the start |
| **Difference array** | Only note the changes (Car Pooling) |
| **Monotonic stack**, or queue | The waiting stack: always in order, because the losers are thrown out |
| **Floyd**, tortoise and hare | Slow and fast pointer |
| **Dummy** or **sentinel** node | The extra node in front of a list |
| **Divide and conquer** | Cut in half, solve both, put together |
| **Pruning** | Stop early when it can't work any more |
| **Memoization**, **tabulation** | Top-down with a notebook, bottom-up with a table |
| **Vertex**, **edge**, **weight** | Dot, line, and what the line costs |
| **Adjacency list** | For each node the list of its neighbours |
| **In-degree** | How many lines lead into a node: how many it waits for |
| **DAG** | A graph with directions and without circles |
| **Relaxing** an edge | "Is it cheaper this way?" If yes, write it down |
| **Spanning tree** | Just enough lines to connect everything |
| **Rolling hash** | A number for the window that you can move on cheaply |
| **Amortized** | Expensive sometimes, cheap on average over many steps |

## If There's Only One Week

Twenty that stand for nearly everything else. Three or four a day, and the seventh day for repeating:

| Day | Problems |
|---|---|
| 1 | 1 Two Sum · 49 Group Anagrams · 238 Product Except Self |
| 2 | 3 Longest Substring · 15 3Sum · 11 Container With Most Water |
| 3 | 206 Reverse List · 141 Cycle · 146 LRU Cache · 20 Valid Parentheses |
| 4 | 33 Rotated Array · 739 Daily Temperatures · 56 Merge Intervals |
| 5 | 104 Depth · 102 Level Order · 98 Valid Search Tree · 236 Lowest Common Ancestor |
| 6 | 200 Islands · 207 Courses · 322 Coin Change |
| 7 | Everything that didn't work, again |

## Questions Without Code

<details>
<summary>1. Array or linked list?</summary>

Array: any place at once, and the memory lies together, so walking through it is fast. Adding in front moves everything. Linked list: adding and removing is one arrow **if you're already there**, but finding the place takes n steps. In practice it's nearly always the array.

</details>

<details>
<summary>2. How does a hash map work? Is it really O(1)?</summary>

A function turns the key into a number, the number chooses a drawer. Two keys can land in the same drawer, then they're compared one by one. When it gets too full, it takes more drawers and sorts everything in again. So it's O(1) on average, and O(n) in the worst case.

</details>

<details>
<summary>3. <code>push</code> sometimes has to copy the whole list to a bigger place. Why is it still O(1)?</summary>

Because that happens rarely, and each time there's much more room than before. Spread over all pushes it's a constant. That's called **amortized** O(1).

</details>

<details>
<summary>4. Quick sort has the worst case n². Why is it still used?</summary>

With a random pivot the worst case practically never comes. It needs no second list, and it walks through memory in order, which computers love. With 10 lakh numbers it was four times as fast as my merge sort.

</details>

<details>
<summary>5. What does stable mean, and when do you need it?</summary>

Equal ones keep their order. You need it when you sort twice: first by name, then by city, and within a city the names are still in order. `Array.prototype.sort` is stable.

</details>

<details>
<summary>6. Recursion or a loop?</summary>

Recursion when the data is nested itself: trees, folders, backtracking. But each open call needs memory, and Node.js gives up after roughly 10,000. If it can get that deep, I use a loop with my own stack.

</details>

<details>
<summary>7. How do you know that binary search is possible?</summary>

Not only if the list is sorted. It's enough that there's a yes/no question where the answers look like "no, no, no, yes, yes". The smallest speed that's fast enough, for example.

</details>

<details>
<summary>8. How do you know that it's dynamic programming?</summary>

Two signs: the same small problem comes up again and again (*overlapping subproblems*), and the best big answer is made of the best small ones (*optimal substructure*). Words like "how many ways", "the fewest", "the most" are a hint. I write the recursion first, then I see whether the calls repeat.

</details>

<details>
<summary>9. Why doesn't Dijkstra work with costs below 0?</summary>

It takes the nearest node and says: this one is final. A road with a cost below 0 could make it cheaper later, but it never looks at it again. Bellman-Ford looks at all roads again and again.

</details>

<details>
<summary>10. How would you find the 100 best sellers of 10 crore orders?</summary>

Count the orders per product in a Map. Then a heap with 100 places and the smallest on top. Nothing has to be sorted completely. If the Map doesn't fit into memory: split the orders by product into several files or machines, 100 from each, then the best 100 of those.

</details>

<details>
<summary>11. Where have you used any of this at work?</summary>

Prepare this one yourself. Good places to look: a `Map` instead of `find` in a loop, a queue for jobs, a rate limit with a window, an index in the database (that's a tree), a cache that throws out old things, retries with growing pauses.

</details>

## Two Minutes Before

- Read the question twice. Repeat it in your own words.
- Ask about n, about empty input, about doubles, about negative numbers.
- Say the simple solution and its Big O **before** you improve it.
- Talk. If you're stuck, say where you're stuck. They want to help you.
- Test aloud with your example. Finding your own bug is a good sign, not a bad one.
