import { Topic } from '../../types';

export const reactjsTopic: Topic = {
  id: 'reactjs',
  title: 'React.js',
  icon: 'RE',
  color: '#61dafb',
  accentColor: '#4fa8c9',
  description:
    'Build modern user interfaces with React - from components and hooks to state management and performance.',
  subtopics: [
    {
      id: 'react-getting-started',
      title: 'Getting Started & Setup',
      description:
        'Learn how to bootstrap a React project with modern tooling, understand the project structure, and write your first component.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Install Node.js & Create Project (5 minutes)',
          content:
            'Before starting with React, you need Node.js installed. Then use Vite (the modern replacement for Create React App) to scaffold a new project with TypeScript support.',
          code: `# Install Node.js from https://nodejs.org (LTS version)
node --version
npm --version

# Create a new React + TypeScript project with Vite
npm create vite@latest my-react-app -- --template react-ts
cd my-react-app
npm install
npm run dev`,
          language: 'bash',
          tip: 'Vite uses native ES modules and esbuild, making dev server startup nearly instant compared to CRA.',
        },
        {
          emoji: '📦',
          title: 'Step 2: Understand the Project Structure (5 minutes)',
          content:
            'A Vite + React project has a clean structure. The src/ folder holds your code, public/ has static assets, and config files live at the root.',
          code: `my-react-app/
├── public/            # Static assets (favicon, images)
├── src/
│   ├── App.tsx        # Root component
│   ├── App.css        # Styles for App
│   ├── main.tsx       # Entry point - renders App into DOM
│   ├── index.css      # Global styles
│   └── vite-env.d.ts  # Vite type declarations
├── index.html         # HTML template (Vite uses this as entry)
├── package.json       # Dependencies and scripts
├── tsconfig.json      # TypeScript configuration
└── vite.config.ts     # Vite configuration`,
          language: 'bash',
        },
        {
          emoji: '⚛️',
          title: 'Step 3: Write Your First Component (5 minutes)',
          content:
            'React components are JavaScript functions that return JSX. The entry point uses createRoot to mount your app into the DOM. StrictMode is a development-only wrapper that highlights potential problems.',
          code: `// src/main.tsx - Entry point
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const root = createRoot(document.getElementById('root')!);
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

// src/App.tsx - Your first component
function App() {
  const appName = 'My React App';
  return (
    <div>
      <h1>Welcome to {appName}</h1>
      <p>Edit src/App.tsx and save to see changes.</p>
    </div>
  );
}

export default App;`,
          language: 'tsx',
          tip: 'StrictMode double-invokes effects in development to help you find bugs early. It has no effect in production.',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Essential Vite Scripts (3 minutes)',
          content:
            'Learn the key npm scripts that Vite provides for development, building, and previewing your app.',
          code: `# Start dev server with hot module replacement
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview

# Type-check without emitting files
npx tsc --noEmit`,
          language: 'bash',
          tip: 'Vite HMR preserves component state during edits, so you see changes instantly without losing your place.',
        },
      ],
    },
    {
      id: 'react-jsx',
      title: 'JSX & Components',
      description:
        'Master JSX syntax, build functional components, compose them together, and render lists and conditional UI.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Understanding JSX (5 minutes)',
          content:
            'JSX is a syntax extension that lets you write HTML-like markup inside JavaScript. Under the hood, JSX compiles to React.createElement() calls. You can embed any JavaScript expression inside JSX with curly braces {}.',
          code: `// JSX compiles to React.createElement()
const element = <h1 className="title">Hello, {name}!</h1>;

// Is equivalent to:
const element = React.createElement('h1', { className: 'title' }, 'Hello, ', name, '!');

// Key JSX rules:
// 1. Use className instead of class
// 2. Use camelCase for attributes (onClick, htmlFor)
// 3. Close all tags, including self-closing: <img />, <br />
// 4. Return a single root element (or use Fragment)`,
          language: 'tsx',
        },
        {
          emoji: '📦',
          title: 'Step 2: Functional Components & Props (5 minutes)',
          content:
            'Components are reusable building blocks. They are plain functions that accept props (an object of inputs) and return JSX. Use TypeScript interfaces for type-safe props.',
          code: `interface UserCardProps {
  name: string;
  isOnline: boolean;
}

function UserCard({ name, isOnline }: UserCardProps) {
  return (
    <div className="card">
      <h3>{name}</h3>
      {isOnline ? (
        <span className="badge green">Online</span>
      ) : (
        <span className="badge gray">Offline</span>
      )}
    </div>
  );
}`,
          language: 'tsx',
          tip: 'Always define a TypeScript interface for your component props — it acts as documentation and catches bugs at compile time.',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Composition & Fragments (5 minutes)',
          content:
            'Component composition lets you nest components like HTML elements. React.Fragment (<>...</>) lets you return multiple elements without adding extra DOM nodes.',
          code: `// Fragment avoids unnecessary wrapper divs
function Header() {
  return (
    <>
      <h1>My App</h1>
      <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
      </nav>
    </>
  );
}

// Composition - nesting components
function Page() {
  return (
    <div>
      <Header />
      <main>
        <UserCard name="Alice" isOnline={true} />
        <UserCard name="Bob" isOnline={false} />
      </main>
    </div>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '🚀',
          title: 'Step 4: List Rendering & Conditional UI (5 minutes)',
          content:
            'Use .map() to render lists (each item needs a unique key prop). Use ternary operators, && short-circuit, or early returns for conditional rendering.',
          code: `function UserList() {
  const users = [
    { id: 1, name: 'Alice', isOnline: true },
    { id: 2, name: 'Bob', isOnline: false },
    { id: 3, name: 'Charlie', isOnline: true },
  ];

  if (users.length === 0) {
    return <p>No users found.</p>; // Early return
  }

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name} {user.isOnline && <span>🟢</span>}
        </li>
      ))}
    </ul>
  );
}`,
          language: 'tsx',
          tip: 'Never use array index as key for dynamic lists — use a stable unique ID like a database ID or UUID.',
        },
      ],
    },
    {
      id: 'react-props-state',
      title: 'Props & State',
      description:
        'Understand how data flows through props, manage local state with useState, and learn patterns for lifting state up.',
      completed: false,
      steps: [
        {
          emoji: '📦',
          title: 'Step 1: Props — Data Flows Down (5 minutes)',
          content:
            'Props are read-only inputs passed from parent to child. They create a one-way data flow. The children prop lets components wrap arbitrary JSX content.',
          code: `import { ReactNode } from 'react';

// Props with TypeScript interface
interface GreetingProps {
  name: string;
  age?: number; // optional prop
}

function Greeting({ name, age = 25 }: GreetingProps) {
  return <p>Hello {name}, age {age}!</p>;
}

// children prop for wrapper components
function Card({ children }: { children: ReactNode }) {
  return <div className="card">{children}</div>;
}

// Usage
function App() {
  return (
    <Card>
      <Greeting name="Alice" age={30} />
      <Greeting name="Bob" />
    </Card>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '⚛️',
          title: 'Step 2: useState — Local Component State (5 minutes)',
          content:
            'useState returns a value and a setter function as a tuple. State updates trigger re-renders. Always treat state as immutable — create new objects/arrays instead of mutating.',
          code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: 'Alice', score: 0 });

  // ✅ Correct: create new object (immutable update)
  const incrementScore = () => {
    setUser({ ...user, score: user.score + 1 });
  };

  // ✅ Use updater function when new state depends on previous
  const increment = () => setCount((prev) => prev + 1);

  // ❌ Wrong: mutating state directly
  // user.score += 1; setUser(user);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+1</button>
      <p>{user.name}: {user.score}</p>
      <button onClick={incrementScore}>Score +1</button>
    </div>
  );
}`,
          language: 'tsx',
          tip: 'Always use the updater function form (prev => prev + 1) when new state depends on previous state — this avoids stale closure bugs.',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Lifting State Up (5 minutes)',
          content:
            'When multiple components need the same state, move it to their nearest common ancestor. Pass the state down as props and callbacks to update it.',
          code: `import { useState } from 'react';

