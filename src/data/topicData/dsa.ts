import { Topic } from '../../types';

export const dsaTopic: Topic = {
  id: 'dsa',
  title: 'DSA',
  icon: 'AL',
  color: '#f0a500',
  accentColor: '#d49200',
  description: 'Data Structures & Algorithms - crack any coding interview with confidence.',
  subtopics: [
    {
      id: 'dsa-complexity',
      title: 'Time & Space Complexity',
      description: 'Understand how to measure and compare algorithm efficiency using Big-O notation.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: What is Big-O Notation? (5 minutes)',
          content: 'Big-O notation describes the upper bound of an algorithm\'s growth rate as input size increases. It tells you the worst-case scenario for how runtime or memory scales. O(1) is constant, O(log n) is logarithmic, O(n) is linear, O(n log n) is linearithmic, O(n²) is quadratic, and O(2^n) is exponential.',
          tip: 'Big-O always describes the worst case. Best and average cases may differ — but interviews almost always ask for worst case.',
        },
        {
          emoji: '📦',
          title: 'Step 2: Simplification Rules (5 minutes)',
          content: 'When calculating Big-O, drop constants and lower-order terms. O(2n + 5) simplifies to O(n). O(n² + n) simplifies to O(n²). For sequential steps, add complexities: O(n) + O(m) = O(n + m). For nested loops, multiply: O(n × m).',
          code: `// Drop constants: O(2n) → O(n)
function example(arr: number[]): number {
  let sum = 0;
  for (const n of arr) sum += n;   // O(n)
  for (const n of arr) sum += n;   // O(n)
  return sum; // Total: O(2n) → O(n)
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Analyzing Common Patterns (10 minutes)',
          content: 'Learn to recognize complexity from code structure. Single loop = O(n). Nested loops = O(n²). Halving the search space each step = O(log n). Recursive calls that branch = O(2^n). Amortized analysis averages cost over a sequence of operations (e.g., dynamic array resizing is O(1) amortized).',
          code: `function constantTime(arr: number[]): number {
  return arr[0] + arr[arr.length - 1]; // O(1)
}

function linearTime(arr: number[]): number {
  let sum = 0;
  for (const n of arr) sum += n; // O(n)
  return sum;
}

function quadraticTime(arr: number[]): number[][] {
  const pairs: number[][] = [];
  for (let i = 0; i < arr.length; i++)       // O(n)
    for (let j = i + 1; j < arr.length; j++)  // O(n)
      pairs.push([arr[i], arr[j]]);
  return pairs; // O(n²)
}

function logarithmicTime(arr: number[], target: number): number {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {                          // O(log n)
    const mid = (lo + hi) >>> 1;
    if (arr[mid] === target) return mid;
    arr[mid] < target ? (lo = mid + 1) : (hi = mid - 1);
  }
  return -1;
}`,
          language: 'typescript',
        },
        {
          emoji: '📊',
          title: 'Step 4: Space Complexity (5 minutes)',
          content: 'Space complexity counts extra memory allocated, not the input itself. A hash map of n elements = O(n) space. A recursive call stack of depth d = O(d) space. An n×n matrix = O(n²) space. In-place algorithms use O(1) extra space.',
          tip: 'Recursive call stack contributes to space complexity! A recursive function with depth n uses O(n) space even if it allocates no extra variables.',
        },
      ],
    },
    {
      id: 'dsa-arrays',
      title: 'Arrays & Strings',
      description: 'Master fundamental array manipulation techniques used in most coding problems.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Two Pointers Technique (8 minutes)',
          content: 'Two pointers can start from opposite ends (converging) or from the same end (fast/slow). This reduces O(n²) brute force to O(n). Classic uses: sorted two-sum, removing duplicates in-place, palindrome check. String problems often reduce to array problems — treat characters as elements.',
          tip: 'When the array is sorted, always consider two pointers before jumping to hash maps.',
        },
        {
          emoji: '📦',
          title: 'Step 2: Sliding Window (8 minutes)',
          content: 'Maintain a window [left, right] that expands and shrinks over an array or string. Expand right to include elements, shrink left when a constraint is violated. Converts O(n²) to O(n) for substring/subarray problems like max sum of size k, longest substring with k distinct chars.',
          code: `// Sliding window: max sum subarray of size k
function maxSumSubarray(arr: number[], k: number): number {
  let windowSum = 0, maxSum = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    windowSum += arr[i];
    if (i >= k) windowSum -= arr[i - k];
    if (i >= k - 1) maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Prefix Sums (5 minutes)',
          content: 'Prefix sums allow O(1) range sum queries after O(n) preprocessing. Build an array where prefix[i] = sum of elements from 0 to i-1. Then rangeSum(l, r) = prefix[r+1] - prefix[l].',
          code: `function buildPrefixSum(nums: number[]): number[] {
  const prefix = [0];
  for (const n of nums) prefix.push(prefix[prefix.length - 1] + n);
  return prefix;
}

function rangeSum(prefix: number[], l: number, r: number): number {
  return prefix[r + 1] - prefix[l]; // O(1) query
}`,
          language: 'typescript',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Kadane\'s Algorithm (5 minutes)',
          content: 'Kadane\'s algorithm finds the maximum subarray sum in O(n). At each position, decide whether to extend the current subarray or start fresh. Track both the current running max and the global max.',
          code: `function maxSubarraySum(nums: number[]): number {
  let maxSoFar = nums[0];
  let currentMax = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currentMax = Math.max(nums[i], currentMax + nums[i]);
    maxSoFar = Math.max(maxSoFar, currentMax);
  }
  return maxSoFar;
}`,
          language: 'typescript',
          tip: 'If the problem asks for the subarray itself (not just the sum), track the start and end indices whenever maxSoFar updates.',
        },
      ],
    },
    {
      id: 'dsa-linked',
      title: 'Linked Lists',
      description: 'Navigate pointer-based data structures with classic linked list techniques.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Linked List Basics (5 minutes)',
          content: 'A singly linked list has nodes with a value and a next pointer. A doubly linked list adds a prev pointer for O(1) backward traversal. Linked lists allow O(1) insertion/deletion at known positions but O(n) random access (no indexing). Use a dummy head node to simplify edge cases when building a new list.',
        },
        {
          emoji: '🔧',
          title: 'Step 2: Reversing a Linked List (8 minutes)',
          content: 'Reverse by re-pointing next pointers. Iteratively: maintain prev, curr, and next. At each step, point curr.next to prev, then advance all three. Recursively: reverse the rest of the list, then fix the pointer from the next node back to current.',
          code: `interface ListNode {
  val: number;
  next: ListNode | null;
}

function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,
          language: 'typescript',
          tip: 'Draw the pointers on paper! Linked list problems become trivial once you visualize the pointer changes.',
        },
        {
          emoji: '🚀',
          title: 'Step 3: Floyd\'s Cycle Detection (8 minutes)',
          content: 'Use slow (1 step) and fast (2 steps) pointers. If a cycle exists, they will meet inside the cycle. To find the cycle start: reset one pointer to head, then advance both one step at a time — they meet at the cycle entry. Fast/slow pointers also find the middle node in a single pass.',
          code: `function hasCycle(head: ListNode | null): boolean {
  let slow = head, fast = head;
  while (fast?.next) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,
          language: 'typescript',
        },
        {
          emoji: '💡',
          title: 'Step 4: Merge Two Sorted Lists (5 minutes)',
          content: 'Compare heads of both lists and advance the smaller one. Use a dummy head to avoid special-casing the first node. This technique is fundamental for merge sort on linked lists and many interview problems.',
          tip: 'Always use a dummy head when building a new linked list — it eliminates all the "is head null?" checks.',
        },
      ],
    },
    {
      id: 'dsa-stacks',
      title: 'Stacks & Queues',
      description: 'Use LIFO and FIFO structures for expression evaluation, BFS, and more.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Stack & Queue Fundamentals (5 minutes)',
          content: 'Stack (LIFO): push, pop, peek — used for undo, parsing, DFS, expression evaluation. Queue (FIFO): enqueue, dequeue — used for BFS, scheduling, level-order traversal. Both have O(1) operations. In JavaScript, arrays work as stacks (push/pop) and queues (push/shift, though shift is O(n)).',
          tip: 'For performance-critical queues in JS, use a linked list or a deque implementation instead of array shift().',
        },
        {
          emoji: '📦',
          title: 'Step 2: Monotonic Stack (10 minutes)',
          content: 'A monotonic stack maintains elements in sorted order (increasing or decreasing). When a new element violates the order, pop elements until order is restored. Solves next-greater-element, next-smaller-element, largest rectangle in histogram, and stock span problems in O(n).',
          code: `// Monotonic stack: next greater element
function nextGreaterElement(nums: number[]): number[] {
  const result = new Array(nums.length).fill(-1);
  const stack: number[] = []; // stores indices
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {
      result[stack.pop()!] = nums[i];
    }
    stack.push(i);
  }
  return result;
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Min Stack (5 minutes)',
          content: 'Track the current minimum alongside regular stack operations in O(1). Maintain a parallel stack of minimums — each entry records the minimum at that point in time. On push, store min(val, current min). On pop, pop from both stacks.',
          code: `class MinStack {
  private stack: number[] = [];
  private mins: number[] = [];
  push(val: number) {
    this.stack.push(val);
    this.mins.push(Math.min(val, this.mins[this.mins.length - 1] ?? Infinity));
  }
  pop() { this.stack.pop(); this.mins.pop(); }
  top() { return this.stack[this.stack.length - 1]; }
  getMin() { return this.mins[this.mins.length - 1]; }
}`,
          language: 'typescript',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Postfix Evaluation & BFS with Queue (5 minutes)',
          content: 'Evaluate postfix expressions by pushing operands onto a stack and applying operators by popping two operands. BFS uses a queue to explore level by level — enqueue starting node, dequeue to process, enqueue unvisited neighbors. Both are classic interview patterns.',
          tip: 'When you see "minimum steps" or "shortest path in unweighted graph", immediately think BFS with a queue.',
        },
      ],
    },
    {
      id: 'dsa-hash',
      title: 'Hash Tables & Maps',
      description: 'Leverage hashing for O(1) average-case lookups and counting patterns.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: How Hash Tables Work (5 minutes)',
          content: 'A hash function maps keys to bucket indices. Good hash functions distribute keys uniformly. Collisions are handled by chaining (linked list per bucket) or open addressing (probe for next empty slot). Load factor = n / buckets; rehash when it exceeds ~0.75.',
          tip: 'In interviews, you rarely implement a hash table from scratch — but understanding internals helps you reason about performance.',
        },
        {
          emoji: '📦',
          title: 'Step 2: Frequency Counting Pattern (5 minutes)',
          content: 'Use a Map to count occurrences in O(n). This pattern appears in anagram detection (compare frequency maps), majority element, first unique character, and more. In TypeScript, use Map<K, V> for type safety.',
          code: `// Frequency counting
function charFrequency(s: string): Map<string, number> {
  const freq = new Map<string, number>();
  for (const c of s) freq.set(c, (freq.get(c) ?? 0) + 1);
  return freq;
}

// Anagram check
function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const freq = charFrequency(s);
  for (const c of t) {
    const count = freq.get(c) ?? 0;
    if (count === 0) return false;
    freq.set(c, count - 1);
  }
  return true;
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Two Sum & Complement Pattern (5 minutes)',
          content: 'Store complements in a map for O(n) lookup. For each element, check if (target - element) exists in the map. If yes, you found the pair. If not, store the current element. This pattern extends to 3Sum, 4Sum, and subarray sum problems.',
          code: `function twoSum(nums: number[], target: number): [number, number] {
  const map = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement)!, i];
    map.set(nums[i], i);
  }
  throw new Error('No solution');
}`,
          language: 'typescript',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Group Anagrams (5 minutes)',
          content: 'Group strings by their sorted character key. All anagrams produce the same sorted key. Use a Map<string, string[]> to collect groups. This demonstrates how hash maps enable efficient grouping and classification.',
          code: `function groupAnagrams(strs: string[]): string[][] {
  const map = new Map<string, string[]>();
  for (const s of strs) {
    const key = [...s].sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(s);
  }
  return [...map.values()];
}`,
          language: 'typescript',
        },
      ],
    },
    {
      id: 'dsa-trees',
      title: 'Binary Trees & BST',
      description: 'Traverse and manipulate tree structures — the backbone of hierarchical data.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Tree Traversal Orders (8 minutes)',
          content: 'Inorder (left-root-right) on a BST yields sorted output. Preorder (root-left-right) is useful for copying/serializing. Postorder (left-right-root) is useful for deletion and bottom-up computation. Level-order (BFS) uses a queue to visit level by level.',
          code: `interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

// Iterative inorder traversal
function inorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = [];
  const stack: TreeNode[] = [];
  let curr = root;
  while (curr || stack.length) {
    while (curr) { stack.push(curr); curr = curr.left; }
    curr = stack.pop()!;
    result.push(curr.val);
    curr = curr.right;
  }
  return result;
}`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: BST Property & Search (5 minutes)',
          content: 'BST property: left < root < right. This enables O(log n) search in balanced trees. To search, compare target with root and go left or right. To insert, find the correct leaf position. Balanced BSTs (AVL, Red-Black) guarantee O(log n) operations by maintaining height balance.',
          tip: 'Height of a tree = max depth from root to any leaf. A balanced BST has height O(log n).',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Lowest Common Ancestor (8 minutes)',
          content: 'LCA is the deepest node that is an ancestor of both target nodes. In a BST, if both targets are smaller than root, go left; if both are larger, go right; otherwise root is the LCA. In a general binary tree, use recursion: if current node matches either target, return it; recursively check left and right subtrees.',
          code: `// LCA in a BST
function lcaBST(root: TreeNode | null, p: number, q: number): TreeNode | null {
  if (!root) return null;
  if (p < root.val && q < root.val) return lcaBST(root.left, p, q);
  if (p > root.val && q > root.val) return lcaBST(root.right, p, q);
  return root;
}`,
          language: 'typescript',
        },
        {
          emoji: '💡',
          title: 'Step 4: Common Tree Problems (5 minutes)',
          content: 'Max depth: recursively return 1 + max(left depth, right depth). Validate BST: pass min/max bounds down recursively. Serialize/deserialize: use preorder traversal with null markers. Diameter: longest path between any two nodes (may not pass through root).',
          tip: 'Most tree problems are solved with recursion. Think about what info you need from left and right subtrees, and what to return to the parent.',
        },
      ],
    },
    {
      id: 'dsa-graphs',
      title: 'Graphs - BFS & DFS',
      description: 'Model relationships and solve connectivity, shortest path, and ordering problems.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Graph Representations (5 minutes)',
          content: 'Adjacency list: Map<node, neighbors[]> — space-efficient for sparse graphs, O(V + E) space. Adjacency matrix: O(1) edge lookup but O(V²) space — better for dense graphs. Most interview problems use adjacency lists.',
          tip: 'Always clarify: is the graph directed or undirected? Weighted or unweighted? Can it have cycles?',
        },
        {
          emoji: '📦',
          title: 'Step 2: BFS — Shortest Path (8 minutes)',
          content: 'BFS finds shortest path in unweighted graphs. Use a queue, start from source, explore all neighbors at distance d before d+1. Track visited nodes to avoid cycles. Perfect for "minimum steps" problems.',
          code: `function bfsShortestPath(
  graph: Map<number, number[]>, start: number, end: number
): number {
  const visited = new Set<number>([start]);
  const queue: [number, number][] = [[start, 0]];
  while (queue.length) {
    const [node, dist] = queue.shift()!;
    if (node === end) return dist;
    for (const neighbor of graph.get(node) ?? []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([neighbor, dist + 1]);
      }
    }
  }
  return -1;
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: DFS & Topological Sort (8 minutes)',
          content: 'DFS explores as deep as possible before backtracking. Useful for connected components, cycle detection, and path finding. Topological sort orders DAG nodes so every edge u→v has u before v — used for task scheduling, build systems, course prerequisites.',
          code: `// Topological sort using DFS
function topologicalSort(graph: Map<number, number[]>, n: number): number[] {
  const visited = new Set<number>();
  const order: number[] = [];
  function dfs(node: number) {
    visited.add(node);
    for (const nb of graph.get(node) ?? [])
      if (!visited.has(nb)) dfs(nb);
    order.push(node);
  }
  for (let i = 0; i < n; i++) if (!visited.has(i)) dfs(i);
  return order.reverse();
}`,
          language: 'typescript',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Cycle Detection & Dijkstra (5 minutes)',
          content: 'Cycle detection: in directed graphs, use DFS with a "currently visiting" state (3-color: white/gray/black). In undirected graphs, use union-find or DFS with parent tracking. Dijkstra\'s algorithm finds shortest paths in weighted graphs with non-negative weights using a priority queue.',
          tip: 'For weighted shortest path, use Dijkstra. For unweighted, use BFS. For negative weights, use Bellman-Ford.',
        },
      ],
    },
    {
      id: 'dsa-dp',
      title: 'Dynamic Programming',
      description: 'Break complex problems into overlapping subproblems and build solutions bottom-up.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Memoization vs Tabulation (8 minutes)',
          content: 'Memoization (top-down): cache results of recursive calls to avoid recomputation. Natural to write but has recursion overhead. Tabulation (bottom-up): fill a table iteratively from base cases. More efficient, easier to optimize space. Both reduce exponential time to polynomial.',
          tip: 'Start with memoization to understand the problem, then convert to tabulation for optimization.',
        },
        {
          emoji: '📦',
          title: 'Step 2: 1D and 2D DP Patterns (10 minutes)',
          content: '1D DP: state depends on previous elements. Examples: climbing stairs (dp[i] = dp[i-1] + dp[i-2]), house robber, coin change. 2D DP: state depends on two dimensions. Examples: grid paths (dp[i][j] = dp[i-1][j] + dp[i][j-1]), LCS, edit distance. Space optimization: if state depends only on previous row, use a 1D array.',
          code: `// Coin Change — minimum coins (bottom-up)
function coinChange(coins: number[], amount: number): number {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a) dp[a] = Math.min(dp[a], dp[a - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Classic DP Problems (10 minutes)',
          content: 'Knapsack: choose items to maximize value within a weight limit (0/1 or unbounded). LCS: find longest common subsequence of two strings. LIS: find longest increasing subsequence — O(n log n) with patience sorting. These three cover most DP interview patterns.',
          code: `// Longest Increasing Subsequence — O(n log n)
function lengthOfLIS(nums: number[]): number {
  const tails: number[] = [];
  for (const num of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      tails[mid] < num ? (lo = mid + 1) : (hi = mid);
    }
    tails[lo] = num;
  }
  return tails.length;
}`,
          language: 'typescript',
        },
        {
          emoji: '💡',
          title: 'Step 4: The 5-Step DP Framework (5 minutes)',
          content: '1) Identify overlapping subproblems and optimal substructure. 2) Define state: what does dp[i] represent? 3) Write recurrence: dp[i] in terms of smaller states. 4) Set base cases. 5) Determine computation order (bottom-up) or add memoization (top-down). Practice this framework on every DP problem.',
          tip: 'If you can\'t define what dp[i] represents in one clear sentence, you haven\'t understood the problem well enough yet.',
        },
      ],
    },
    {
      id: 'dsa-sorting',
      title: 'Sorting Algorithms',
      description: 'Know the trade-offs between comparison-based and non-comparison sorts.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: O(n²) Sorts — Bubble, Selection, Insertion (5 minutes)',
          content: 'Bubble sort: repeatedly swap adjacent out-of-order elements. Selection sort: find the minimum and place at front each pass. Insertion sort: insert each element into its correct position in the sorted portion. All O(n²) worst case, but insertion sort is O(n) for nearly sorted data and is used as a base case in hybrid sorts like Timsort.',
        },
        {
          emoji: '📦',
          title: 'Step 2: Merge Sort — Divide & Conquer (8 minutes)',
          content: 'Split array in half, recursively sort each half, merge the sorted halves. O(n log n) in all cases. Stable sort. Uses O(n) extra space. The merge step is key: use two pointers to merge two sorted arrays.',
          code: `function mergeSort(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  const mid = arr.length >>> 1;
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    a[i] <= b[j] ? result.push(a[i++]) : result.push(b[j++]);
  }
  return result.concat(a.slice(i), b.slice(j));
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Quick Sort & Heap Sort (8 minutes)',
          content: 'Quick sort: pick a pivot, partition array into elements < pivot and > pivot, recurse. O(n log n) average, O(n²) worst (bad pivot). In-place, not stable. Fastest in practice due to cache locality. Heap sort: build a max-heap, repeatedly extract max. O(n log n) all cases, O(1) space, not stable.',
          code: `function quickSort(arr: number[], lo = 0, hi = arr.length - 1): number[] {
  if (lo < hi) {
    const pivot = arr[hi];
    let idx = lo;
    for (let i = lo; i < hi; i++) {
      if (arr[i] < pivot) { [arr[i], arr[idx]] = [arr[idx], arr[i]]; idx++; }
    }
    [arr[idx], arr[hi]] = [arr[hi], arr[idx]];
    quickSort(arr, lo, idx - 1);
    quickSort(arr, idx + 1, hi);
  }
  return arr;
}`,
          language: 'typescript',
        },
        {
          emoji: '🎯',
          title: 'Step 4: Choosing the Right Sort (3 minutes)',
          content: 'Merge sort for stability and guaranteed O(n log n). Quick sort for speed in practice. Heap sort for O(1) space with O(n log n) guarantee. Counting sort O(n + k) for bounded integer ranges. Radix sort for fixed-length keys. JavaScript\'s Array.sort() uses Timsort — a hybrid of merge sort and insertion sort.',
          tip: 'In interviews, you rarely implement sorts from scratch — but knowing trade-offs helps you choose the right approach and discuss complexity.',
        },
      ],
    },
    {
      id: 'dsa-searching',
      title: 'Binary Search & Variants',
      description: 'Apply binary search beyond sorted arrays — search on answer spaces and rotated arrays.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Classic Binary Search (5 minutes)',
          content: 'O(log n) on a sorted array. Maintain [lo, hi], compute mid, narrow based on comparison. Key detail: use (lo + hi) >>> 1 to avoid integer overflow. Works on any monotonic condition, not just sorted arrays.',
          code: `function binarySearch(arr: number[], target: number): number {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] === target) return mid;
    arr[mid] < target ? (lo = mid + 1) : (hi = mid - 1);
  }
  return -1;
}`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: First & Last Occurrence (5 minutes)',
          content: 'Find first occurrence: when found, keep searching left (hi = mid - 1) and record result. Find last occurrence: when found, keep searching right (lo = mid + 1). Upper/lower bound variants are used in many problems like counting occurrences in sorted arrays.',
          code: `function firstOccurrence(arr: number[], target: number): number {
  let lo = 0, hi = arr.length - 1, result = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] === target) { result = mid; hi = mid - 1; }
    else if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return result;
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Search in Rotated Array (8 minutes)',
          content: 'A rotated sorted array has two sorted halves. Determine which half is sorted by comparing nums[lo] with nums[mid]. Check if target lies in the sorted half; if so, search there, otherwise search the other half.',
          code: `function searchRotated(nums: number[], target: number): number {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {
      nums[lo] <= target && target < nums[mid] ? (hi = mid - 1) : (lo = mid + 1);
    } else {
      nums[mid] < target && target <= nums[hi] ? (lo = mid + 1) : (hi = mid - 1);
    }
  }
  return -1;
}`,
          language: 'typescript',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Binary Search on Answer Space (5 minutes)',
          content: 'When the answer is monotonic (if X works, then X+1 also works), binary search the answer itself. Define lo = min possible answer, hi = max possible answer. Check if mid satisfies the condition. Examples: minimum capacity to ship packages in D days, Koko eating bananas, split array largest sum.',
          tip: 'The key insight: binary search works on ANY monotonic function, not just sorted arrays. If you can define a feasibility check, you can binary search the answer.',
        },
      ],
    },
    {
      id: 'dsa-recursion',
      title: 'Recursion & Backtracking',
      description: 'Generate permutations, combinations, and solve constraint-satisfaction problems.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Recursion Fundamentals (5 minutes)',
          content: 'Every recursive function needs a base case to stop and a recursive case to progress. The call stack stores each invocation — deep recursion risks stack overflow. Think of recursion as delegating the same problem with a smaller input. Trace through simple examples (factorial, fibonacci) to build intuition.',
          tip: 'If you can\'t explain the base case and recursive case in one sentence each, you don\'t understand the recursion well enough.',
        },
        {
          emoji: '📦',
          title: 'Step 2: Permutations & Combinations (10 minutes)',
          content: 'Permutations: arrange all elements in every possible order — n! results. Use a "choose, explore, un-choose" pattern with a remaining set. Combinations: choose k elements from n — C(n,k) results. Use an index to avoid revisiting earlier elements.',
          code: `// Generate all permutations
function permute(nums: number[]): number[][] {
  const result: number[][] = [];
  function backtrack(path: number[], remaining: Set<number>) {
    if (path.length === nums.length) { result.push([...path]); return; }
    for (const num of remaining) {
      path.push(num);
      remaining.delete(num);
      backtrack(path, remaining);
      remaining.add(num);
      path.pop();
    }
  }
  backtrack([], new Set(nums));
  return result;
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Backtracking Template (8 minutes)',
          content: 'Backtracking = recursion + pruning. At each step: 1) Choose — make a decision. 2) Explore — recurse with the decision. 3) Un-choose — undo the decision (backtrack). Prune branches early when constraints are violated to dramatically reduce search space.',
          code: `// N-Queens: count solutions
function totalNQueens(n: number): number {
  let count = 0;
  const cols = new Set<number>(), diag1 = new Set<number>(), diag2 = new Set<number>();
  function place(row: number) {
    if (row === n) { count++; return; }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;
      cols.add(col); diag1.add(row - col); diag2.add(row + col);
      place(row + 1);
      cols.delete(col); diag1.delete(row - col); diag2.delete(row + col);
    }
  }
  place(0);
  return count;
}`,
          language: 'typescript',
        },
        {
          emoji: '💡',
          title: 'Step 4: Sudoku & Constraint Satisfaction (5 minutes)',
          content: 'Sudoku solver: try digits 1-9 in each empty cell, backtrack when a placement violates row/column/box rules. This is the general pattern for constraint-satisfaction problems: try all options, validate, recurse, undo if invalid. Other examples: word search in grid, palindrome partitioning, generating valid parentheses.',
          tip: 'Backtracking problems have exponential time complexity — pruning is what makes them practical. Always add constraints checks as early as possible.',
        },
      ],
    },
    {
      id: 'dsa-greedy',
      title: 'Greedy Algorithms',
      description: 'Make locally optimal choices that lead to globally optimal solutions.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Greedy Choice Property (5 minutes)',
          content: 'A greedy algorithm makes the locally optimal choice at each step, hoping to find the global optimum. It works when the problem has the greedy choice property (local optimum leads to global) and optimal substructure (optimal solution contains optimal solutions to subproblems). Not all problems are greedy — verify before applying!',
          tip: 'If a greedy approach seems to work, try to find a counterexample. If you can\'t, it\'s likely correct.',
        },
        {
          emoji: '📦',
          title: 'Step 2: Interval Scheduling (8 minutes)',
          content: 'Sort intervals by end time and greedily pick non-overlapping intervals. This gives the maximum number of non-overlapping intervals. Variant: minimum number of intervals to remove for no overlap = total - max non-overlapping.',
          code: `function maxNonOverlapping(intervals: [number, number][]): number {
  intervals.sort((a, b) => a[1] - b[1]); // sort by end time
  let count = 0;
  let lastEnd = -Infinity;
  for (const [start, end] of intervals) {
    if (start >= lastEnd) {
      count++;
      lastEnd = end;
    }
  }
  return count;
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Fractional Knapsack & Activity Selection (8 minutes)',
          content: 'Fractional knapsack: sort items by value/weight ratio, take as much of the best ratio item as possible. Unlike 0/1 knapsack (which needs DP), fractional knapsack is greedy. Activity selection: pick the activity that finishes earliest, then repeat — equivalent to interval scheduling.',
          code: `function fractionalKnapsack(
  items: { weight: number; value: number }[], capacity: number
): number {
  items.sort((a, b) => b.value / b.weight - a.value / a.weight);
  let total = 0;
  for (const item of items) {
    if (capacity <= 0) break;
    const take = Math.min(item.weight, capacity);
    total += take * (item.value / item.weight);
    capacity -= take;
  }
  return total;
}`,
          language: 'typescript',
        },
        {
          emoji: '💡',
          title: 'Step 4: Huffman Coding & Other Greedy Problems (5 minutes)',
          content: 'Huffman coding builds an optimal prefix-free code using a min-heap of frequencies — always merge the two lowest frequency nodes. Other greedy problems: jump game, gas station, assign cookies, task scheduler. The key is recognizing that a local decision doesn\'t need to be revisited.',
          tip: 'Greedy vs DP: if you need to consider all subproblems (overlapping), use DP. If a single local choice at each step suffices, use greedy.',
        },
      ],
    },
    {
      id: 'dsa-advanced',
      title: 'Advanced Structures',
      description: 'Level up with heaps, tries, union-find, and segment trees.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Heaps & Priority Queues (8 minutes)',
          content: 'Min-heap: parent <= children — O(log n) insert/extract-min, O(1) peek-min. Max-heap: parent >= children. Priority queue is the abstract interface backed by a heap. Used in Dijkstra\'s algorithm, top-K problems, median finding (two heaps), and task scheduling.',
          tip: 'JavaScript has no built-in heap. In interviews, mention you\'d use a heap and either implement a simple one or use a library.',
        },
        {
          emoji: '📦',
          title: 'Step 2: Trie (Prefix Tree) (8 minutes)',
          content: 'A trie stores strings character by character in a tree. Each node represents a prefix. Efficient for autocomplete, spell check, prefix matching, and word search. Insert/search are O(length of word). Space can be optimized with compressed tries.',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Union-Find (Disjoint Set) (10 minutes)',
          content: 'Union-Find tracks connected components with near O(1) operations using path compression and union by rank. find(x) returns the root of x\'s component. union(a, b) merges two components. Used in Kruskal\'s MST, cycle detection in undirected graphs, and connectivity problems.',
          code: `class UnionFind {
  parent: number[];
  rank: number[];
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = new Array(n).fill(0);
  }
  find(x: number): number {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }
  union(a: number, b: number): boolean {
    const ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false;
    if (this.rank[ra] < this.rank[rb]) this.parent[ra] = rb;
    else if (this.rank[ra] > this.rank[rb]) this.parent[rb] = ra;
    else { this.parent[rb] = ra; this.rank[ra]++; }
    return true;
  }
  connected(a: number, b: number): boolean {
    return this.find(a) === this.find(b);
  }
}`,
          language: 'typescript',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Segment Trees & Monotonic Structures (5 minutes)',
          content: 'Segment tree: range queries (sum, min, max) and point updates in O(log n). Built on an array, each node covers a range. Monotonic stack/queue: maintain sorted order for sliding window min/max, next greater/smaller element problems. These are advanced but appear in hard interview problems.',
          tip: 'For most interviews, knowing when to use these structures is more important than implementing them from scratch.',
        },
      ],
    },
    {
      id: 'dsa-patterns',
      title: 'Common Interview Patterns',
      description: 'Recognize and apply reusable templates that appear across hundreds of problems.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Sliding Window & Two Pointer Templates (8 minutes)',
          content: 'Sliding window: expand right, shrink left when constraint violated — O(n). Template: for each right, add to window; while constraint broken, remove left and advance left; update answer. Two pointer: converge from both ends or advance based on condition — O(n). These two patterns solve 30%+ of array/string problems.',
          code: `// Sliding window: longest substring with at most k distinct chars
function longestWithKDistinct(s: string, k: number): number {
  const freq = new Map<string, number>();
  let left = 0, maxLen = 0;
  for (let right = 0; right < s.length; right++) {
    freq.set(s[right], (freq.get(s[right]) ?? 0) + 1);
    while (freq.size > k) {
      const c = s[left];
      freq.set(c, freq.get(c)! - 1);
      if (freq.get(c) === 0) freq.delete(c);
      left++;
    }
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: BFS & DFS Templates (5 minutes)',
          content: 'BFS template: queue + visited set + level tracking. Use for shortest path, level-order, minimum steps. DFS template: recursion or stack + visited set + path tracking. Use for connected components, cycle detection, topological sort, backtracking.',
        },
        {
          emoji: '🔧',
          title: 'Step 3: DP & Binary Search Templates (5 minutes)',
          content: 'DP framework: define state → find recurrence → set base case → compute order. Binary search template: define lo/hi → check condition → narrow search space. Both patterns have well-defined templates you should memorize.',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Backtracking & Two Pointer on Container (8 minutes)',
          content: 'Backtracking template: choose → explore → un-choose, prune invalid branches. Works for permutations, combinations, constraint-satisfaction. Two pointer on container: converge from both ends, move the shorter side inward.',
          code: `// Two pointer: container with most water
function maxArea(height: number[]): number {
  let left = 0, right = height.length - 1, best = 0;
  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    best = Math.max(best, area);
    height[left] < height[right] ? left++ : right--;
  }
  return best;
}`,
          language: 'typescript',
        },
        {
          emoji: '🎯',
          title: 'Step 5: Pattern Recognition Strategy (3 minutes)',
          content: 'When you see a new problem: 1) Is input sorted? → Binary search or two pointers. 2) Subarray/substring with constraint? → Sliding window. 3) Shortest path/minimum steps? → BFS. 4) All combinations/permutations? → Backtracking. 5) Overlapping subproblems? → DP. 6) Connected components? → Union-Find or DFS. Practice mapping problems to patterns — this is the #1 interview skill.',
          tip: 'Solve 3-5 problems per pattern rather than 100 random problems. Pattern recognition beats volume.',
        },
      ],
    },
  ],
  videos: [
    { id: 'dsa-v1', title: 'Complete DSA Course in Hindi', youtubeId: 'WQoB2z67hvY', duration: '12:30:00', channel: 'Love Babbar' },
    { id: 'dsa-v2', title: 'Strivers A2Z DSA Course - Full Playlist Intro', youtubeId: '0bHoB32fuj0', duration: '15:20', channel: 'takeUforward' },
    { id: 'dsa-v3', title: 'Data Structures and Algorithms Full Course in Hindi', youtubeId: '5AOn4z2CA8Y', duration: '10:15:00', channel: 'Apna College' },
    { id: 'dsa-v4', title: 'DSA in Java Full Course Hindi', youtubeId: 'rZ41y93P2Qo', duration: '13:00:00', channel: 'Kunal Kushwaha' },
    { id: 'dsa-v5', title: 'Data Structures and Algorithms Course in Hindi', youtubeId: '5_5oE5lgrhw', duration: '8:45:00', channel: 'CodeWithHarry' },
  ],
  notes: [
    {
      id: 'dsa-n1',
      title: 'Big-O Complexity Cheat Sheet',
      category: 'Complexity',
      content: `Big-O notation describes how an algorithm's runtime or space grows relative to input size n.

