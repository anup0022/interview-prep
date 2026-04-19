import { Topic, MockQuestion } from '../types';
import { typescriptTopic } from './topicData/typescript';
import { testingTopic } from './topicData/testing';
import { dsaTopic } from './topicData/dsa';
import { systemDesignTopic } from './topicData/systemDesign';
import { backendTopic } from './topicData/backend';
import { cloudTopic } from './topicData/cloud';
import { reactjsTopic } from './topicData/reactjs';
import { phpTopic } from './topicData/php';

export const topics: Topic[] = [
  typescriptTopic,
  testingTopic,
  dsaTopic,
  systemDesignTopic,
  backendTopic,
  cloudTopic,
  reactjsTopic,
  phpTopic,
];

export const mockQuestions: MockQuestion[] = [
  {
    id: 'mock-1',
    title: 'Two Sum',
    description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers that add up to target.\n\nYou may assume each input has exactly one solution, and you may not use the same element twice.\n\nExample:\n- Input: nums = [2,7,11,15], target = 9\n- Output: [0,1] (because nums[0] + nums[1] = 2 + 7 = 9)',
    difficulty: 'easy',
    topic: 'DSA',
    starterCode: `function twoSum(nums: number[], target: number): number[] {
  // Your solution here
  
}

// Test your solution:
// twoSum([2, 7, 11, 15], 9) should return [0, 1]`,
    testCases: [
      { input: '[2,7,11,15], 9', expectedOutput: '[0,1]', description: 'Basic case' },
      { input: '[3,2,4], 6', expectedOutput: '[1,2]', description: 'Non-adjacent elements' },
      { input: '[3,3], 6', expectedOutput: '[0,1]', description: 'Duplicate values' },
    ],
    hints: ['Try using a hash map to store seen values', 'For each number, check if (target - number) exists in the map'],
    solution: `function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement)!, i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
  },
  {
    id: 'mock-2',
    title: 'Valid Parentheses',
    description: 'Given a string `s` containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid.\n\nA string is valid if:\n- Open brackets are closed by the same type.\n- Open brackets are closed in the correct order.\n- Every close bracket has a corresponding open bracket.\n\nExample:\n- Input: s = "()[]{}"\n- Output: true',
    difficulty: 'easy',
    topic: 'DSA',
    starterCode: `function isValid(s: string): boolean {
  // Your solution here
  
}

// Test: isValid("()[]{}") should return true`,
    testCases: [
      { input: '"()"', expectedOutput: 'true', description: 'Simple pair' },
      { input: '"()[]\\{\\}"', expectedOutput: 'true', description: 'Multiple types' },
      { input: '"(]"', expectedOutput: 'false', description: 'Mismatched brackets' },
      { input: '"([)]"', expectedOutput: 'false', description: 'Wrong order' },
    ],
    hints: ['Use a stack data structure', 'Push opening brackets, pop and compare for closing brackets'],
    solution: `function isValid(s: string): boolean {
  const stack: string[] = [];
  const map: Record<string, string> = { ')': '(', '}': '{', ']': '[' };
  for (const char of s) {
    if ('({['.includes(char)) {
      stack.push(char);
    } else {
      if (stack.pop() !== map[char]) return false;
    }
  }
  return stack.length === 0;
}`,
  },
  {
    id: 'mock-3',
    title: 'Reverse a Linked List',
    description: 'Given the head of a singly linked list, reverse the list and return the reversed list.\n\nExample:\n- Input: 1 -> 2 -> 3 -> 4 -> 5\n- Output: 5 -> 4 -> 3 -> 2 -> 1',
    difficulty: 'easy',
    topic: 'DSA',
    starterCode: `interface ListNode {
  val: number;
  next: ListNode | null;
}

function reverseList(head: ListNode | null): ListNode | null {
  // Your solution here
  
}`,
    testCases: [
      { input: '[1,2,3,4,5]', expectedOutput: '[5,4,3,2,1]', description: 'Standard list' },
      { input: '[1,2]', expectedOutput: '[2,1]', description: 'Two elements' },
      { input: '[]', expectedOutput: '[]', description: 'Empty list' },
    ],
    hints: ['Track three pointers: prev, current, next', 'Iteratively reverse the pointers'],
    solution: `function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null;
  let current = head;
  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  return prev;
}`,
  },
  {
    id: 'mock-4',
    title: 'Debounce Function',
    description: 'Implement a debounce function that delays invoking `func` until after `wait` milliseconds have elapsed since the last time it was invoked.\n\nThe debounced function should:\n- Delay execution by `wait` ms after the last call\n- Cancel previous pending execution on new calls\n- Return a function with the same signature',
    difficulty: 'medium',
    topic: 'TypeScript',
    starterCode: `function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  // Your solution here
  
}

// Usage:
// const debouncedSearch = debounce((query: string) => {
//   console.log('Searching:', query);
// }, 300);`,
    testCases: [
      { input: 'call 3 times rapidly, wait 300ms', expectedOutput: 'function called once', description: 'Multiple rapid calls' },
      { input: 'call once, wait 300ms', expectedOutput: 'function called once', description: 'Single call' },
    ],
    hints: ['Use setTimeout and clearTimeout', 'Store the timer ID in a closure'],
    solution: `function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return function(...args: Parameters<T>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), wait);
  };
}`,
  },
  {
    id: 'mock-5',
    title: 'LRU Cache',
    description: 'Design a data structure that follows the Least Recently Used (LRU) cache eviction policy.\n\nImplement the LRUCache class:\n- `constructor(capacity)` - Initialize with positive capacity\n- `get(key)` - Return value if key exists, else -1\n- `put(key, value)` - Update/insert. Evict least recently used if at capacity.\n\nBoth operations must run in O(1) time.',
    difficulty: 'hard',
    topic: 'DSA',
    starterCode: `class LRUCache {
  constructor(capacity: number) {
    // Your solution here
  }

  get(key: number): number {
    // Your solution here
    return -1;
  }

  put(key: number, value: number): void {
    // Your solution here
  }
}

// const cache = new LRUCache(2);
// cache.put(1, 1); cache.put(2, 2);
// cache.get(1);    // returns 1
// cache.put(3, 3); // evicts key 2
// cache.get(2);    // returns -1`,
    testCases: [
      { input: 'put(1,1), put(2,2), get(1)', expectedOutput: '1', description: 'Get existing key' },
      { input: 'put(1,1), put(2,2), put(3,3), get(2)', expectedOutput: '-1', description: 'Eviction of LRU' },
      { input: 'put(1,1), put(2,2), get(1), put(3,3), get(2)', expectedOutput: '-1', description: 'Access updates recency' },
    ],
    hints: ['Use a Map (which maintains insertion order in JS) or a doubly-linked list + hash map', 'Move accessed items to the "most recent" position'],
    solution: `class LRUCache {
  private capacity: number;
  private cache: Map<number, number>;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key: number): number {
    if (!this.cache.has(key)) return -1;
    const value = this.cache.get(key)!;
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  put(key: number, value: number): void {
    if (this.cache.has(key)) this.cache.delete(key);
    else if (this.cache.size >= this.capacity) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    this.cache.set(key, value);
  }
}`,
  },
  {
    id: 'mock-6',
    title: 'Express Middleware Chain',
    description: 'Implement a simplified Express-like middleware system.\n\nCreate a class `App` that:\n- Has a `use(middleware)` method to register middleware\n- Has a `handle(req, res)` method that runs all middleware in order\n- Each middleware receives `(req, res, next)` and must call `next()` to continue\n- If `next()` is not called, the chain stops',
    difficulty: 'medium',
    topic: 'Backend',
    starterCode: `type Req = { url: string; method: string; body?: any };
type Res = { statusCode: number; data: any; send: (data: any) => void };
type NextFn = () => void;
type Middleware = (req: Req, res: Res, next: NextFn) => void;

class App {
  // Your solution here
  
  use(middleware: Middleware): void {
    // Your solution here
  }

  handle(req: Req, res: Res): void {
    // Your solution here
  }
}`,
    testCases: [
      { input: 'register 2 middleware, handle request', expectedOutput: 'both middleware execute in order', description: 'Sequential execution' },
      { input: 'middleware without next()', expectedOutput: 'chain stops at that middleware', description: 'Chain stopping' },
    ],
    hints: ['Store middleware in an array', 'Create a recursive or iterative next() function that advances through the array'],
    solution: `class App {
  private middlewares: Middleware[] = [];

  use(middleware: Middleware): void {
    this.middlewares.push(middleware);
  }

  handle(req: Req, res: Res): void {
    let index = 0;
    const next = () => {
      if (index < this.middlewares.length) {
        const mw = this.middlewares[index++];
        mw(req, res, next);
      }
    };
    next();
  }
}`,
  },
];