interface CounterProps {
  count: number;
  onIncrement: () => void;
}

function Counter({ count, onIncrement }: CounterProps) {
  return <button onClick={onIncrement}>Count: {count}</button>;
}

function Display({ count }: { count: number }) {
  return <p>The current count is: {count}</p>;
}

// State is "lifted up" to App, the common ancestor
function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Lifted State Example</h2>
      <Counter count={count} onIncrement={() => setCount((c) => c + 1)} />
      <Display count={count} />
    </div>
  );
}`,
          language: 'tsx',
          tip: 'If you find yourself passing props through many layers (prop drilling), consider using Context API or a state management library.',
        },
      ],
    },
    {
      id: 'react-hooks-basic',
      title: 'Core Hooks',
      description:
        'Learn the essential React hooks — useState, useEffect, and useRef — along with dependency arrays, cleanup, and the rules of hooks.',
      completed: false,
      steps: [
        {
          emoji: '⚛️',
          title: 'Step 1: useEffect — Side Effects After Render (7 minutes)',
          content:
            'useEffect runs side effects after render. The dependency array controls when the effect re-runs: empty array = mount only, with deps = when deps change, no array = every render.',
          code: `import { useState, useEffect } from 'react';

function UserProfile({ userId }: { userId: string }) {
  const [user, setUser] = useState<User | null>(null);

  // Runs when userId changes
  useEffect(() => {
    let cancelled = false; // prevent setting state on unmounted component

    fetch(\`/api/users/\${userId}\`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setUser(data);
      });

    // Cleanup function runs before next effect and on unmount
    return () => {
      cancelled = true;
    };
  }, [userId]); // dependency array

  if (!user) return <p>Loading...</p>;
  return <h2>{user.name}</h2>;
}`,
          language: 'tsx',
          tip: 'Always include a cleanup function for subscriptions, timers, or fetch requests to prevent memory leaks and race conditions.',
        },
        {
          emoji: '🔧',
          title: 'Step 2: useRef — Mutable Values & DOM Access (5 minutes)',
          content:
            'useRef holds a mutable value that persists across renders without causing re-renders. It is commonly used for DOM element access and storing interval/timeout IDs.',
          code: `import { useRef, useEffect } from 'react';

function AutoFocusInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Access DOM element directly
    inputRef.current?.focus();
  }, []);

  return <input ref={inputRef} placeholder="I auto-focus!" />;
}

function StopWatch() {
  const intervalRef = useRef<number | null>(null);
  const [seconds, setSeconds] = useState(0);

  const start = () => {
    intervalRef.current = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
  };

  const stop = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  return (
    <div>
      <p>{seconds}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '🚀',
          title: 'Step 3: Building a Timer with All Three Hooks (7 minutes)',
          content:
            'Combine useState, useEffect, and useRef to build a practical timer component that demonstrates how these hooks work together.',
          code: `import { useState, useEffect, useRef } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = window.setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const reset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div>
      <p>{seconds}s</p>
      <button onClick={() => setRunning((r) => !r)}>
        {running ? 'Stop' : 'Start'}
      </button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`,
          language: 'tsx',
          tip: 'Rules of Hooks: only call hooks at the top level (never inside loops/conditions), and only in React functions or custom hooks.',
        },
      ],
    },
    {
      id: 'react-hooks-advanced',
      title: 'Advanced Hooks',
      description:
        'Explore useContext, useReducer, memoization hooks, and the newer concurrent features like useTransition.',
      completed: false,
      steps: [
        {
          emoji: '📦',
          title: 'Step 1: useReducer — Complex State Logic (7 minutes)',
          content:
            'useReducer manages complex state with a reducer function, like a mini Redux. It is ideal when state has many sub-values or the next state depends on the previous one.',
          code: `import { useReducer } from 'react';

type Action =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'reset' };

interface State {
  count: number;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'increment': return { count: state.count + 1 };
    case 'decrement': return { count: state.count - 1 };
    case 'reset': return { count: 0 };
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '⚛️',
          title: 'Step 2: useContext — Share State Without Prop Drilling (7 minutes)',
          content:
            'useContext consumes a context value created by createContext and provided by a Provider component. It eliminates the need to pass props through intermediate components.',
          code: `import { useReducer, useContext, createContext, ReactNode } from 'react';

// Create context with a typed default
const CountCtx = createContext<{
  state: { count: number };
  dispatch: React.Dispatch<Action>;
} | null>(null);

// Provider component wraps the tree
function CountProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <CountCtx.Provider value={{ state, dispatch }}>
      {children}
    </CountCtx.Provider>
  );
}

// Any nested component can consume without prop drilling
function Display() {
  const ctx = useContext(CountCtx);
  if (!ctx) throw new Error('Must be inside CountProvider');
  return (
    <div>
      <span>{ctx.state.count}</span>
      <button onClick={() => ctx.dispatch({ type: 'increment' })}>+</button>
    </div>
  );
}`,
          language: 'tsx',
          tip: 'Every consumer re-renders when context value changes. Split contexts for unrelated data to avoid unnecessary re-renders.',
        },
        {
          emoji: '🔧',
          title: 'Step 3: useMemo & useCallback — Memoization (5 minutes)',
          content:
            'useMemo caches expensive computed values. useCallback caches function references to prevent unnecessary child re-renders. Both recalculate only when dependencies change.',
          code: `import { useState, useMemo, useCallback } from 'react';
import React from 'react';

interface ItemProps {
  name: string;
  onClick: () => void;
}

const Item = React.memo(function Item({ name, onClick }: ItemProps) {
  console.log('Render:', name);
  return <li onClick={onClick}>{name}</li>;
});

function FilteredList({ items }: { items: string[] }) {
  const [filter, setFilter] = useState('');

  // useMemo: only recalculate when items or filter change
  const filtered = useMemo(
    () => items.filter((i) => i.toLowerCase().includes(filter.toLowerCase())),
    [items, filter]
  );

  // useCallback: stable reference so Item doesn't re-render
  const handleClick = useCallback((name: string) => {
    console.log('Clicked:', name);
  }, []);

  return (
    <div>
      <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      <ul>
        {filtered.map((name) => (
          <Item key={name} name={name} onClick={() => handleClick(name)} />
        ))}
      </ul>
    </div>
  );
}`,
          language: 'tsx',
          tip: 'Avoid premature memoization — it has a cost. Measure with React DevTools Profiler first, optimize second.',
        },
        {
          emoji: '🚀',
          title: 'Step 4: useTransition & useDeferredValue (5 minutes)',
          content:
            'useTransition marks state updates as non-urgent so the UI stays responsive. useDeferredValue defers re-rendering a value until the browser is idle. Both are concurrent features from React 18.',
          code: `import { useState, useTransition, useDeferredValue } from 'react';

function SearchResults({ query }: { query: string }) {
  // Simulate expensive rendering
  const items = Array.from({ length: 10000 }, (_, i) => \`Item \${i}\`);
  const filtered = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );
  return <ul>{filtered.slice(0, 100).map((item) => <li key={item}>{item}</li>)}</ul>;
}

function App() {
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();

  // useDeferredValue: defers the expensive re-render
  const deferredInput = useDeferredValue(input);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Input updates immediately, search is deferred
    setInput(e.target.value);
  };

  return (
    <div>
      <input value={input} onChange={handleChange} />
      {isPending && <p>Updating...</p>}
      <SearchResults query={deferredInput} />
    </div>
  );
}`,
          language: 'tsx',
        },
      ],
    },
    {
      id: 'react-custom-hooks',
      title: 'Custom Hooks',
      description:
        'Extract and share stateful logic across components by writing your own custom hooks.',
      completed: false,
      steps: [
        {
          emoji: '💡',
          title: 'Step 1: What Are Custom Hooks? (3 minutes)',
          content:
            'Custom hooks are functions prefixed with "use" that call other hooks. They let you extract and share stateful logic without changing the component tree. Each component calling a custom hook gets its own independent state.',
          code: `// Custom hooks follow two simple rules:
// 1. Name starts with "use"
// 2. Can call other hooks inside

// This is a custom hook:
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}

// Usage - each component gets its OWN width state
function Header() {
  const width = useWindowWidth();
  return <header>{width > 768 ? 'Desktop' : 'Mobile'}</header>;
}`,
          language: 'tsx',
        },
        {
          emoji: '📦',
          title: 'Step 2: useLocalStorage Hook (5 minutes)',
          content:
            'A practical custom hook that wraps useState with localStorage persistence. The value survives page refreshes.',
          code: `import { useState, useEffect } from 'react';

function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}

// Usage
function Settings() {
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Current: {theme}
    </button>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '🔧',
          title: 'Step 3: useDebounce & useFetch Hooks (7 minutes)',
          content:
            'useDebounce delays a value update until the user stops changing it. useFetch encapsulates data fetching with loading and error states.',
          code: `import { useState, useEffect } from 'react';

function useDebounce<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);
  }, [value, delayMs]);
  return debounced;
}