## Common Complexities (fastest to slowest)

| Notation    | Name         | Example                        |
|-------------|--------------|--------------------------------|
| O(1)        | Constant     | Array index access             |
| O(log n)    | Logarithmic  | Binary search                  |
| O(n)        | Linear       | Single loop over array         |
| O(n log n)  | Linearithmic | Merge sort, quick sort (avg)   |
| O(n\u00B2)       | Quadratic    | Nested loops (brute force)     |
| O(2^n)      | Exponential  | Recursive Fibonacci (naive)    |
| O(n!)       | Factorial    | Generating all permutations    |

## Rules for Analysis

1. **Drop constants**: O(2n) \u2192 O(n)
2. **Drop lower-order terms**: O(n\u00B2 + n) \u2192 O(n\u00B2)
3. **Multiply nested loops**: a loop inside a loop \u2192 O(n \u00D7 m)
4. **Sequential steps add**: O(n) + O(m) = O(n + m)

## Space Complexity Tips

- Count only *extra* memory, not the input itself.
- Recursive calls add O(depth) to the call stack.
- An n\u00D7n matrix uses O(n\u00B2) space.

\`\`\`typescript
// O(n) time, O(1) space
function findMax(arr: number[]): number {
  let max = -Infinity;
  for (const n of arr) if (n > max) max = n;
  return max;
}

// O(n) time, O(n) space
function buildFrequencyMap(arr: number[]): Map<number, number> {
  const map = new Map<number, number>();
  for (const n of arr) map.set(n, (map.get(n) ?? 0) + 1);
  return map;
}
\`\`\``,
    },
    {
      id: 'dsa-n2',
      title: 'Sliding Window Pattern',
      category: 'Patterns',
      content: `The sliding window technique maintains a window [left, right] that expands and shrinks over an array or string. It converts brute-force O(n\u00B2) solutions to O(n).

## When to Use

- Find longest/shortest substring with a constraint
- Maximum sum subarray of size k
- Count subarrays meeting a condition

## Template

\`\`\`typescript
function slidingWindow(arr: number[], condition: (window: number[]) => boolean): number {
  let left = 0;
  let best = 0;

  for (let right = 0; right < arr.length; right++) {
    // 1. Expand: add arr[right] to window state

    // 2. Shrink: while window violates constraint
    while (!condition(arr.slice(left, right + 1))) {
      // remove arr[left] from window state
      left++;
    }

    // 3. Update answer
    best = Math.max(best, right - left + 1);
  }

  return best;
}
\`\`\`

## Example: Maximum Sum Subarray of Size K

\`\`\`typescript
function maxSumSubarray(arr: number[], k: number): number {
  let windowSum = 0;
  let maxSum = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    windowSum += arr[i];
    if (i >= k) windowSum -= arr[i - k];
    if (i >= k - 1) maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}
\`\`\`

## Key Points

- Fixed-size window: just slide both pointers together.
- Variable-size window: expand right, shrink left when constraint breaks.
- Use a Map or Set to track window contents efficiently.`,
    },
    {
      id: 'dsa-n3',
      title: 'Two Pointer Technique',
      category: 'Patterns',
      content: `Two pointers use two indices to traverse a data structure, reducing time complexity by avoiding nested loops.

## Variants

### 1. Opposite Direction (converging)
Start one pointer at the beginning and another at the end. Move them toward each other.

\`\`\`typescript
// Two Sum on a sorted array
function twoSumSorted(arr: number[], target: number): [number, number] {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) return [left, right];
    sum < target ? left++ : right--;
  }
  return [-1, -1];
}
\`\`\`

### 2. Same Direction (fast/slow)
Both pointers start at the beginning. One moves faster to detect patterns.

\`\`\`typescript
// Remove duplicates in-place from sorted array
function removeDuplicates(nums: number[]): number {
  if (nums.length === 0) return 0;
  let slow = 0;
  for (let fast = 1; fast < nums.length; fast++) {
    if (nums[fast] !== nums[slow]) {
      slow++;
      nums[slow] = nums[fast];
    }
  }
  return slow + 1;
}
\`\`\`

### 3. Separate Arrays
Use one pointer per array to merge or compare.

\`\`\`typescript
// Merge two sorted arrays
function mergeSorted(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    a[i] <= b[j] ? result.push(a[i++]) : result.push(b[j++]);
  }
  return result.concat(a.slice(i), b.slice(j));
}
\`\`\`

## When to Use
- Sorted arrays or linked lists
- Palindrome checks
- Partitioning problems
- Any problem where brute force uses two nested loops over the same array`,
    },
    {
      id: 'dsa-n4',
      title: 'DFS & BFS Templates',
      category: 'Graphs & Trees',
      content: `Depth-First Search and Breadth-First Search are the two fundamental graph/tree traversal strategies.

## BFS Template (Shortest Path / Level-Order)

\`\`\`typescript
function bfs(graph: Map<number, number[]>, start: number): number[] {
  const visited = new Set<number>([start]);
  const queue: number[] = [start];
  const order: number[] = [];

  while (queue.length) {
    const node = queue.shift()!;
    order.push(node);
    for (const neighbor of graph.get(node) ?? []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return order;
}
\`\`\`

**Use BFS when:** shortest path in unweighted graph, level-order traversal, minimum steps.

## DFS Template (Recursive)

\`\`\`typescript
function dfs(graph: Map<number, number[]>, start: number): number[] {
  const visited = new Set<number>();
  const order: number[] = [];

  function explore(node: number) {
    visited.add(node);
    order.push(node);
    for (const neighbor of graph.get(node) ?? []) {
      if (!visited.has(neighbor)) explore(neighbor);
    }
  }

  explore(start);
  return order;
}
\`\`\`

## DFS Template (Iterative with Stack)

\`\`\`typescript
function dfsIterative(graph: Map<number, number[]>, start: number): number[] {
  const visited = new Set<number>();
  const stack: number[] = [start];
  const order: number[] = [];

  while (stack.length) {
    const node = stack.pop()!;
    if (visited.has(node)) continue;
    visited.add(node);
    order.push(node);
    for (const neighbor of graph.get(node) ?? []) {
      if (!visited.has(neighbor)) stack.push(neighbor);
    }
  }
  return order;
}
\`\`\`

**Use DFS when:** detecting cycles, topological sort, connected components, path existence, backtracking.

## BFS vs DFS Summary

| Feature        | BFS              | DFS              |
|---------------|------------------|------------------|
| Data structure | Queue            | Stack / Recursion|
| Shortest path  | Yes (unweighted) | No               |
| Space          | O(width)         | O(depth)         |
| Use case       | Level order, min steps | Paths, cycles, topo sort |`,
    },
    {
      id: 'dsa-n5',
      title: 'DP Problem-Solving Framework',
      category: 'Dynamic Programming',
      content: `A systematic approach to solving Dynamic Programming problems in interviews.

## 5-Step Framework

### Step 1: Identify DP
The problem has **overlapping subproblems** and **optimal substructure**. Ask: "Can I express the answer in terms of answers to smaller instances?"

### Step 2: Define the State
Choose what \`dp[i]\` (or \`dp[i][j]\`) represents. Be precise.

Example: \`dp[i]\` = minimum coins needed to make amount \`i\`.

### Step 3: Write the Recurrence
Express \`dp[i]\` in terms of previously computed states.

\`\`\`
dp[amount] = min(dp[amount - coin] + 1) for each coin
\`\`\`

### Step 4: Set Base Cases
\`\`\`
dp[0] = 0   (0 coins needed for amount 0)
dp[i] = Infinity for all other i initially
\`\`\`

### Step 5: Determine Computation Order
Bottom-up: compute from smallest subproblem to largest.

## Full Example: Coin Change

\`\`\`typescript
function coinChange(coins: number[], amount: number): number {
  // State: dp[i] = min coins for amount i
  const dp = new Array(amount + 1).fill(Infinity);
  // Base case
  dp[0] = 0;
  // Fill bottom-up
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a && dp[a - coin] + 1 < dp[a]) {
        dp[a] = dp[a - coin] + 1;
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
\`\`\`

## Top-Down (Memoization) Alternative

\`\`\`typescript
function coinChangeMemo(coins: number[], amount: number): number {
  const memo = new Map<number, number>();
  function dp(rem: number): number {
    if (rem === 0) return 0;
    if (rem < 0) return Infinity;
    if (memo.has(rem)) return memo.get(rem)!;
    let best = Infinity;
    for (const coin of coins) {
      best = Math.min(best, dp(rem - coin) + 1);
    }
    memo.set(rem, best);
    return best;
  }
  const result = dp(amount);
  return result === Infinity ? -1 : result;
}
\`\`\`

## Space Optimization
If \`dp[i]\` only depends on \`dp[i-1]\` (previous row in 2D), keep only two rows or a single array. This reduces O(n\u00B2) space to O(n).

## Common DP Patterns
- **0/1 Knapsack**: include or exclude each item
- **Unbounded Knapsack**: can reuse items (coin change)
- **LCS/LIS**: subsequence problems on strings or arrays
- **Grid traversal**: count paths, minimum cost path
- **Interval DP**: matrix chain multiplication, burst balloons`,
    },
  ],
  questions: [
    {
      id: 'dsa-q1',
      question: 'When should you use BFS instead of DFS, and vice versa?',
      answer: 'Use BFS when you need the shortest path in an unweighted graph because it checks all nearby nodes first. Use DFS when you need to explore all possible paths or detect cycles. BFS uses more memory for wide graphs, while DFS uses more memory for deep graphs.',
      difficulty: 'easy',
    },
    {
      id: 'dsa-q2',
      question: 'How does Floyd\'s cycle detection algorithm work, and how do you find the start of the cycle?',
      answer: 'Use two pointers: a slow one (1 step at a time) and a fast one (2 steps). If there is a cycle, they will eventually meet. To find where the cycle starts, reset one pointer to the beginning and move both one step at a time. Where they meet again is the start of the cycle.',
      difficulty: 'medium',
    },
    {
      id: 'dsa-q3',
      question: 'Compare top-down (memoization) and bottom-up (tabulation) dynamic programming. When would you prefer one over the other?',
      answer: 'Top-down solves the problem recursively and saves results to avoid repeat work. Bottom-up builds answers from the smallest subproblems first using loops. Top-down is easier to write but can hit stack limits. Bottom-up is usually faster and uses less memory. Pick top-down for simpler code, bottom-up for better performance.',
      difficulty: 'medium',
    },
    {
      id: 'dsa-q4',
      question: 'What are the time and space complexities of merge sort, quick sort, and heap sort? Which is stable?',
      answer: 'Merge sort is O(n log n) always, uses O(n) extra space, and is stable (keeps equal elements in order). Quick sort is O(n log n) on average but O(n²) worst case, and is not stable. Heap sort is O(n log n) always with O(1) extra space, but is not stable. Only merge sort is stable.',
      difficulty: 'easy',
    },
    {
      id: 'dsa-q5',
      question: 'Explain how hash tables handle collisions. What are the trade-offs between chaining and open addressing?',
      answer: 'When two keys land in the same bucket, that is a collision. Chaining puts all colliding items in a linked list at that bucket. Open addressing looks for the next empty slot in the array. Chaining is simpler and handles lots of data well. Open addressing is faster for lookups because data is stored in one continuous block of memory.',
      difficulty: 'medium',
    },
    {
      id: 'dsa-q6',
      question: 'What is a monotonic stack, and what types of problems does it solve? Walk through an example.',
      answer: 'A monotonic stack keeps its elements in sorted order (all increasing or all decreasing). When you add a new element, you pop anything that breaks the order. It is great for problems like "find the next greater element" for each item in an array. Since each element is pushed and popped at most once, it runs in O(n) time.',
      difficulty: 'hard',
    },
    {
      id: 'dsa-q7',
      question: 'Compare a min-heap (priority queue) with a balanced BST. When would you choose one over the other?',
      answer: 'A min-heap quickly gives you the smallest element in O(1) and lets you add or remove it in O(log n), but searching for other elements is slow. A balanced BST is O(log n) for insert, delete, and search, plus it keeps everything sorted. Use a heap when you only need the min or max. Use a BST when you need to search, sort, or do range queries.',
      difficulty: 'hard',
    },
    {
      id: 'dsa-q8',
      question: 'What is Big-O notation?',
      answer: 'Big-O notation describes how the running time or memory usage of an algorithm grows as the input gets larger. For example, O(n) means the time grows linearly with input size. It helps you compare algorithms and pick the most efficient one.',
      difficulty: 'easy',
    },
    {
      id: 'dsa-q9',
      question: 'What is the difference between an array and a linked list?',
      answer: 'An array stores elements in a continuous block of memory, so you can access any element instantly by index (O(1)). A linked list stores elements as separate nodes connected by pointers, so accessing an element takes O(n) but inserting or deleting at the beginning is O(1). Arrays are better for random access; linked lists are better for frequent insertions and deletions.',
      difficulty: 'easy',
    },
    {
      id: 'dsa-q10',
      question: 'What is a stack and where is it used?',
      answer: 'A stack is a data structure where the last item added is the first one removed (Last In, First Out). Think of a stack of plates. It is used in undo/redo features, function call tracking, and expression evaluation like checking balanced parentheses.',
      difficulty: 'easy',
    },
    {
      id: 'dsa-q11',
      question: 'What is a queue and where is it used?',
      answer: 'A queue is a data structure where the first item added is the first one removed (First In, First Out). Think of a line at a store. It is used in task scheduling, print job management, and BFS graph traversal.',
      difficulty: 'easy',
    },
    {
      id: 'dsa-q12',
      question: 'What is a binary search tree?',
      answer: 'A binary search tree (BST) is a tree where each node has at most two children. The left child is always smaller and the right child is always larger than the parent. This makes searching, inserting, and deleting O(log n) on average because you can eliminate half the tree at each step.',
      difficulty: 'easy',
    },
    {
      id: 'dsa-q13',
      question: 'What is a hash map and how does it work?',
      answer: 'A hash map stores key-value pairs. It uses a hash function to convert the key into an index in an array, so lookups, inserts, and deletes are O(1) on average. If two keys get the same index (a collision), it handles it using chaining or open addressing.',
      difficulty: 'easy',
    },
    {
      id: 'dsa-q14',
      question: 'What is recursion? Give a simple example.',
      answer: 'Recursion is when a function calls itself to solve a smaller version of the same problem. Every recursive function needs a base case to stop. For example, factorial: factorial(n) = n * factorial(n-1), with base case factorial(1) = 1.',
      difficulty: 'easy',
    },
    {
      id: 'dsa-q15',
      question: 'What is binary search and when can you use it?',
      answer: 'Binary search finds a target value in a sorted array by repeatedly checking the middle element and eliminating half the array. It runs in O(log n) time. You can only use it when the data is sorted or when you can define a condition that splits the search space in half.',
      difficulty: 'easy',
    },
    {
      id: 'dsa-q16',
      question: 'What is dynamic programming in simple terms?',
      answer: 'Dynamic programming (DP) solves complex problems by breaking them into smaller overlapping subproblems and saving the results so you do not solve the same subproblem twice. A classic example is the Fibonacci sequence: instead of recalculating fib(3) many times, you store it once and reuse it. DP works when a problem has overlapping subproblems and optimal substructure.',
      difficulty: 'medium',
    },
    {
      id: 'dsa-q17',
      question: 'What is the sliding window technique?',
      answer: 'The sliding window technique uses two pointers to define a "window" over an array or string. You expand or shrink the window as you move through the data, keeping track of what is inside. It is useful for problems like finding the longest substring without repeating characters or the maximum sum of a subarray of size k. It turns brute-force O(n²) solutions into O(n).',
      difficulty: 'medium',
    },
    {
      id: 'dsa-q18',
      question: 'What is the two pointer technique?',
      answer: 'The two pointer technique uses two pointers that move through an array, often from opposite ends toward the middle. It is commonly used on sorted arrays for problems like finding two numbers that add up to a target, removing duplicates, or reversing a string. It typically reduces time complexity from O(n²) to O(n).',
      difficulty: 'medium',
    },
    {
      id: 'dsa-q19',
      question: 'What is a graph and how do you represent it?',
      answer: 'A graph is a set of nodes (vertices) connected by edges. It can be directed (one-way edges) or undirected (two-way edges). The two main ways to represent a graph are an adjacency list (each node stores a list of its neighbors) and an adjacency matrix (a 2D grid where a 1 means an edge exists). Adjacency lists use less memory for sparse graphs; matrices are better for dense graphs.',
      difficulty: 'medium',
    },
    {
      id: 'dsa-q20',
      question: 'What is backtracking? Give an example.',
      answer: 'Backtracking is a technique where you try building a solution step by step and undo (backtrack) whenever you reach a dead end. It explores all possibilities but prunes paths that cannot lead to a valid solution. A classic example is solving a Sudoku puzzle: you place a number, check if it is valid, and if not, you remove it and try the next number. It is also used in problems like generating permutations and the N-Queens problem.',
      difficulty: 'hard',
    },
  ],
};
