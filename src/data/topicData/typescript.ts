import { Topic } from '../../types';

export const typescriptTopic: Topic = {
  id: 'typescript',
  title: 'TypeScript',
  icon: 'TS',
  color: '#3178c6',
  accentColor: '#235a9e',
  description: 'Master TypeScript from basics to advanced type manipulation for production-grade applications.',
  subtopics: [
    {
      id: 'ts-getting-started',
      title: 'Getting Started & Installation',
      description: 'Set up TypeScript: npm install, tsconfig, ts-node, and IDE tooling',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Install TypeScript (5 minutes)',
          content: 'TypeScript needs to be installed via npm. You can install it globally or as a dev dependency in your project.\n\nGlobal install gives you the `tsc` command everywhere.\nLocal install keeps your project self-contained.',
          code: `// Global install
npm install -g typescript

// Local install (recommended)
npm init -y
npm install -D typescript ts-node

// Verify installation
npx tsc --version`,
          language: 'typescript',
          tip: 'Always prefer local installation so every team member uses the same TypeScript version.',
        },
        {
          emoji: '📦',
          title: 'Step 2: Create tsconfig.json (5 minutes)',
          content: 'The tsconfig.json file controls how TypeScript compiles your code. Run tsc --init to generate one with all options commented out.\n\nKey options: target (JS version), module (module system), strict (enable all strict checks), outDir (output folder).',
          code: `// Generate tsconfig.json
npx tsc --init

// Minimal tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"]
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Write & Run Your First .ts File (5 minutes)',
          content: 'Create a .ts file, add type annotations, compile it with tsc, and run the output JS. Or use ts-node to skip the compile step entirely.',
          code: `// src/hello.ts
function greet(name: string): string {
  return \`Hello, \${name}! Welcome to TypeScript.\`;
}

const message: string = greet('Developer');
console.log(message); // "Hello, Developer! Welcome to TypeScript."

// Compile and run
// npx tsc              -> compiles all files per tsconfig
// node dist/hello.js   -> runs the output
// npx ts-node src/hello.ts -> compile + run in one step`,
          language: 'typescript',
          tip: 'Use ts-node for development and tsc for production builds.',
        },
        {
          emoji: '💡',
          title: 'Step 4: IDE Setup & Tips (3 minutes)',
          content: 'VS Code has built-in TypeScript support with IntelliSense, error highlighting, and auto-imports.\n\nRecommended extensions:\n- "Pretty TypeScript Errors" for readable error messages\n- "TypeScript Importer" for auto-imports\n\nUse .tsx extension for files containing JSX (React components).',
        },
      ],
    },
    {
      id: 'ts-core-concepts',
      title: 'Core Concepts',
      description: 'Static typing, type inference, structural typing, and transpilation',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Static Typing & Type Annotations (5 minutes)',
          content: 'TypeScript adds static types checked at compile time, then erased in the emitted JavaScript. Type annotations use colon syntax.\n\nTypeScript is a superset of JavaScript — any valid JS is valid TS.',
          code: `// Type annotations with colon syntax
let count: number = 42;
let username: string = 'Alice';
let isActive: boolean = true;

// Function parameter and return types
function add(a: number, b: number): number {
  return a + b;
}

// TypeScript catches errors at compile time
// add('hello', 5); // Error: Argument of type 'string' is not assignable to parameter of type 'number'`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: Type Inference (5 minutes)',
          content: 'TypeScript automatically determines types from context — you do not always need explicit annotations. The compiler is smart enough to infer types from assignments, return values, and expressions.',
          code: `// TypeScript infers types without annotations
let count = 42;          // inferred as number
let name = 'TypeScript'; // inferred as string
let items = [1, 2, 3];  // inferred as number[]

// Return type is inferred as number
function multiply(a: number, b: number) {
  return a * b;
}

// Contextual typing — callback parameter types are inferred
const nums = [1, 2, 3];
nums.map(n => n.toFixed(2)); // n is inferred as number`,
          language: 'typescript',
          tip: 'Let TypeScript infer when it can. Add explicit types for function parameters, public APIs, and complex return types.',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Structural Typing (5 minutes)',
          content: 'TypeScript uses structural typing (duck typing): if two types have the same shape, they are compatible regardless of their names. This is different from nominal typing used in Java or C#.',
          code: `// Structural typing — shape matters, not name
interface Point { x: number; y: number }
interface Coordinate { x: number; y: number }

const p: Point = { x: 1, y: 2 };
const c: Coordinate = p; // Works! Same shape = compatible

// Extra properties are allowed when assigning variables
const point3D = { x: 1, y: 2, z: 3 };
const p2: Point = point3D; // OK — has x and y`,
          language: 'typescript',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Strict Mode (3 minutes)',
          content: 'Enable strict: true in tsconfig for maximum type safety. It enables strictNullChecks, noImplicitAny, strictFunctionTypes, and more.\n\nWith strictNullChecks, null and undefined are separate types — you must handle them explicitly.',
          code: `// With strictNullChecks enabled
function safeParse(json: string): unknown {
  return JSON.parse(json); // returns unknown — forces safe handling
}

// Must narrow before using unknown
const data = safeParse('{"name":"Alice"}');
if (typeof data === 'object' && data !== null && 'name' in data) {
  console.log((data as { name: string }).name);
}`,
          language: 'typescript',
          tip: 'Always start new projects with strict: true. It catches bugs early and makes refactoring safer.',
        },
      ],
    },
    {
      id: 'ts-essential-types',
      title: 'Essential Types',
      description: 'Primitives, arrays, tuples, enums, unions, any vs unknown, void, never',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Primitive Types (5 minutes)',
          content: 'TypeScript has 7 primitive types: string, number, boolean, null, undefined, symbol, and bigint. These are the building blocks of all TypeScript types.',
          code: `let str: string = 'hello';
let num: number = 42;
let bool: boolean = true;
let big: bigint = 100n;
let sym: symbol = Symbol('id');
let nothing: null = null;
let notDefined: undefined = undefined;`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: Arrays, Tuples & Enums (5 minutes)',
          content: 'Arrays can be typed as number[] or Array<number>. Tuples are fixed-length arrays with specific types per index. Enums create named constants — use const enum for zero runtime cost.',
          code: `// Arrays
let nums: number[] = [1, 2, 3];
let strs: Array<string> = ['a', 'b'];

// Tuple — fixed length and types
let pair: [string, number] = ['age', 30];
// pair[0].toUpperCase(); // OK — knows it's string
// pair[1].toFixed(2);    // OK — knows it's number

// Enum
const enum Direction { Up, Down, Left, Right }
let dir: Direction = Direction.Up; // inlined as 0 at runtime

// String enum
enum Status { Active = 'ACTIVE', Inactive = 'INACTIVE' }`,
          language: 'typescript',
          tip: 'Prefer const enum over regular enum to avoid generating extra JavaScript code.',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Union & Literal Types (5 minutes)',
          content: 'Union types (string | number) allow a value to be one of several types. Literal types narrow to exact values, perfect for defining specific allowed values.',
          code: `// Union types
type StringOrNumber = string | number;
function format(val: StringOrNumber): string {
  if (typeof val === 'string') return val.toUpperCase();
  return val.toFixed(2);
}

// Literal types
type Status = 'loading' | 'success' | 'error';
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;

function showStatus(s: Status): string {
  return \`Current: \${s}\`;
}`,
          language: 'typescript',
        },
        {
          emoji: '🚀',
          title: 'Step 4: any vs unknown, void vs never (5 minutes)',
          content: 'any disables type checking entirely. unknown is the type-safe alternative — you must narrow before using it.\n\nvoid is for functions that return nothing. never is for functions that never return (throw or infinite loop) and for exhaustive checking.',
          code: `// any vs unknown
let a: any = 'hello';
a.anything(); // No error — dangerous!

let u: unknown = 'hello';
// u.anything(); // Error! Must narrow first
if (typeof u === 'string') {
  u.toUpperCase(); // OK after narrowing
}

// void — returns nothing
function log(msg: string): void {
  console.log(msg);
}

// never — exhaustive checking
type Shape = 'circle' | 'square';
function assertNever(x: never): never {
  throw new Error(\`Unexpected value: \${x}\`);
}
function getArea(shape: Shape): number {
  switch (shape) {
    case 'circle': return 10;
    case 'square': return 20;
    default: return assertNever(shape); // compile error if case missing
  }
}`,
          language: 'typescript',
          tip: 'Always prefer unknown over any. It forces you to check the type before using the value.',
        },
      ],
    },
    {
      id: 'ts-building-blocks',
      title: 'Key Building Blocks',
      description: 'Interfaces, type aliases, function types, classes, and generics intro',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Interfaces & Type Aliases (5 minutes)',
          content: 'Interfaces define object shapes and support declaration merging. Type aliases are more flexible — they support unions, intersections, tuples, and more.\n\nUse interface for objects and public APIs, type for everything else.',
          code: `// Interface with optional and readonly
interface User {
  readonly id: number;
  name: string;
  email?: string; // optional
}

// Declaration merging — interfaces auto-merge
interface User {
  age?: number; // merged with above!
}

// Type alias for unions and complex types
type StringOrNum = string | number;
type Coords = [number, number];
type Response<T> = { ok: true; data: T } | { ok: false; error: string };`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: Function Types & Overloads (5 minutes)',
          content: 'Function types specify parameter and return types. Overloads let you define multiple call signatures for a single implementation.',
          code: `// Function type
type MathFn = (a: number, b: number) => number;
const add: MathFn = (a, b) => a + b;

// Function overloads
function parse(input: string): number;
function parse(input: number): string;
function parse(input: string | number): number | string {
  return typeof input === 'string' ? parseInt(input, 10) : String(input);
}

parse('42');  // returns number
parse(42);    // returns string`,
          language: 'typescript',
          tip: 'Overloads are resolved top-to-bottom. Put the most specific signatures first.',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Classes with Access Modifiers (5 minutes)',
          content: 'TypeScript classes support public, private, protected, and readonly modifiers. Abstract classes define contracts that subclasses must implement.',
          code: `class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  get size(): number {
    return this.items.length;
  }
}

const stack = new Stack<number>();
stack.push(1);
stack.push(2);
console.log(stack.pop()); // 2
// stack.items; // Error: 'items' is private`,
          language: 'typescript',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Generics Introduction (5 minutes)',
          content: 'Generics let you write reusable code that works with multiple types while preserving type safety. Think of them as type parameters — like function arguments but for types.',
          code: `// Generic function
function identity<T>(val: T): T {
  return val;
}
identity<string>('hello'); // explicit
identity(42);              // inferred as number

// Generic interface
interface Box<T> {
  value: T;
  label: string;
}
const numBox: Box<number> = { value: 42, label: 'answer' };

// Generic with default
interface ApiResponse<T = unknown> {
  data: T;
  status: number;
}`,
          language: 'typescript',
          tip: 'You do not always need to specify the generic type — TypeScript can usually infer it from arguments.',
        },
      ],
    },
    {
      id: 'ts-generics',
      title: 'Generics & Constraints',
      description: 'Generic functions, classes, conditional types, infer keyword',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Generic Constraints with extends (5 minutes)',
          content: 'Use extends to constrain what types a generic can accept. This ensures the generic type has certain properties or structure.',
          code: `// Constrained generic — T must have a length property
function logLength<T extends { length: number }>(item: T): void {
  console.log(item.length);
}
logLength('hello');    // OK: string has length
logLength([1, 2, 3]); // OK: array has length
// logLength(42);      // Error: number has no length

// Constraint referencing another type param
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user = { name: 'Alice', age: 30 };
const age = getProperty(user, 'age'); // type: number
// getProperty(user, 'email'); // Error: 'email' not in keyof user`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: Conditional Types (5 minutes)',
          content: 'Conditional types enable type-level if/else branching. They follow the pattern: T extends U ? X : Y. Distributive conditional types automatically distribute over unions.',
          code: `// Basic conditional type
type IsString<T> = T extends string ? 'yes' : 'no';
type A = IsString<string>;  // 'yes'
type B = IsString<number>;  // 'no'

// Distributive over unions
type C = IsString<string | number>; // 'yes' | 'no'

// Practical: extract non-nullable types
type NonNull<T> = T extends null | undefined ? never : T;
type D = NonNull<string | null | undefined>; // string`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: The infer Keyword (5 minutes)',
          content: 'The infer keyword extracts types inside conditional types. It lets you "capture" a type from within a more complex type structure.',
          code: `// Extract return type of a function
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
type Fn = (x: string) => number;
type R = MyReturnType<Fn>; // number

// Unwrap Promise
type UnwrapPromise<T> = T extends Promise<infer R> ? R : T;
type E = UnwrapPromise<Promise<string>>; // string
type F = UnwrapPromise<number>;          // number

// Extract array element type
type ElementOf<T> = T extends (infer E)[] ? E : never;
type G = ElementOf<string[]>; // string`,
          language: 'typescript',
          tip: 'infer can only be used inside conditional types. Think of it as a "type variable capture".',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Generic Classes & Defaults (5 minutes)',
          content: 'Generic classes work just like generic functions. You can also provide default type parameters for convenience.',
          code: `// Generic class with default type params
class KeyValueStore<K = string, V = unknown> {
  private store = new Map<K, V>();

  set(key: K, value: V): void {
    this.store.set(key, value);
  }

  get(key: K): V | undefined {
    return this.store.get(key);
  }

  has(key: K): boolean {
    return this.store.has(key);
  }
}

// Uses defaults: K=string, V=unknown
const store1 = new KeyValueStore();

// Explicit types
const store2 = new KeyValueStore<string, number>();
store2.set('score', 100);
console.log(store2.get('score')); // 100`,
          language: 'typescript',
        },
      ],
    },
    {
      id: 'ts-utility',
      title: 'Utility Types',
      description: 'Partial, Required, Pick, Omit, Record, ReturnType, and more',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Partial, Required & Readonly (5 minutes)',
          content: 'These utility types modify property modifiers. Partial makes all properties optional, Required makes all required, and Readonly prevents reassignment.',
          code: `interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

// Partial — all properties become optional
type TodoUpdate = Partial<Todo>;
const update: TodoUpdate = { completed: true }; // OK

// Required — all properties become required
type StrictTodo = Required<Todo>;

// Readonly — all properties become readonly
type FrozenTodo = Readonly<Todo>;
const todo: FrozenTodo = { id: 1, title: 'Learn TS', description: '...', completed: false };
// todo.completed = true; // Error: cannot assign to readonly`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: Pick, Omit & Record (5 minutes)',
          content: 'Pick selects a subset of properties. Omit removes properties. Record creates a type with specific keys and value types.',
          code: `interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

// Pick — select specific properties
type TodoPreview = Pick<Todo, 'id' | 'title'>;
// { id: number; title: string }

// Omit — remove specific properties
type TodoWithoutDesc = Omit<Todo, 'description'>;
// { id: number; title: string; completed: boolean }

// Record — create object type with specific keys
type UserRoles = Record<string, 'admin' | 'user' | 'guest'>;
const roles: UserRoles = { alice: 'admin', bob: 'user' };

// Record with union keys
type RGBColor = Record<'r' | 'g' | 'b', number>;
const red: RGBColor = { r: 255, g: 0, b: 0 };`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: ReturnType, Parameters & More (5 minutes)',
          content: 'Extract types from functions, filter union types, and unwrap Promises with built-in utilities.',
          code: `function createUser(name: string, age: number) {
  return { name, age, createdAt: new Date() };
}

// ReturnType — extract return type
type UserReturn = ReturnType<typeof createUser>;
// { name: string; age: number; createdAt: Date }

// Parameters — extract param types as tuple
type UserParams = Parameters<typeof createUser>;
// [string, number]

// Exclude & Extract — filter unions
type T1 = Exclude<'a' | 'b' | 'c', 'a'>;         // 'b' | 'c'
type T2 = Extract<'a' | 'b' | 'c', 'a' | 'f'>;   // 'a'

// NonNullable — remove null/undefined
type T3 = NonNullable<string | null | undefined>;  // string

// Awaited — unwrap Promise
type T4 = Awaited<Promise<Promise<string>>>;       // string`,
          language: 'typescript',
          tip: 'Use typeof with ReturnType and Parameters to extract types from actual functions, not just type definitions.',
        },
      ],
    },
    {
      id: 'ts-advanced',
      title: 'Advanced Patterns',
      description: 'Mapped types, template literals, recursive types, branded types, exhaustive checks',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Mapped Types (5 minutes)',
          content: 'Mapped types iterate over keys to transform a type. You can change property types, modifiers, and even remap keys using the as clause.',
          code: `// Basic mapped type — make all values boolean
type Flags<T> = {
  [K in keyof T]: boolean;
};
type UserFlags = Flags<{ name: string; age: number }>;
// { name: boolean; age: boolean }

// Key remapping with as clause
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};
type UserGetters = Getters<{ name: string; age: number }>;
// { getName: () => string; getAge: () => number }`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: Template Literal Types (5 minutes)',
          content: 'Template literal types create string pattern types using backtick syntax. Combined with unions, they generate many string combinations automatically.',
          code: `type HttpMethod = 'get' | 'post' | 'put' | 'delete';
type Endpoint = \`/api/\${string}\`;
type Route = \`\${Uppercase<HttpMethod>} \${Endpoint}\`;
// "GET /api/..." | "POST /api/..." | "PUT /api/..." | "DELETE /api/..."

// Event handler names
type EventName<T extends string> = \`on\${Capitalize<T>}\`;
type ClickEvent = EventName<'click'>; // "onClick"

// Combine with mapped types
type CSSProperties = 'margin' | 'padding';
type CSSAxis = 'top' | 'right' | 'bottom' | 'left';
type CSSKeys = \`\${CSSProperties}-\${CSSAxis}\`;
// "margin-top" | "margin-right" | ... | "padding-left"`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Recursive Types & Branded Types (5 minutes)',
          content: 'Recursive types model nested structures like JSON or trees. Branded types simulate nominal typing to prevent mixing structurally identical types.',
          code: `// Recursive type for deep readonly
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};

// JSON type — recursive
type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

// Branded types — prevent mixing USD and EUR
type USD = number & { readonly __brand: unique symbol };
type EUR = number & { readonly __brand: unique symbol };

function usd(amount: number): USD { return amount as USD; }
function eur(amount: number): EUR { return amount as EUR; }

function addUSD(a: USD, b: USD): USD { return (a + b) as USD; }
const total = addUSD(usd(10), usd(20)); // OK
// addUSD(usd(10), eur(20)); // Error!`,
          language: 'typescript',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Exhaustive Checks (3 minutes)',
          content: 'Use the never type in default/else cases to ensure all union variants are handled. If a new variant is added but not handled, TypeScript will produce a compile error.',
          code: `type Shape =
  | { kind: 'circle'; r: number }
  | { kind: 'rect'; w: number; h: number };

function area(s: Shape): number {
  switch (s.kind) {
    case 'circle': return Math.PI * s.r ** 2;
    case 'rect': return s.w * s.h;
    default:
      // If a new kind is added to Shape but not handled above,
      // this line will cause a compile error
      const _exhaustive: never = s;
      return _exhaustive;
  }
}`,
          language: 'typescript',
          tip: 'This pattern is invaluable in large codebases where union types evolve over time.',
        },
      ],
    },
    {
      id: 'ts-decorators',
      title: 'Decorators & Metadata',
      description: 'Class, method, property, and parameter decorators, factories, and DI patterns',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: What Are Decorators? (5 minutes)',
          content: 'Decorators are functions that modify or annotate classes, methods, properties, or parameters. They are enabled with experimentalDecorators: true in tsconfig (legacy) or use TC39 stage 3 decorators in TS 5.0+.\n\nCommon use cases: logging, validation, memoization, access control, dependency injection.',
        },
        {
          emoji: '📦',
          title: 'Step 2: Method & Property Decorators (5 minutes)',
          content: 'Method decorators receive target, propertyKey, and PropertyDescriptor. Property decorators allow validation and transformation on class fields.',
          code: `// Method decorator — logging
function Log(target: any, key: string, desc: PropertyDescriptor) {
  const original = desc.value;
  desc.value = function (...args: any[]) {
    console.log(\`Calling \${key} with\`, args);
    const result = original.apply(this, args);
    console.log(\`\${key} returned\`, result);
    return result;
  };
}

// Property decorator — validation
function MinLength(min: number) {
  return function (target: any, key: string) {
    let value: string;
    Object.defineProperty(target, key, {
      get: () => value,
      set: (v: string) => {
        if (v.length < min) throw new Error(\`\${key} must be >= \${min} chars\`);
        value = v;
      },
    });
  };
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Putting It Together (5 minutes)',
          content: 'Combine decorators on a class to add logging, validation, and other cross-cutting concerns without modifying the core logic.',
          code: `class UserService {
  @MinLength(3) username: string = '';

  @Log
  greet(name: string) {
    return \`Hi, \${name}\`;
  }
}

const svc = new UserService();
svc.greet('Alice');
// Console: Calling greet with ["Alice"]
// Console: greet returned "Hi, Alice"

svc.username = 'Bob'; // OK
// svc.username = 'AB'; // Error: username must be >= 3 chars`,
          language: 'typescript',
          tip: 'Decorator order matters: they are applied bottom-to-top but evaluated top-to-bottom.',
        },
      ],
    },
    {
      id: 'ts-modules',
      title: 'Module System & Namespaces',
      description: 'ES modules, CommonJS interop, .d.ts files, declaration merging, augmentation',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: ES Modules & Type-Only Imports (5 minutes)',
          content: 'TypeScript supports ES modules (import/export) and CommonJS. Use esModuleInterop: true for smooth default imports from CommonJS modules.\n\nType-only imports (import type { X }) are erased at runtime and improve tree-shaking.',
          code: `// ES module exports
export interface Config {
  apiUrl: string;
  timeout: number;
}
export const DEFAULT_TIMEOUT = 5000;

// Type-only import — erased at runtime
// import type { Config } from './config';

// Regular import
// import { DEFAULT_TIMEOUT } from './config';`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: Declaration Files & Ambient Types (5 minutes)',
          content: 'Ambient declarations (.d.ts files) describe types for JavaScript libraries without source. They let TypeScript understand third-party JS code.',
          code: `// Ambient declaration for a JS lib (legacy-lib.d.ts)
declare module 'legacy-lib' {
  export function doStuff(input: string): number;
  export const VERSION: string;
}

// Now you can import with types
// import { doStuff, VERSION } from 'legacy-lib';

// Global type declarations (global.d.ts)
declare global {
  interface Window {
    analytics: { track(event: string): void };
  }
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Module Augmentation & Path Aliases (5 minutes)',
          content: 'Module augmentation lets you add types to third-party modules. Path aliases in tsconfig provide cleaner imports.',
          code: `// Module augmentation — extend express Request
declare module 'express' {
  interface Request {
    userId?: string;
    role?: 'admin' | 'user';
  }
}

// Path aliases in tsconfig.json
// { "compilerOptions": { "paths": { "@/*": ["./src/*"] } } }

// Usage:
// import { Config } from '@/types/config';
// instead of
// import { Config } from '../../../types/config';`,
          language: 'typescript',
          tip: 'Avoid namespaces in new code — use ES modules instead. Namespaces are a legacy pattern.',
        },
      ],
    },
    {
      id: 'ts-async',
      title: 'Error Handling & Async Patterns',
      description: 'Promise typing, async/await, Result pattern, type-safe error handling',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Promise Typing & async/await (5 minutes)',
          content: 'Promise<T> types the resolved value. async functions always return Promise<ReturnType>. Use Awaited<T> to unwrap nested Promise types.',
          code: `// Typed async function
async function fetchData(url: string): Promise<string> {
  const response = await fetch(url);
  return response.text();
}

// Promise.all preserves tuple types
async function loadBoth() {
  const [user, posts] = await Promise.all([
    fetchUser('1'),    // Promise<User>
    fetchPosts('1'),   // Promise<Post[]>
  ]);
  // user: User, posts: Post[]
}

// Awaited utility
type A = Awaited<Promise<Promise<string>>>; // string`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: Type-Safe Error Handling (5 minutes)',
          content: 'TypeScript catch blocks type error as unknown (since TS 4.4). Always narrow before using. The Result pattern provides a better alternative to try/catch.',
          code: `// Catch blocks — error is unknown
async function safeFetch(url: string) {
  try {
    const res = await fetch(url);
    return await res.json();
  } catch (err) {
    // err is unknown — must narrow
    if (err instanceof Error) {
      console.error(err.message);
    } else {
      console.error('Unknown error:', String(err));
    }
  }
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: The Result Pattern (5 minutes)',
          content: 'The Result pattern uses a discriminated union to represent success/failure without exceptions. This makes error handling explicit and type-safe.',
          code: `type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

async function fetchUser(id: string): Promise<Result<{ name: string }>> {
  try {
    const res = await fetch(\`/api/users/\${id}\`);
    if (!res.ok) return { ok: false, error: new Error(\`HTTP \${res.status}\`) };
    const data = await res.json();
    return { ok: true, value: data };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err : new Error(String(err)) };
  }
}

// Usage — compiler forces you to handle both cases
async function main() {
  const result = await fetchUser('123');
  if (result.ok) {
    console.log(result.value.name); // type-safe
  } else {
    console.error(result.error.message);
  }
}`,
          language: 'typescript',
          tip: 'The Result pattern is especially useful in library code where you want callers to handle errors explicitly.',
        },
      ],
    },
    {
      id: 'ts-config',
      title: 'TSConfig Deep Dive',
      description: 'Strict options, target/lib/module, paths, project references, declaration files',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Essential Compiler Options (5 minutes)',
          content: 'The tsconfig.json controls everything about compilation. Key options include target (JS output version), module (module system), and strict (all strict checks).',
          code: `// Recommended tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: Strict Mode Breakdown (5 minutes)',
          content: 'strict: true is a shorthand that enables multiple strict checks:\n\n- strictNullChecks: null/undefined are separate types\n- noImplicitAny: error on implicit any\n- strictFunctionTypes: stricter function type checking\n- strictBindCallApply: check bind/call/apply signatures\n- noImplicitThis: error on implicit this type\n- alwaysStrict: emit "use strict" in every file',
          tip: 'Always start new projects with strict: true. Migrating later is painful.',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Module Resolution & Path Aliases (5 minutes)',
          content: 'moduleResolution controls how imports are resolved. "bundler" mode is best for frontend projects using Vite/webpack. "NodeNext" is for Node.js projects.',
          code: `// Path aliases
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@components/*": ["./src/components/*"],
      "@utils/*": ["./src/utils/*"]
    }
  }
}

// Usage
// import { Button } from '@components/Button';
// import { formatDate } from '@utils/date';`,
          language: 'typescript',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Project References for Monorepos (3 minutes)',
          content: 'Project references enable incremental builds across multiple TypeScript projects. Each package has its own tsconfig with composite: true, and the root tsconfig references them all.',
          code: `// Root tsconfig.json
{
  "references": [
    { "path": "./packages/core" },
    { "path": "./packages/ui" },
    { "path": "./packages/api" }
  ]
}

// packages/core/tsconfig.json
{
  "compilerOptions": {
    "composite": true,
    "declaration": true,
    "outDir": "./dist"
  }
}

// Build all projects incrementally
// npx tsc --build`,
          language: 'typescript',
          tip: 'Use skipLibCheck: true to speed up compilation by skipping .d.ts type checking.',
        },
      ],
    },
    {
      id: 'ts-project',
      title: 'Mini Project: Type-Safe API Client',
      description: 'Build a fully typed HTTP client with generics, interceptors, and error handling',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Define API Route Types (5 minutes)',
          content: 'Start by defining a type-safe route map that maps URL paths to their HTTP methods and response types. This is the foundation of our type-safe API client.',
          code: `// Define all API routes and their response types
interface ApiRoutes {
  '/users': {
    GET: { id: string; name: string }[];
    POST: { id: string };
  };
  '/users/:id': {
    GET: { id: string; name: string; email: string };
    PUT: { success: boolean };
    DELETE: { success: boolean };
  };
  '/posts': {
    GET: { id: string; title: string; body: string }[];
    POST: { id: string };
  };
}

// Result type for error handling
type Result<T> = { ok: true; data: T } | { ok: false; error: string };`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: Build the Generic API Client (10 minutes)',
          content: 'Create the ApiClient class with a generic request method that enforces correct path and method combinations at compile time.',
          code: `class ApiClient {
  constructor(private baseUrl: string) {}

  async request<
    P extends keyof ApiRoutes,
    M extends keyof ApiRoutes[P]
  >(
    path: P,
    method: M,
    body?: unknown
  ): Promise<Result<ApiRoutes[P][M]>> {
    try {
      const res = await fetch(\`\${this.baseUrl}\${path as string}\`, {
        method: method as string,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });
      if (!res.ok) return { ok: false, error: \`HTTP \${res.status}\` };
      return { ok: true, data: await res.json() };
    } catch (e) {
      return { ok: false, error: String(e) };
    }
  }
}`,
          language: 'typescript',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Use the Client with Full Type Safety (5 minutes)',
          content: 'The client enforces valid paths and methods. TypeScript auto-completes available options and infers the response type correctly.',
          code: `const api = new ApiClient('https://api.example.com');

// TypeScript knows the return type automatically
async function demo() {
  // Result<{ id: string; name: string }[]>
  const users = await api.request('/users', 'GET');
  if (users.ok) {
    users.data.forEach(u => console.log(u.name)); // type-safe
  }

  // Result<{ id: string }>
  const created = await api.request('/users', 'POST', { name: 'Alice' });

  // Result<{ id: string; name: string; email: string }>
  const user = await api.request('/users/:id', 'GET');

  // Error: 'DELETE' does not exist on '/users'
  // api.request('/users', 'DELETE');

  // Error: '/invalid' is not a valid path
  // api.request('/invalid', 'GET');
}`,
          language: 'typescript',
          tip: 'This pattern scales well — just add new routes to ApiRoutes and the client automatically supports them with full type safety.',
        },
        {
          emoji: '💡',
          title: 'Step 4: Key Takeaways (3 minutes)',
          content: 'This mini project combines multiple TypeScript concepts:\n\n- Generics with constraints enforce valid path + method combinations\n- Mapped types (ApiRoutes) define the API contract\n- Discriminated unions (Result) handle errors type-safely\n- keyof and indexed access types (ApiRoutes[P][M]) extract response types\n\nThis same pattern is used by libraries like tRPC and Hono for end-to-end type safety.',
        },
      ],
    },
  ],
  videos: [
    { id: 'ts-v1', title: 'TypeScript Tutorial in Hindi (Full Course)', youtubeId: 'GEt3-stGSCQ', duration: '7hr 30min', channel: 'CodeWithHarry' },
    { id: 'ts-v2', title: 'TypeScript Full Course for Beginners in Hindi', youtubeId: 'GinkGJZBHIY', duration: '3hr 15min', channel: 'Thapa Technical' },
    { id: 'ts-v3', title: 'TypeScript Crash Course in Hindi', youtubeId: '2pZmKW9-I_k', duration: '1hr 45min', channel: 'Hitesh Choudhary' },
    { id: 'ts-v4', title: 'TypeScript Generics Explained in Hindi', youtubeId: 'nViEqpgwIHE', duration: '35min', channel: 'Hitesh Choudhary' },
    { id: 'ts-v5', title: 'TypeScript for React Developers in Hindi', youtubeId: 'FjDVDd51wFE', duration: '2hr 10min', channel: 'Piyush Garg' },
  ],
  notes: [
    {
      id: 'ts-n1',
      title: 'Type vs Interface',
      category: 'Fundamentals',
      content: `**Interface** can be extended & merged:
\`\`\`
interface User { name: string; }
interface User { age: number; }  // merges!
\`\`\`

**Type** is more flexible:
\`\`\`
type StringOrNum = string | number;
type Coords = [number, number];
\`\`\`

Rule of thumb: Use interface for objects,
type for everything else.`,
    },
    {
      id: 'ts-n2',
      title: 'Generics Cheatsheet',
      category: 'Generics',
      content: `Generic Function:
\`\`\`
function identity<T>(arg: T): T {
  return arg;
}
\`\`\`

With Constraints:
\`\`\`
function getLength<T extends { length: number }>(
  arg: T
): number {
  return arg.length;
}
\`\`\`

Conditional Types:
\`\`\`
type IsString<T> = T extends string
  ? "yes" : "no";
\`\`\``,
    },
    {
      id: 'ts-n3',
      title: 'Mapped Types Magic',
      category: 'Advanced',
      content: `Make all properties optional:
\`\`\`
type MyPartial<T> = {
  [K in keyof T]?: T[K];
};
\`\`\`

Make all properties readonly:
\`\`\`
type MyReadonly<T> = {
  readonly [K in keyof T]: T[K];
};
\`\`\`

Template Literal Types:
\`\`\`
type EventName<T extends string> =
  \\\`on\\\${Capitalize<T>}\\\`;
type R = EventName<"click">; // "onClick"
\`\`\``,
    },
    {
      id: 'ts-n4',
      title: 'Type Guards & Narrowing',
      category: 'Fundamentals',
      content: `TypeScript narrows types automatically:
\`\`\`
// typeof guard
function process(val: string | number) {
  if (typeof val === 'string') {
    return val.toUpperCase(); // string
  }
  return val.toFixed(2); // number
}
\`\`\`

Custom type guard with predicate:
\`\`\`
interface Fish { swim(): void }
interface Bird { fly(): void }

function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}
\`\`\`

Discriminated union narrowing:
\`\`\`
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number };

function area(s: Shape): number {
  switch (s.kind) {
    case 'circle': return Math.PI * s.radius ** 2;
    case 'square': return s.side ** 2;
  }
}
\`\`\``,
    },
    {
      id: 'ts-n5',
      title: 'Branded / Nominal Types',
      category: 'Advanced',
      content: `TypeScript uses structural typing, but you can
simulate nominal types with "brands":

\`\`\`
type USD = number & { __brand: 'USD' };
type EUR = number & { __brand: 'EUR' };

function toUSD(amount: number): USD {
  return amount as USD;
}
function toEUR(amount: number): EUR {
  return amount as EUR;
}

function addUSD(a: USD, b: USD): USD {
  return (a + b) as USD;
}

const price = toUSD(100);
const tax = toUSD(8);
addUSD(price, tax); // OK
// addUSD(price, toEUR(5)); // Error!
\`\`\`

This pattern prevents mixing incompatible
values that have the same underlying type.`,
    },
  ],
  questions: [
    { id: 'ts-q1', question: 'What is the difference between `any` and `unknown` in TypeScript?', answer: '`any` turns off type checking completely — you can do anything with it, but you lose safety. `unknown` is the safe version — TypeScript forces you to check the type before using it. Always prefer `unknown` when you don\'t know the type.', difficulty: 'easy' },
    { id: 'ts-q2', question: 'Explain the `infer` keyword with an example.', answer: '`infer` lets you pull out a type from inside another type. For example, `type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;` looks at a function type and grabs whatever the return type is, storing it in `R`.', difficulty: 'hard' },
    { id: 'ts-q3', question: 'What are discriminated unions and why are they useful?', answer: 'A discriminated union is when you have several object types that share a common property (like `kind` or `type`) with different literal values. TypeScript can look at that property to figure out which type you have. This makes it safe to access properties specific to each variant.', difficulty: 'medium' },
    { id: 'ts-q4', question: 'How does TypeScript structural typing differ from nominal typing?', answer: 'TypeScript cares about the shape of a type, not its name. If two types have the same properties, they are compatible — this is structural typing. Languages like Java use nominal typing where two types must be explicitly declared as related. In TypeScript, `{ name: string }` is compatible with any other type that has a `name: string` property.', difficulty: 'medium' },
    { id: 'ts-q5', question: 'What is the difference between `type` and `interface` in TypeScript?', answer: 'Both define the shape of data. `interface` is great for objects and can be extended or merged. `type` is more flexible and can represent unions, tuples, and other complex types. For simple object shapes, either works fine. Use `interface` for objects you want others to extend, and `type` for everything else.', difficulty: 'easy' },
    { id: 'ts-q6', question: 'Explain mapped types and give a practical example.', answer: 'Mapped types let you create a new type by transforming every property of an existing type. The syntax is `{ [K in keyof T]: SomeNewType }`. For example, `Partial<T>` is a mapped type that makes every property optional. Think of it like a loop over the keys of a type.', difficulty: 'hard' },
    { id: 'ts-q7', question: 'How do you make TypeScript enforce exhaustive checks on switch statements?', answer: 'Add a default case that assigns the value to a variable of type `never`. If you forget to handle a case, TypeScript will show an error because the unhandled case can\'t be assigned to `never`. This guarantees every possible value is handled.', difficulty: 'medium' },
    { id: 'ts-q8', question: 'What are TypeScript generics?', answer: 'Generics let you write reusable code that works with different types. Instead of hardcoding a type, you use a placeholder like `<T>`. For example, `function identity<T>(value: T): T { return value; }` works with any type while keeping it type-safe.', difficulty: 'easy' },
    { id: 'ts-q9', question: 'What is a tuple in TypeScript?', answer: 'A tuple is an array with a fixed number of elements where each element has a specific type. For example, `let pair: [string, number] = ["age", 25]`. Unlike regular arrays, the type of each position is known.', difficulty: 'easy' },
    { id: 'ts-q10', question: 'What does the `readonly` keyword do?', answer: 'The `readonly` keyword prevents a property from being changed after it is set. For example, `readonly name: string` means you can read `name` but cannot reassign it. It helps catch accidental mutations at compile time.', difficulty: 'easy' },
    { id: 'ts-q11', question: 'How do you type an array in TypeScript?', answer: 'There are two ways: `string[]` or `Array<string>`. Both mean an array of strings. Use whichever style your team prefers — they are identical.', difficulty: 'easy' },
    { id: 'ts-q12', question: 'What is `keyof` in TypeScript?', answer: '`keyof` takes an object type and produces a union of its keys. For example, if `type User = { name: string; age: number }`, then `keyof User` is `"name" | "age"`. This is useful for writing functions that accept only valid property names of an object.', difficulty: 'medium' },
    { id: 'ts-q13', question: 'What are utility types like Partial, Pick, and Omit?', answer: 'These are built-in helpers that transform types. `Partial<T>` makes all properties optional. `Pick<T, "name" | "age">` creates a type with only the listed properties. `Omit<T, "password">` creates a type with everything except the listed properties. They save you from rewriting types by hand.', difficulty: 'medium' },
    { id: 'ts-q14', question: 'What is type narrowing?', answer: 'Type narrowing is when TypeScript automatically figures out a more specific type based on a check you wrote. For example, after `if (typeof x === "string")`, TypeScript knows `x` is a `string` inside that block. It makes working with union types safe and easy.', difficulty: 'easy' },
    { id: 'ts-q15', question: 'What is a type guard?', answer: 'A type guard is a function that tells TypeScript what type something is. You write a function that returns `value is SomeType`, and after calling it in an `if` check, TypeScript narrows the type. For example: `function isString(x: unknown): x is string { return typeof x === "string"; }`. Custom type guards are useful when built-in checks like `typeof` aren\'t enough.', difficulty: 'medium' },
    { id: 'ts-q16', question: 'What is the `as const` assertion?', answer: '`as const` makes a value deeply readonly and narrows its type to the most specific literal. For example, `const colors = ["red", "blue"] as const` gives you the type `readonly ["red", "blue"]` instead of `string[]`. This is useful when you want TypeScript to treat values as exact literals rather than broad types.', difficulty: 'medium' },
    { id: 'ts-q17', question: 'What are template literal types?', answer: 'Template literal types let you build string types using template syntax. For example, `type Event = \`on${\"Click\" | \"Hover\"}\`` produces `"onClick" | "onHover"`. They allow you to create complex string patterns at the type level, which is powerful for typing things like event names or CSS properties.', difficulty: 'hard' },
    { id: 'ts-q18', question: 'What is declaration merging?', answer: 'Declaration merging is when TypeScript combines two declarations with the same name into one. This mainly works with interfaces — if you declare the same interface twice, their properties are merged together. Libraries use this to let you extend their types without modifying their source code.', difficulty: 'medium' },
    { id: 'ts-q19', question: 'How do you type React props in TypeScript?', answer: 'Define an interface or type for your props, then use it with your component. For example: `interface ButtonProps { label: string; onClick: () => void; }` and then `function Button({ label, onClick }: ButtonProps) { ... }`. This gives you autocomplete and catches wrong prop types at compile time.', difficulty: 'easy' },
    { id: 'ts-q20', question: 'What is the `satisfies` operator in TypeScript?', answer: 'The `satisfies` operator checks that a value matches a type without widening it. For example, `const config = { color: "red" } satisfies Record<string, string>` ensures `config` matches the type but keeps the specific literal type `"red"` for `color`. It gives you the best of both worlds: type checking and precise inference.', difficulty: 'medium' },
  ],
};