function useFetch<T>(url: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    setLoading(true);

    fetch(url)
      .then((res) => res.json())
      .then((data) => { if (!cancelled) { setData(data); setLoading(false); } })
      .catch((err) => { if (!cancelled) { setError(err.message); setLoading(false); } });

    return () => { cancelled = true; };
  }, [url]);

  return { data, loading, error };
}

// Combined usage
function SearchBox() {
  const [query, setQuery] = useLocalStorage('search', '');
  const debouncedQuery = useDebounce(query, 300);
  const { data, loading } = useFetch<string[]>(
    debouncedQuery ? \`/api/search?q=\${debouncedQuery}\` : null
  );

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      {loading && <p>Searching...</p>}
      {data?.map((item) => <p key={item}>{item}</p>)}
    </div>
  );
}`,
          language: 'tsx',
          tip: 'Always handle cleanup in custom hooks that use timers, subscriptions, or fetch — return a cleanup function from useEffect.',
        },
      ],
    },
    {
      id: 'react-events-forms',
      title: 'Event Handling & Forms',
      description:
        'Handle user interactions, build controlled and uncontrolled forms, and integrate validation with React Hook Form and Zod.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: React Event Handling Basics (5 minutes)',
          content:
            'React events are camelCase (onClick, onChange) and receive SyntheticEvent objects that wrap native browser events. They work consistently across all browsers.',
          code: `import { MouseEvent, ChangeEvent, KeyboardEvent } from 'react';

function EventDemo() {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    console.log('Clicked!', e.currentTarget.textContent);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    console.log('Value:', e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      console.log('Enter pressed!');
    }
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
      <input onChange={handleChange} onKeyDown={handleKeyDown} />
    </div>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '📦',
          title: 'Step 2: Controlled Forms with Validation (7 minutes)',
          content:
            'Controlled inputs store their value in React state and update via onChange. Use e.preventDefault() in onSubmit to stop default form submission. Add inline validation for immediate feedback.',
          code: `import { useState, FormEvent } from 'react';

interface FormData {
  email: string;
  password: string;
}

function LoginForm() {
  const [form, setForm] = useState<FormData>({ email: '', password: '' });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.email.includes('@')) e.email = 'Invalid email';
    if (form.password.length < 8) e.password = 'Min 8 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log('Submit:', form);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="Email"
      />
      {errors.email && <span className="error">{errors.email}</span>}

      <input
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        placeholder="Password"
      />
      {errors.password && <span className="error">{errors.password}</span>}

      <button type="submit">Login</button>
    </form>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '🚀',
          title: 'Step 3: React Hook Form + Zod (7 minutes)',
          content:
            'React Hook Form minimizes re-renders by using uncontrolled inputs internally. Combined with Zod for schema validation, it provides a powerful, performant form solution.',
          code: `// npm install react-hook-form zod @hookform/resolvers
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type FormValues = z.infer<typeof schema>;

function SignupForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    console.log('Valid data:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} placeholder="Email" />
      {errors.email && <span>{errors.email.message}</span>}

      <input {...register('password')} type="password" placeholder="Password" />
      {errors.password && <span>{errors.password.message}</span>}

      <input {...register('confirmPassword')} type="password" placeholder="Confirm" />
      {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}

      <button type="submit" disabled={isSubmitting}>Sign Up</button>
    </form>
  );
}`,
          language: 'tsx',
          tip: 'React Hook Form only re-renders the fields that change, making it much faster than controlled forms for large forms.',
        },
      ],
    },
    {
      id: 'react-routing',
      title: 'Routing with React Router',
      description:
        'Set up client-side navigation with React Router v6 — nested routes, dynamic segments, protected routes, and lazy loading.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Install & Basic Setup (5 minutes)',
          content:
            'React Router v6 provides declarative client-side routing. BrowserRouter wraps your app, Routes defines the route tree, and Route maps URL paths to components.',
          code: `// npm install react-router-dom
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '📦',
          title: 'Step 2: Nested Routes & Dynamic Segments (7 minutes)',
          content:
            'Nested routes with Outlet render child routes inside parent layouts. useParams extracts dynamic URL segments. useSearchParams reads query parameters.',
          code: `import {
  BrowserRouter, Routes, Route, Link,
  Outlet, useParams, useSearchParams,
} from 'react-router-dom';

function Layout() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/users">Users</Link>
      </nav>
      <main>
        <Outlet /> {/* Child routes render here */}
      </main>
    </div>
  );
}

function UserList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get('role') || 'all';
  return (
    <div>
      <h2>Users (filter: {filter})</h2>
      <button onClick={() => setSearchParams({ role: 'admin' })}>
        Show Admins
      </button>
      <Link to="/users/123">View User 123</Link>
    </div>
  );
}

function UserDetail() {
  const { id } = useParams<{ id: string }>();
  return <h2>User #{id}</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<h1>Home</h1>} />
          <Route path="users" element={<Outlet />}>
            <Route index element={<UserList />} />
            <Route path=":id" element={<UserDetail />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Protected Routes & Programmatic Navigation (5 minutes)',
          content:
            'Use a wrapper component to guard routes behind authentication. useNavigate provides programmatic navigation for actions like form submissions or login redirects.',
          code: `import { Navigate, useNavigate } from 'react-router-dom';

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const isAuth = Boolean(localStorage.getItem('token'));
  return isAuth ? children : <Navigate to="/login" replace />;
}

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    // ... authenticate user
    localStorage.setItem('token', 'abc123');
    navigate('/dashboard', { replace: true }); // redirect after login
  };

  return <button onClick={handleLogin}>Log In</button>;
}

// In your routes:
// <Route path="/dashboard" element={
//   <ProtectedRoute><Dashboard /></ProtectedRoute>
// } />`,
          language: 'tsx',
          tip: 'Use replace: true when redirecting after login to prevent the user from navigating back to the login page with the back button.',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Lazy Loading Routes (5 minutes)',
          content:
            'React.lazy + Suspense enable route-based code splitting. Each route loads its component only when visited, reducing the initial bundle size.',
          code: `import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Lazy load route components
const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="spinner">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}`,
          language: 'tsx',
          tip: 'Place Suspense above Routes to show a single loading indicator, or wrap each Route element for per-route loading states.',
        },
      ],
    },
    {
      id: 'react-state-mgmt',
      title: 'State Management',
      description:
        'Compare state management solutions — Context API, Redux Toolkit, Zustand, and Jotai — and learn when to use each.',
      completed: false,
      steps: [
        {
          emoji: '💡',
          title: 'Step 1: When to Use What (5 minutes)',
          content:
            'Not all state needs a library. Local state (useState) is for component-specific data. Server state (TanStack Query) handles API caching. Global state should be reserved for truly app-wide concerns.',
          code: `// Decision flowchart:
// 1. Is it server data (API response)? → TanStack Query or SWR
// 2. Is it used by one component? → useState / useReducer
// 3. Is it used by nearby components? → Lift state up
// 4. Is it truly global & updated frequently? → Zustand or Redux Toolkit
// 5. Is it global but rarely changes? → Context API

// Bundle size comparison:
// useState/useReducer/Context → 0 KB (built-in)
// Zustand                     → ~1 KB
// Jotai                       → ~3 KB
// Redux Toolkit               → ~11 KB
// TanStack Query              → ~13 KB`,
          language: 'typescript',
        },
        {
          emoji: '📦',
          title: 'Step 2: Zustand — Minimal Global State (7 minutes)',
          content:
            'Zustand is a lightweight store with a hook-based API and zero boilerplate. It is the simplest way to add global state to a React app.',
          code: `// npm install zustand
import { create } from 'zustand';

interface TodoStore {
  todos: { id: number; text: string; done: boolean }[];
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  removeTodo: (id: number) => void;
}

const useTodoStore = create<TodoStore>((set) => ({
  todos: [],
  addTodo: (text) =>
    set((s) => ({
      todos: [...s.todos, { id: Date.now(), text, done: false }],
    })),
  toggleTodo: (id) =>
    set((s) => ({
      todos: s.todos.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      ),
    })),
  removeTodo: (id) =>
    set((s) => ({ todos: s.todos.filter((t) => t.id !== id) })),
}));

// In any component — only re-renders when selected state changes
function TodoCount() {
  const count = useTodoStore((s) => s.todos.filter((t) => !t.done).length);
  return <p>{count} remaining</p>;
}

function AddTodo() {
  const addTodo = useTodoStore((s) => s.addTodo);
  const [text, setText] = useState('');
  return (
    <form onSubmit={(e) => { e.preventDefault(); addTodo(text); setText(''); }}>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Redux Toolkit — For Large Apps (7 minutes)',
          content:
            'Redux Toolkit simplifies Redux with createSlice (reducers + actions) and configureStore. It uses Immer internally, so you can write "mutating" code that produces immutable updates.',
          code: `// npm install @reduxjs/toolkit react-redux
import { createSlice, configureStore, PayloadAction } from '@reduxjs/toolkit';
import { Provider, useSelector, useDispatch } from 'react-redux';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; }, // Immer allows "mutation"
    decrement: (state) => { state.value -= 1; },
    incrementBy: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

const store = configureStore({
  reducer: { counter: counterSlice.reducer },
});

type RootState = ReturnType<typeof store.getState>;
const { increment, decrement } = counterSlice.actions;

function Counter() {
  const count = useSelector((s: RootState) => s.counter.value);
  const dispatch = useDispatch();
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}

// Wrap app with Provider
function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  );
}`,
          language: 'tsx',
          tip: 'Use Zustand for simple apps and Redux Toolkit for large apps with complex state, middleware needs, or team preference for structured patterns.',
        },
      ],
    },
    {
      id: 'react-styling',
      title: 'Styling in React',
      description:
        'Explore the many ways to style React apps — CSS Modules, Tailwind CSS, styled-components, and more.',
      completed: false,
      steps: [
        {
          emoji: '🎨',
          title: 'Step 1: CSS Modules — Scoped Styles (5 minutes)',
          content:
            'CSS Modules scope class names locally to avoid collisions. Each CSS file with .module.css extension generates unique class names at build time.',
          code: `/* Button.module.css */
.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.primary { background: #3b82f6; color: white; }
.outline { border: 1px solid #3b82f6; color: #3b82f6; background: transparent; }

// Button.tsx
import styles from './Button.module.css';
import clsx from 'clsx'; // npm install clsx

interface ButtonProps {
  variant?: 'primary' | 'outline';
  children: React.ReactNode;
  onClick?: () => void;
}

function Button({ variant = 'primary', children, onClick }: ButtonProps) {
  return (
    <button
      className={clsx(styles.btn, {
        [styles.primary]: variant === 'primary',
        [styles.outline]: variant === 'outline',
      })}
      onClick={onClick}
    >
      {children}
    </button>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '🚀',
          title: 'Step 2: Tailwind CSS — Utility-First Styling (5 minutes)',
          content:
            'Tailwind CSS applies utility classes directly in JSX for rapid styling. It purges unused CSS in production for tiny bundle sizes.',
          code: `// npm install -D tailwindcss postcss autoprefixer
// npx tailwindcss init -p

function Card({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-gray-200 p-6 shadow-sm
                    hover:shadow-md transition-shadow duration-200">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
      <button className="mt-4 rounded-md bg-blue-500 px-4 py-2
                         text-white hover:bg-blue-600 focus:outline-none
                         focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
        Learn More
      </button>
    </div>
  );
}`,
          language: 'tsx',
          tip: 'Use the Tailwind CSS IntelliSense VS Code extension for autocomplete and class name previews.',
        },
        {
          emoji: '🔧',
          title: 'Step 3: styled-components — CSS-in-JS (5 minutes)',
          content:
            'styled-components use tagged template literals to write CSS directly in your JS/TS files. Styles are scoped to the component and can use props for dynamic styling.',
          code: `// npm install styled-components @types/styled-components
import styled from 'styled-components';

interface ButtonProps {
  $variant?: 'primary' | 'danger';
}

const StyledButton = styled.button<ButtonProps>\`
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  background: \${(props) =>
    props.$variant === 'danger' ? '#ef4444' : '#3b82f6'};
  color: white;

  &:hover {
    opacity: 0.9;
  }
\`;

const Container = styled.div\`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
\`;

function App() {
  return (
    <Container>
      <StyledButton>Primary</StyledButton>
      <StyledButton $variant="danger">Delete</StyledButton>
    </Container>
  );
}`,
          language: 'tsx',
          tip: 'Prefix styled-component props with $ (transient props) to prevent them from being passed to the DOM element.',
        },
      ],
    },
    {
      id: 'react-data-fetching',
      title: 'Data Fetching',
      description:
        'Fetch data effectively with TanStack Query, handle loading/error states, caching, and optimistic updates.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Basic Fetch with useEffect (5 minutes)',
          content:
            'The simplest approach uses fetch inside useEffect with loading and error states. This works but lacks caching, background refetching, and deduplication.',
          code: `import { useState, useEffect } from 'react';

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data) => {
        if (!cancelled) { setTodos(data); setLoading(false); }
      })
      .catch((err) => {
        if (!cancelled) { setError(err.message); setLoading(false); }
      });

    return () => { cancelled = true; };
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <ul>{todos.map((t) => <li key={t.id}>{t.title}</li>)}</ul>;
}`,
          language: 'tsx',
        },
        {
          emoji: '🚀',
          title: 'Step 2: TanStack Query — useQuery (7 minutes)',
          content:
            'TanStack Query (React Query) handles caching, background refetching, stale-while-revalidate, and deduplication. useQuery is for GET requests.',
          code: `// npm install @tanstack/react-query
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';

const queryClient = new QueryClient();

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

function useTodos() {
  return useQuery<Todo[]>({
    queryKey: ['todos'],
    queryFn: () =>
      fetch('/api/todos').then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      }),
    staleTime: 5 * 60 * 1000, // data is fresh for 5 minutes
    retry: 2, // retry failed requests twice
  });
}

function TodoList() {
  const { data, isLoading, error } = useTodos();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading todos</p>;
  return <ul>{data?.map((t) => <li key={t.id}>{t.title}</li>)}</ul>;
}

// Wrap app with QueryClientProvider
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TodoList />
    </QueryClientProvider>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '🔧',
          title: 'Step 3: useMutation & Cache Invalidation (7 minutes)',
          content:
            'useMutation handles POST/PUT/DELETE requests. After a successful mutation, invalidate the related query to refetch fresh data. Optimistic updates can make the UI feel instant.',
          code: `import { useMutation, useQueryClient } from '@tanstack/react-query';

function useAddTodo() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (title: string) =>
      fetch('/api/todos', {
        method: 'POST',
        body: JSON.stringify({ title }),
        headers: { 'Content-Type': 'application/json' },
      }).then((r) => r.json()),

    // Optimistic update
    onMutate: async (title) => {
      await qc.cancelQueries({ queryKey: ['todos'] });
      const previous = qc.getQueryData<Todo[]>(['todos']);
      qc.setQueryData<Todo[]>(['todos'], (old) => [
        ...(old || []),
        { id: Date.now(), title, completed: false },
      ]);
      return { previous };
    },
    onError: (_err, _title, context) => {
      // Rollback on error
      qc.setQueryData(['todos'], context?.previous);
    },
    onSettled: () => {
      // Always refetch to get server truth
      qc.invalidateQueries({ queryKey: ['todos'] });
    },
  });
}

function AddTodoForm() {
  const [title, setTitle] = useState('');
  const { mutate, isPending } = useAddTodo();

  return (
    <form onSubmit={(e) => { e.preventDefault(); mutate(title); setTitle(''); }}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button disabled={isPending}>{isPending ? 'Adding...' : 'Add'}</button>
    </form>
  );
}`,
          language: 'tsx',
          tip: 'Query keys uniquely identify cached data. Use arrays like ["todos", userId] so invalidation can target specific or broad groups.',
        },
      ],
    },
    {
      id: 'react-performance',
      title: 'Performance Optimization',
      description:
        'Speed up your React apps with memoization, code splitting, virtualization, and profiling tools.',
      completed: false,
      steps: [
        {
          emoji: '🔧',
          title: 'Step 1: React.memo & Memoization (5 minutes)',
          content:
            'React.memo wraps a component to skip re-rendering when props haven\'t changed. Pair it with useMemo for expensive calculations and useCallback for stable function references.',
          code: `import React, { useState, useMemo, useCallback } from 'react';

interface ItemProps {
  name: string;
  onClick: () => void;
}

// Only re-renders when name or onClick reference changes
const Item = React.memo(function Item({ name, onClick }: ItemProps) {
  console.log('Render:', name);
  return <li onClick={onClick}>{name}</li>;
});

function List({ items }: { items: string[] }) {
  const [filter, setFilter] = useState('');

  const filtered = useMemo(
    () => items.filter((i) => i.toLowerCase().includes(filter.toLowerCase())),
    [items, filter]
  );

  const handleClick = useCallback(() => {
    console.log('Clicked');
  }, []);

  return (
    <div>
      <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      <ul>
        {filtered.map((name) => (
          <Item key={name} name={name} onClick={handleClick} />
        ))}
      </ul>
    </div>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '📦',
          title: 'Step 2: Code Splitting with React.lazy (5 minutes)',
          content:
            'React.lazy + Suspense split your bundle into smaller chunks loaded on demand. This significantly reduces initial load time by only downloading code when needed.',
          code: `import { lazy, Suspense, useState } from 'react';

// These components are loaded only when rendered
const HeavyChart = lazy(() => import('./HeavyChart'));
const AdminPanel = lazy(() => import('./AdminPanel'));

function Dashboard() {
  const [showChart, setShowChart] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  return (
    <div>
      <button onClick={() => setShowChart(true)}>Show Chart</button>
      <button onClick={() => setShowAdmin(true)}>Show Admin</button>

      <Suspense fallback={<p>Loading chart...</p>}>
        {showChart && <HeavyChart />}
      </Suspense>

      <Suspense fallback={<p>Loading admin panel...</p>}>
        {showAdmin && <AdminPanel />}
      </Suspense>
    </div>
  );
}`,
          language: 'tsx',
        },
        {
          emoji: '🚀',
          title: 'Step 3: Virtualization for Long Lists (5 minutes)',
          content:
            'For lists with hundreds or thousands of items, virtualization renders only the visible rows. This dramatically improves performance by reducing DOM nodes.',
          code: `// npm install @tanstack/react-virtual
import { useVirtualizer } from '@tanstack/react-virtual';
import { useRef } from 'react';

function VirtualList({ items }: { items: string[] }) {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 40, // estimated row height
  });

  return (
    <div ref={parentRef} style={{ height: '400px', overflow: 'auto' }}>
      <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
        {virtualizer.getVirtualItems().map((virtualItem) => (
          <div
            key={virtualItem.key}
            style={{
              position: 'absolute',
              top: virtualItem.start,
              height: virtualItem.size,
              width: '100%',
            }}
          >
            {items[virtualItem.index]}
          </div>
        ))}
      </div>
    </div>
  );
}`,
          language: 'tsx',
          tip: 'Use React DevTools Profiler to identify slow renders before optimizing. Measure first, then apply React.memo/useMemo/useCallback only where needed.',
        },
      ],
    },
    {
      id: 'react-testing',
      title: 'Testing React Apps',
      description:
        'Write reliable tests with React Testing Library — render components, query the DOM, simulate events, and mock APIs.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Setup & First Test (5 minutes)',
          content:
            'React Testing Library encourages testing user behavior, not implementation details. Install the testing tools and write your first component test.',
          code: `# Install testing dependencies
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom

# vite.config.ts — add test configuration
/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
});

// src/test/setup.ts
import '@testing-library/jest-dom';`,
          language: 'bash',
        },
        {
          emoji: '📦',
          title: 'Step 2: Rendering & Querying Components (7 minutes)',
          content:
            'render() mounts a component for testing. Use queries like getByRole, getByText, and getByLabelText to find elements the way users would — by visible text and accessibility roles.',
          code: `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p role="status">Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

describe('Counter', () => {
  it('starts at zero', () => {
    render(<Counter />);
    expect(screen.getByRole('status')).toHaveTextContent('Count: 0');
  });

  it('increments on click', async () => {
    render(<Counter />);
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: /increment/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Count: 1');

    await user.click(screen.getByRole('button', { name: /increment/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Count: 2');
  });

  it('resets count', async () => {
    render(<Counter />);
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: /increment/i }));
    await user.click(screen.getByRole('button', { name: /reset/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Count: 0');
  });
});`,
          language: 'tsx',
        },
        {
          emoji: '🚀',
          title: 'Step 3: Async Testing & API Mocking (7 minutes)',
          content:
            'Use findBy* queries for async content and MSW (Mock Service Worker) to intercept API requests in tests. waitFor handles asynchronous state updates.',
          code: `// npm install -D msw
import { render, screen, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

// Setup mock server
const server = setupServer(
  http.get('/api/todos', () => {
    return HttpResponse.json([
      { id: 1, title: 'Learn React', completed: false },
      { id: 2, title: 'Write Tests', completed: true },
    ]);
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('TodoList', () => {
  it('displays loading then data', async () => {
    render(<TodoList />);

    // Initially shows loading
    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    // Wait for data to appear
    expect(await screen.findByText('Learn React')).toBeInTheDocument();
    expect(screen.getByText('Write Tests')).toBeInTheDocument();
  });

  it('handles server errors', async () => {
    server.use(
      http.get('/api/todos', () => {
        return new HttpResponse(null, { status: 500 });
      })
    );

    render(<TodoList />);
    expect(await screen.findByText(/error/i)).toBeInTheDocument();
  });
});`,
          language: 'tsx',
          tip: 'Prefer getByRole and getByLabelText over getByTestId — they test accessibility and user experience simultaneously.',
        },
      ],
    },
    {
      id: 'react-project',
      title: 'Mini Project: Task Manager',
      description:
        'Build a complete task manager with CRUD operations, filtering, localStorage persistence, routing, and styled components.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Define Types & Reducer (10 minutes)',
          content:
            'Start by defining the Task type and a reducer for predictable CRUD state transitions. The reducer handles add, toggle, and delete actions.',
          code: `// src/types.ts
export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'completed';
  createdAt: number;
}

// src/store/taskReducer.ts
export type TaskAction =
  | { type: 'add'; payload: { title: string; description: string } }
  | { type: 'toggle'; payload: string }
  | { type: 'delete'; payload: string }
  | { type: 'load'; payload: Task[] };

export function taskReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'add':
      return [
        ...state,
        {
          id: crypto.randomUUID(),
          title: action.payload.title,
          description: action.payload.description,
          status: 'active',
          createdAt: Date.now(),
        },
      ];
    case 'toggle':
      return state.map((t) =>
        t.id === action.payload
          ? { ...t, status: t.status === 'active' ? 'completed' : 'active' }
          : t
      );
    case 'delete':
      return state.filter((t) => t.id !== action.payload);
    case 'load':
      return action.payload;
    default:
      return state;
  }
}`,
          language: 'tsx',
        },
        {
          emoji: '📦',
          title: 'Step 2: Context Provider & localStorage Persistence (10 minutes)',
          content:
            'Wrap the reducer in a Context provider to share task state across the app. Persist tasks to localStorage so they survive page refreshes.',
          code: `// src/store/TaskContext.tsx
import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Task, TaskAction, taskReducer } from './taskReducer';

interface TaskContextType {
  tasks: Task[];
  dispatch: React.Dispatch<TaskAction>;
}

const TaskContext = createContext<TaskContextType | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, dispatch] = useReducer(taskReducer, [], () => {
    const stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
  });

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be inside TaskProvider');
  return ctx;
}`,
          language: 'tsx',
        },
        {
          emoji: '🔧',
          title: 'Step 3: Task List with Filtering (10 minutes)',
          content:
            'Build the main task list view with filtering by status using URL search params. This keeps the filter state in the URL for shareability.',
          code: `// src/pages/TaskListPage.tsx
import { useTasks } from '../store/TaskContext';
import { useSearchParams, Link } from 'react-router-dom';

function TaskListPage() {
  const { tasks, dispatch } = useTasks();
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get('status') || 'all';

  const filtered = tasks.filter((t) => {
    if (filter === 'active') return t.status === 'active';
    if (filter === 'completed') return t.status === 'completed';
    return true;
  });

  return (
    <div>
      <h1>Task Manager</h1>
      <Link to="/tasks/new">+ New Task</Link>

      <div className="filters">
        {['all', 'active', 'completed'].map((s) => (
          <button
            key={s}
            className={filter === s ? 'active' : ''}
            onClick={() => setSearchParams({ status: s })}
          >
            {s}
          </button>
        ))}
      </div>

      <ul>
        {filtered.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.status === 'completed'}
              onChange={() => dispatch({ type: 'toggle', payload: task.id })}
            />
            <Link to={\`/tasks/\${task.id}\`}>{task.title}</Link>
            <button onClick={() => dispatch({ type: 'delete', payload: task.id })}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <p>{filtered.length} task(s) shown</p>
    </div>
  );
}`,
          language: 'tsx',
          tip: 'This project combines useReducer, Context, React Router, localStorage, and TypeScript — perfect for practicing everything you learned.',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Create Task Form & Routing (10 minutes)',
          content:
            'Add a form to create new tasks and set up the full routing structure with nested layouts.',
          code: `// src/pages/CreateTaskPage.tsx
import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../store/TaskContext';

function CreateTaskPage() {
  const { dispatch } = useTasks();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch({ type: 'add', payload: { title, description } });
    navigate('/tasks');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Task</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)}
             placeholder="Task title" required />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)}
                placeholder="Description" />
      <button type="submit">Create</button>
      <button type="button" onClick={() => navigate(-1)}>Cancel</button>
    </form>
  );
}

// src/App.tsx — Full routing
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './store/TaskContext';

function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/tasks" replace />} />
          <Route path="/tasks" element={<TaskListPage />} />
          <Route path="/tasks/new" element={<CreateTaskPage />} />
          <Route path="/tasks/:id" element={<TaskDetailPage />} />
        </Routes>
      </BrowserRouter>
    </TaskProvider>
  );
}`,
          language: 'tsx',
        },
      ],
    },
  ],
  videos: [
    {
      id: 'react-v1',
      title: 'React JS Tutorial in Hindi',
      youtubeId: 'RGKi6LSPDLU',
      duration: '12:00:00',
      channel: 'CodeWithHarry',
    },
    {
      id: 'react-v2',
      title: 'Complete React Course in Hindi | Chai aur React',
      youtubeId: 'FxgM9k1rg0Q',
      duration: '10:30:00',
      channel: 'Chai aur Code',
    },
    {
      id: 'react-v3',
      title: 'React JS Tutorial for Beginners in Hindi',
      youtubeId: 'tiLWCNFzThE',
      duration: '8:45:00',
      channel: 'Thapa Technical',
    },
    {
      id: 'react-v4',
      title: 'React in One Shot in Hindi',
      youtubeId: 'eILUmCJhl64',
      duration: '6:00:00',
      channel: 'Hitesh Choudhary',
    },
    {
      id: 'react-v5',
      title: 'React JS Complete Tutorial in Hindi',
      youtubeId: 'VsUzmlZfYNg',
      duration: '9:15:00',
      channel: 'Piyush Garg',
    },
  ],
  notes: [
    {
      id: 'react-n1',
      title: 'Component Lifecycle with Hooks',
      category: 'Hooks',
      content: `# Component Lifecycle with Hooks

React functional components go through **mounting**, **updating**, and **unmounting** phases. Hooks map to these phases:

## Mounting (component appears)
\`\`\`tsx
useEffect(() => {
  // Runs after first render (componentDidMount)
  console.log('Mounted');
}, []); // Empty dependency array = mount only
\`\`\`

## Updating (state or props change)
\`\`\`tsx
useEffect(() => {
  // Runs after every render where \`count\` changed
  document.title = \`Count: \${count}\`;
}, [count]); // Re-runs when count changes
\`\`\`

## Unmounting (component removed)
\`\`\`tsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => {
    // Cleanup runs on unmount (componentWillUnmount)
    clearInterval(id);
  };
}, []);
\`\`\`

## Full Lifecycle in One Effect
\`\`\`tsx
useEffect(() => {
  const sub = api.subscribe(userId);  // setup
  return () => sub.unsubscribe();      // cleanup
}, [userId]); // re-subscribe when userId changes
\`\`\`

### Key Differences from Class Components
| Class Method | Hook Equivalent |
|---|---|
| constructor | useState initializer |
| componentDidMount | useEffect with [] |
| componentDidUpdate | useEffect with deps |
| componentWillUnmount | useEffect cleanup |
| shouldComponentUpdate | React.memo |`,
    },
    {
      id: 'react-n2',
      title: 'Hooks Rules & Tips',
      category: 'Hooks',
      content: `# Hooks Rules & Tips

## The Two Rules of Hooks
1. **Only call hooks at the top level** — never inside loops, conditions, or nested functions.
2. **Only call hooks from React functions** — components or custom hooks, not regular JS functions.

\`\`\`tsx
// ❌ BAD — conditional hook call
function Profile({ userId }: { userId?: string }) {
  if (!userId) return null;
  const data = useFetch(\`/api/users/\${userId}\`); // breaks rules!
}

// ✅ GOOD — always call hooks, conditionally use the result
function Profile({ userId }: { userId?: string }) {
  const data = useFetch(userId ? \`/api/users/\${userId}\` : null);
  if (!userId) return null;
  return <div>{data?.name}</div>;
}
\`\`\`

## Common Pitfalls

### Stale Closures
\`\`\`tsx
// ❌ Stale — reads initial value of count
setInterval(() => setCount(count + 1), 1000);

// ✅ Fresh — uses updater function
setInterval(() => setCount((c) => c + 1), 1000);
\`\`\`

### Object Dependencies
\`\`\`tsx
// ❌ New object every render → infinite loop
useEffect(() => { fetch(options.url); }, [{ url: '/api' }]);

// ✅ Primitive or memoized dependency
const url = '/api';
useEffect(() => { fetch(url); }, [url]);
\`\`\`

### Effect Runs Twice in Dev
React 18 StrictMode intentionally double-invokes effects to help you find missing cleanups. Your cleanup function should undo whatever setup did.

## Tip: Use ESLint Plugin
Install \`eslint-plugin-react-hooks\` to catch rule violations automatically.`,
    },
    {
      id: 'react-n3',
      title: 'State Management Comparison',
      category: 'State Management',
      content: `# State Management Comparison

## When to Use What

| Solution | Best For | Bundle Size |
|---|---|---|
| useState | Simple local state | 0 KB (built-in) |
| useReducer | Complex local state with many transitions | 0 KB (built-in) |
| Context API | Low-frequency global data (theme, auth, locale) | 0 KB (built-in) |
| Redux Toolkit | Large apps with complex shared state and middleware | ~11 KB |
| Zustand | Simple global state with minimal boilerplate | ~1 KB |
| Jotai | Fine-grained atomic state, avoiding re-render issues | ~3 KB |
| TanStack Query | Server state (caching, sync, background refetch) | ~13 KB |

## Context API Pitfalls
\`\`\`tsx
// ❌ Every consumer re-renders when ANY value changes
<AppContext.Provider value={{ user, theme, cart }}>

// ✅ Split into separate contexts
<UserContext.Provider value={user}>
  <ThemeContext.Provider value={theme}>
    <CartContext.Provider value={cart}>
\`\`\`

## Redux Toolkit Slice (Minimal)
\`\`\`tsx
import { createSlice, configureStore } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; }, // Immer allows mutation
    decrement: (state) => { state.value -= 1; },
  },
});

export const { increment, decrement } = counterSlice.actions;
export const store = configureStore({ reducer: { counter: counterSlice.reducer } });
\`\`\`

## Decision Flowchart
1. Is it **server data** (API response)? → TanStack Query or SWR
2. Is it used by **one component**? → useState / useReducer
3. Is it used by **nearby components**? → Lift state up
4. Is it **truly global** and updated frequently? → Zustand or Redux Toolkit
5. Is it **global but rarely changes**? → Context API`,
    },
    {
      id: 'react-n4',
      title: 'React Performance Checklist',
      category: 'Performance',
      content: `# React Performance Checklist

## 1. Avoid Unnecessary Re-renders
\`\`\`tsx
// Wrap pure components with React.memo
const ExpensiveList = React.memo(function ExpensiveList({ items }: Props) {
  return <ul>{items.map((i) => <li key={i.id}>{i.name}</li>)}</ul>;
});

// Stabilize callbacks passed to memoized children
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);

// Memoize expensive derived data
const sorted = useMemo(() => items.sort(compareFn), [items]);
\`\`\`

## 2. Code Split Aggressively
\`\`\`tsx
const AdminDashboard = lazy(() => import('./AdminDashboard'));
// Only loaded when the route is visited
<Suspense fallback={<Spinner />}>
  <AdminDashboard />
</Suspense>
\`\`\`

## 3. Virtualize Long Lists
Use \`react-window\` or \`@tanstack/react-virtual\` for lists with 100+ items. Only DOM nodes in the viewport are rendered.

## 4. Optimize Images
- Use next/image or responsive srcSet
- Lazy load below-the-fold images with loading="lazy"
- Serve WebP/AVIF formats

## 5. Measure Before Optimizing
- React DevTools **Profiler** → identify slow renders
- **why-did-you-render** library → logs avoidable re-renders
- Lighthouse → overall performance score
- \`React.Profiler\` component → measure render time programmatically

## 6. State Placement
- Keep state as close to where it is used as possible
- Avoid putting everything in global state
- Split context providers so updates are scoped

## 7. Key Anti-patterns to Avoid
- Creating components inside render (creates new type each render)
- Using array index as key on dynamic lists
- Inline object/array literals as props to memoized components`,
    },
    {
      id: 'react-n5',
      title: 'React Folder Structure',
      category: 'Architecture',
      content: `# React Folder Structure

## Feature-Based Structure (Recommended for Medium-Large Apps)
\`\`\`
src/
├── app/                    # App shell — providers, router, global layout
│   ├── App.tsx
│   ├── router.tsx
│   └── providers.tsx
├── features/               # Feature modules (domain-driven)
│   ├── auth/
│   │   ├── components/     # AuthForm, LoginButton
│   │   ├── hooks/          # useAuth, useSession
│   │   ├── api/            # authApi.ts (queries, mutations)
│   │   ├── store/          # authSlice.ts (if Redux)
│   │   ├── types.ts
│   │   └── index.ts        # Public API barrel export
│   ├── tasks/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── api/
│   │   └── index.ts
│   └── settings/
├── components/             # Shared, reusable UI components
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.module.css
│   │   └── Button.test.tsx
│   ├── Modal/
│   └── Layout/
├── hooks/                  # Shared custom hooks
│   ├── useLocalStorage.ts
│   └── useDebounce.ts
├── lib/                    # Utilities, helpers, constants
│   ├── api.ts              # Axios/fetch instance
│   ├── utils.ts
│   └── constants.ts
├── types/                  # Shared TypeScript types
│   └── index.ts
└── styles/                 # Global styles, theme, variables
    ├── globals.css
    └── theme.ts
\`\`\`

## Key Principles
1. **Co-locate** related code — a feature's components, hooks, API, and types live together.
2. **Barrel exports** (index.ts) define the public API of each feature — import from the feature, not deep paths.
3. **Shared code** in top-level folders (components/, hooks/, lib/) is truly reusable across features.
4. **Flat over nested** — avoid deeply nesting more than 3 levels.
5. **Tests next to source** — Button.test.tsx lives alongside Button.tsx.`,
    },
  ],
  questions: [
    {
      id: 'react-q1',
      question: 'What is the Virtual DOM and how does it work?',
      difficulty: 'easy',
      answer: `The **Virtual DOM** is a lightweight copy of the real DOM kept in memory. When state changes, React creates a new Virtual DOM, compares it with the old one, and only updates the parts of the real DOM that actually changed. This makes updates faster because React avoids unnecessary DOM manipulations.`,
    },
    {
      id: 'react-q2',
      question: 'useEffect vs useLayoutEffect — when to use which?',
      difficulty: 'medium',
      answer: `**useEffect** runs after the browser paints the screen. Use it for data fetching, subscriptions, and most side effects. **useLayoutEffect** runs before the browser paints, so it blocks the visual update. Use it only when you need to measure or change the DOM before the user sees it, like positioning a tooltip. Start with useEffect and only switch to useLayoutEffect if you see a visual flicker.`,
    },
    {
      id: 'react-q3',
      question: 'Controlled vs Uncontrolled components',
      difficulty: 'easy',
      answer: `**Controlled components** store their form values in React state using useState and update via onChange. React controls the value at all times. **Uncontrolled components** let the browser DOM handle the value, and you read it using a ref when needed. Controlled is recommended for most forms because it gives you a single source of truth.`,
    },
    {
      id: 'react-q4',
      question: 'React.memo vs useMemo vs useCallback',
      difficulty: 'medium',
      answer: `**React.memo** wraps a component so it skips re-rendering if its props haven't changed. **useMemo** caches a computed value so expensive calculations don't re-run every render. **useCallback** caches a function reference so it stays the same between renders. All three are performance optimizations — only use them when you've identified an actual performance issue, since memoization itself has a small cost.`,
    },
    {
      id: 'react-q5',
      question: 'Why are keys important in lists?',
      difficulty: 'easy',
      answer: `Keys help React identify which list items changed, were added, or were removed. Without stable keys, React may mix up component state or recreate DOM nodes unnecessarily. Always use a unique, stable ID (like a database ID) as the key — avoid using array index for lists that can reorder or change.`,
    },
    {
      id: 'react-q6',
      question: 'Context API vs Redux — when to choose which?',
      difficulty: 'medium',
      answer: `**Context API** is built into React and works well for simple, infrequently updated global data like themes or auth state. **Redux** is better for complex, frequently updated state with many consumers because it offers selectors, middleware, and devtools. Use Context for simple cases, Redux Toolkit for complex state management, or lighter alternatives like Zustand for something in between.`,
    },
    {
      id: 'react-q7',
      question: 'What are React Server Components?',
      difficulty: 'hard',
      answer: `**React Server Components (RSC)** run only on the server and send rendered UI to the client without any JavaScript. They can directly access databases and server APIs, but cannot use hooks or handle user interactions. Client components (marked with \`'use client'\`) handle interactivity. RSCs reduce bundle size and speed up initial page loads. They are used by default in Next.js App Router.`,
    },
    {
      id: 'react-q8',
      question: 'What is JSX?',
      difficulty: 'easy',
      answer: `**JSX** stands for JavaScript XML. It lets you write HTML-like syntax inside JavaScript code. JSX is not valid JavaScript — it gets transformed into React.createElement() calls by a build tool like Babel. It makes React components easier to read and write.`,
    },
    {
      id: 'react-q9',
      question: 'What are props in React?',
      difficulty: 'easy',
      answer: `**Props** (short for properties) are how you pass data from a parent component to a child component. They are read-only — a child component cannot modify the props it receives. Props make components reusable by letting you customize their behavior and content.`,
    },
    {
      id: 'react-q10',
      question: 'What is the useState hook?',
      difficulty: 'easy',
      answer: `**useState** is a React hook that lets you add state to functional components. You call it with an initial value and it returns an array with the current state and a function to update it. When you call the updater function, React re-renders the component with the new value.`,
    },
    {
      id: 'react-q11',
      question: 'What is the useEffect hook?',
      difficulty: 'easy',
      answer: `**useEffect** lets you run side effects in functional components, like fetching data, setting up subscriptions, or updating the document title. It runs after every render by default, but you can control when it runs by passing a dependency array. An empty array means it runs only once on mount.`,
    },
    {
      id: 'react-q12',
      question: 'What is the difference between state and props?',
      difficulty: 'easy',
      answer: `**State** is data managed inside a component that can change over time. **Props** are data passed from a parent to a child and are read-only. State is mutable by the component that owns it, while props cannot be changed by the receiving component. When state or props change, the component re-renders.`,
    },
    {
      id: 'react-q13',
      question: 'What is conditional rendering in React?',
      difficulty: 'easy',
      answer: `Conditional rendering means showing different UI based on a condition. You can use JavaScript operators like if/else, the ternary operator (condition ? A : B), or logical AND (condition && element) inside JSX. This lets you show or hide components based on state or props.`,
    },
    {
      id: 'react-q14',
      question: 'What is React Router?',
      difficulty: 'easy',
      answer: `**React Router** is a library for handling navigation in React apps. It lets you define routes that map URLs to components, so users can navigate between pages without a full page reload. It provides components like BrowserRouter, Route, and Link to set up client-side routing.`,
    },
    {
      id: 'react-q15',
      question: 'What are custom hooks?',
      difficulty: 'medium',
      answer: `Custom hooks are JavaScript functions whose names start with "use" that let you extract and reuse stateful logic across components. They can call other hooks like useState and useEffect inside them. For example, you could create a useWindowSize hook that tracks the browser window dimensions and reuse it in any component that needs that information.`,
    },
    {
      id: 'react-q16',
      question: 'What is the useRef hook?',
      difficulty: 'easy',
      answer: `**useRef** creates a mutable reference that persists across renders without causing re-renders when it changes. It is commonly used to access DOM elements directly (like focusing an input) or to store a value that you want to keep between renders without triggering an update.`,
    },
    {
      id: 'react-q17',
      question: 'What is prop drilling and how to avoid it?',
      difficulty: 'medium',
      answer: `**Prop drilling** is when you pass props through multiple levels of components just to get data to a deeply nested child. It makes code harder to maintain. You can avoid it by using React Context API to share data without passing props at every level, or by using state management libraries like Redux or Zustand. Component composition (passing children as props) can also help.`,
    },
    {
      id: 'react-q18',
      question: 'What is lazy loading in React?',
      difficulty: 'medium',
      answer: `Lazy loading means loading components only when they are needed, instead of loading everything upfront. React provides **React.lazy()** to dynamically import components and **Suspense** to show a fallback (like a spinner) while the component loads. This reduces the initial bundle size and improves page load performance.`,
    },
    {
      id: 'react-q19',
      question: 'What is the useReducer hook?',
      difficulty: 'medium',
      answer: `**useReducer** is a React hook for managing complex state logic. It works like useState but uses a reducer function that takes the current state and an action, then returns the new state. It is useful when state updates depend on previous state or when you have multiple related state values. It follows the same pattern as Redux reducers.`,
    },
    {
      id: 'react-q20',
      question: 'What is the React Context API?',
      difficulty: 'medium',
      answer: `The **Context API** lets you share data across the component tree without passing props through every level. You create a context with createContext, provide a value using a Provider component at a higher level, and consume it in any child using the useContext hook. It is great for global data like themes, authentication, and language settings.`,
    },
  ],
};
