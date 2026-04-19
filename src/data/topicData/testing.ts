import { Topic } from '../../types';

export const testingTopic: Topic = {
  id: 'testing',
  title: 'Testing',
  icon: 'QA',
  color: '#e5545a',
  accentColor: '#c43a40',
  description: 'Unit testing, integration testing, E2E testing - build bulletproof applications.',
  subtopics: [
    {
      id: 'test-getting-started',
      title: 'Getting Started with Testing',
      description: 'Why testing matters, the testing pyramid, types of tests, and setting up your first test runner.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Why Testing Matters (5 minutes)',
          content: 'Testing catches bugs early, documents behavior, and enables confident refactoring. Without tests, every code change is a gamble. Tests act as a safety net that lets you move fast without breaking things.',
          tip: 'Think of tests as an investment — they slow you down initially but save massive debugging time later.'
        },
        {
          emoji: '📦',
          title: 'Step 2: The Testing Pyramid (5 minutes)',
          content: 'The testing pyramid has three layers: Unit Tests (70%) at the base — fast, isolated, testing individual functions. Integration Tests (20%) in the middle — verifying modules work together. E2E Tests (10%) at the top — simulating real user workflows in a browser. This ratio balances speed, coverage, and maintainability.',
          tip: 'If you invert the pyramid (lots of E2E, few unit tests), your suite becomes slow and flaky.'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Install Jest or Vitest (5 minutes)',
          content: 'Jest and Vitest are the most popular JavaScript test runners. Install one and create your first test file using the .test.ts or .spec.ts naming convention.',
          code: `# Install Jest with TypeScript support
npm install --save-dev jest ts-jest @types/jest
npx ts-jest config:init

# OR install Vitest (if using Vite)
npm install --save-dev vitest`,
          language: 'bash'
        },
        {
          emoji: '🚀',
          title: 'Step 4: Write Your First Test (10 minutes)',
          content: 'Create a simple function and write a test for it. Use describe() to group tests and it() to define individual test cases. Run the test and see it pass.',
          code: `// sum.ts
export function sum(a: number, b: number): number {
  return a + b;
}

// sum.test.ts
import { sum } from './sum';

describe('sum', () => {
  it('should add two positive numbers', () => {
    expect(sum(1, 2)).toBe(3);
  });

  it('should handle negative numbers', () => {
    expect(sum(-1, -2)).toBe(-3);
  });

  it('should handle zero', () => {
    expect(sum(0, 5)).toBe(5);
  });
});`,
          language: 'typescript',
          tip: 'Run tests with npx jest or npx vitest to see results.'
        }
      ]
    },
    {
      id: 'test-unit',
      title: 'Unit Testing Fundamentals',
      description: 'Arrange-Act-Assert pattern, describe/it blocks, test isolation, matchers, and testing pure functions.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Arrange-Act-Assert Pattern (5 minutes)',
          content: 'Every good unit test follows the AAA pattern: Arrange (set up test data and dependencies), Act (execute the function under test), Assert (verify the result). This structure makes tests readable and predictable.',
          tip: 'Keep each section clearly separated — some teams even add comments for // Arrange, // Act, // Assert.'
        },
        {
          emoji: '📦',
          title: 'Step 2: describe and it Blocks (5 minutes)',
          content: 'Use describe() to group related tests together. Use it() or test() to define individual test cases. Nesting describe blocks helps organize tests by feature or scenario. Each test should be independent and not rely on other tests.',
          code: `describe('formatCurrency', () => {
  it('should format number to USD string', () => {
    // Arrange
    const amount = 19.99;
    // Act
    const result = formatCurrency(amount);
    // Assert
    expect(result).toBe('$19.99');
  });

  it('should pad decimals', () => {
    expect(formatCurrency(5)).toBe('$5.00');
  });
});`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Common Matchers (10 minutes)',
          content: 'Jest/Vitest provides many matchers: toBe() for strict equality (primitives), toEqual() for deep equality (objects/arrays), toContain() for arrays/strings, toThrow() for errors, toHaveLength(), toBeGreaterThan(), toBeNull(), toBeTruthy(). Use .not to invert any matcher.',
          code: `// Equality
expect(2 + 2).toBe(4);
expect({ a: 1 }).toEqual({ a: 1 });

// Truthiness
expect(null).toBeNull();
expect(undefined).toBeUndefined();
expect('hello').toBeTruthy();

// Numbers
expect(10).toBeGreaterThan(5);
expect(0.1 + 0.2).toBeCloseTo(0.3);

// Strings & Arrays
expect('teamwork').toMatch(/team/);
expect([1, 2, 3]).toContain(2);
expect([1, 2, 3]).toHaveLength(3);

// Errors
expect(() => parsePrice('bad')).toThrow('Invalid');

// Negation
expect(5).not.toBe(3);`,
          language: 'typescript',
          tip: 'Use toEqual for objects and toBe for primitives — mixing them up is a common mistake.'
        },
        {
          emoji: '💡',
          title: 'Step 4: Testing Pure Functions (5 minutes)',
          content: 'Pure functions are the easiest to test because same input always gives same output, with no side effects. Start by writing tests for utility functions, formatters, validators, and data transformations.',
          code: `import { parsePrice } from './utils';

describe('parsePrice', () => {
  it('should parse valid price strings', () => {
    expect(parsePrice('$19.99')).toEqual({ dollars: 19, cents: 99 });
  });

  it('should return null for invalid input', () => {
    expect(parsePrice('free')).toBeNull();
  });
});`,
          language: 'typescript'
        }
      ]
    },
    {
      id: 'test-jest',
      title: 'Jest Framework Deep Dive',
      description: 'Setup/teardown hooks, mock functions, fake timers, snapshot testing, and advanced Jest configuration.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Setup and Teardown Hooks (5 minutes)',
          content: 'Jest provides lifecycle hooks: beforeEach/afterEach run before/after each test, beforeAll/afterAll run once per describe block. Use these to set up test instances, reset mocks, seed data, and clean up resources.',
          code: `describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    service = new UserService();
    jest.clearAllMocks();
  });

  afterAll(() => {
    // Clean up any resources
  });

  it('should work', () => {
    // service is fresh for each test
  });
});`,
          language: 'typescript',
          tip: 'Always call jest.clearAllMocks() in beforeEach to prevent mock state leaking between tests.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Mock Functions (10 minutes)',
          content: 'jest.fn() creates a mock function that tracks calls and return values. jest.mock("module") replaces an entire module with auto-mocked versions. Use mockResolvedValue for async mocks and mockReturnValue for sync mocks.',
          code: `import { fetchUser } from './api';
import { UserService } from './userService';

jest.mock('./api');
const mockFetchUser = fetchUser as jest.MockedFunction<typeof fetchUser>;

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    service = new UserService();
    jest.clearAllMocks();
  });

  it('should return user data', async () => {
    mockFetchUser.mockResolvedValue({ id: 1, name: 'Alice' });
    const user = await service.getUser(1);
    expect(user.name).toBe('Alice');
    expect(mockFetchUser).toHaveBeenCalledWith(1);
  });

  it('should throw on network error', async () => {
    mockFetchUser.mockRejectedValue(new Error('Network error'));
    await expect(service.getUser(1)).rejects.toThrow('Network error');
  });
});`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Fake Timers (5 minutes)',
          content: 'jest.useFakeTimers() lets you control setTimeout, setInterval, and Date.now. Advance time manually with jest.advanceTimersByTime(ms). Always restore with jest.useRealTimers() in cleanup.',
          code: `it('should debounce the search', () => {
  jest.useFakeTimers();
  const onSearch = jest.fn();
  const debounced = debounce(onSearch, 300);

  debounced('hello');
  expect(onSearch).not.toHaveBeenCalled();

  jest.advanceTimersByTime(300);
  expect(onSearch).toHaveBeenCalledWith('hello');

  jest.useRealTimers();
});`,
          language: 'typescript'
        },
        {
          emoji: '💡',
          title: 'Step 4: Snapshot Testing & Config (5 minutes)',
          content: 'Snapshot testing serializes output and compares to a saved .snap file. Use test.each(table) for data-driven tests. Configure Jest via jest.config.ts for transforms, module mapping, and coverage thresholds.',
          code: `// Snapshot test
it('should render correctly', () => {
  const tree = renderer.create(<Button label="Click" />).toJSON();
  expect(tree).toMatchSnapshot();
});

// Data-driven test
test.each([
  [1, 2, 3],
  [-1, -2, -3],
  [0, 0, 0],
])('sum(%i, %i) = %i', (a, b, expected) => {
  expect(sum(a, b)).toBe(expected);
});`,
          language: 'typescript',
          tip: 'Keep snapshots small and focused — large snapshots become unreadable and get blindly updated.'
        }
      ]
    },
    {
      id: 'test-vitest',
      title: 'Vitest - Modern Test Runner',
      description: 'Why Vitest, Jest API compatibility, Vite integration, in-source testing, and concurrent tests.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Why Vitest Over Jest (5 minutes)',
          content: 'Vitest reuses your Vite config for transforms, resolving, and plugins. It has native ESM and TypeScript support without extra config. Watch mode is instant thanks to Vite HMR infrastructure. The API is mostly compatible with Jest, making migration easy.',
          tip: 'If your project already uses Vite, Vitest is the natural choice — zero extra config needed.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Setup Vitest (5 minutes)',
          content: 'Install Vitest and add a test script. If you have a vite.config.ts, Vitest picks it up automatically. You can also add test-specific config in a vitest.config.ts file.',
          code: `# Install
npm install --save-dev vitest

# Add to package.json scripts
# "test": "vitest",
# "test:run": "vitest run",
# "test:coverage": "vitest run --coverage"`,
          language: 'bash'
        },
        {
          emoji: '🔧',
          title: 'Step 3: vi Utilities and API (10 minutes)',
          content: 'vi.fn(), vi.mock(), vi.spyOn() mirror Jest equivalents. Vitest supports in-source testing with if (import.meta.vitest) blocks. Use it.concurrent() to run tests in parallel for faster suites.',
          code: `import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createNotifier } from './notifier';

describe('Notifier', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('should call subscriber on notify', () => {
    const notifier = createNotifier();
    const handler = vi.fn();
    notifier.subscribe(handler);
    notifier.notify('hello');
    expect(handler).toHaveBeenCalledWith('hello');
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('should support fake timers', async () => {
    vi.useFakeTimers();
    const delayed = new Promise(r => setTimeout(r, 1000));
    vi.advanceTimersByTime(1000);
    await expect(delayed).resolves.toBeUndefined();
    vi.useRealTimers();
  });
});`,
          language: 'typescript'
        },
        {
          emoji: '💡',
          title: 'Step 4: In-Source Testing (3 minutes)',
          content: 'Vitest uniquely supports in-source testing — you can write tests right next to your source code using if (import.meta.vitest) blocks. These are tree-shaken out of production builds automatically.',
          code: `// utils.ts
export function double(n: number) {
  return n * 2;
}

if (import.meta.vitest) {
  const { it, expect } = import.meta.vitest;
  it('doubles a number', () => {
    expect(double(3)).toBe(6);
  });
}`,
          language: 'typescript',
          tip: 'In-source testing is great for utility functions but avoid it for complex test suites.'
        }
      ]
    },
    {
      id: 'test-react',
      title: 'React Testing Library',
      description: 'Rendering components, screen queries, user events, async testing, and testing custom hooks.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Setup and Rendering (5 minutes)',
          content: 'Install @testing-library/react, @testing-library/jest-dom, and @testing-library/user-event. Use render() to mount a component into a virtual DOM. The screen object gives you access to queries for finding elements.',
          code: `npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event`,
          language: 'bash'
        },
        {
          emoji: '📦',
          title: 'Step 2: Screen Queries (10 minutes)',
          content: 'screen.getByRole() is the preferred query — it mirrors accessibility. Other queries: getByText, getByLabelText, getByPlaceholderText. Use queryBy to assert absence (returns null). Use findBy for async elements (returns promise). Avoid getByTestId — use it as last resort.',
          code: `import { render, screen } from '@testing-library/react';
import { SearchBar } from './SearchBar';

it('should render the search bar', () => {
  render(<SearchBar onSearch={vi.fn()} />);

  // Preferred: by role
  screen.getByRole('searchbox');
  screen.getByRole('button', { name: /search/i });

  // Assert absence
  expect(screen.queryByText('Error')).not.toBeInTheDocument();
});`,
          language: 'typescript',
          tip: 'Always prefer getByRole over getByTestId — it makes your tests more accessible and resilient.'
        },
        {
          emoji: '🔧',
          title: 'Step 3: User Events and Interactions (10 minutes)',
          content: 'userEvent simulates real user interactions like click, type, select. Always use userEvent.setup() and await interactions. It fires realistic event sequences (focus, keyDown, keyUp, input, change) unlike fireEvent which dispatches a single event.',
          code: `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('should call onSearch when form is submitted', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    const input = screen.getByRole('searchbox');
    await user.type(input, 'react testing');
    await user.click(screen.getByRole('button', { name: /search/i }));

    expect(onSearch).toHaveBeenCalledWith('react testing');
  });

  it('should show suggestions after typing', async () => {
    const user = userEvent.setup();
    render(<SearchBar onSearch={vi.fn()} />);
    await user.type(screen.getByRole('searchbox'), 'rea');
    expect(await screen.findByText('react')).toBeInTheDocument();
  });
});`,
          language: 'typescript'
        },
        {
          emoji: '💡',
          title: 'Step 4: Testing Custom Hooks (5 minutes)',
          content: 'Use renderHook() from @testing-library/react to test custom hooks in isolation. Wrap state updates in act(). Pass a wrapper option for context providers.',
          code: `import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

test('should increment counter', () => {
  const { result } = renderHook(() => useCounter(0));
  expect(result.current.count).toBe(0);
  act(() => { result.current.increment(); });
  expect(result.current.count).toBe(1);
});`,
          language: 'typescript',
          tip: 'Test hooks through a component when possible — it gives more realistic coverage.'
        }
      ]
    },
    {
      id: 'test-integration',
      title: 'Integration Testing',
      description: 'Testing API endpoints with supertest, database tests, service layer tests, and mocking APIs with MSW.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: What Are Integration Tests (5 minutes)',
          content: 'Integration tests verify that multiple modules work together correctly. Unlike unit tests that isolate individual functions, integration tests check the wiring between layers — routes calling services, services calling databases, components calling APIs.',
          tip: 'Integration tests give the best confidence-to-cost ratio according to the Testing Trophy approach.'
        },
        {
          emoji: '📦',
          title: 'Step 2: API Testing with Supertest (10 minutes)',
          content: 'supertest lets you test Express/Fastify routes without starting a real server. You send HTTP requests and assert on status codes, headers, and response bodies. Use setup/teardown to seed and clean test data.',
          code: `import request from 'supertest';
import { app } from './app';
import { db } from './database';

describe('POST /api/users', () => {
  beforeAll(async () => {
    await db.migrate.latest();
  });

  afterEach(async () => {
    await db('users').truncate();
  });

  afterAll(async () => {
    await db.destroy();
  });

  it('should create a new user and return 201', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ name: 'Alice', email: 'alice@test.com' });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: 'Alice' });

    const rows = await db('users').where({ email: 'alice@test.com' });
    expect(rows).toHaveLength(1);
  });
});`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Mocking APIs with MSW (10 minutes)',
          content: 'MSW (Mock Service Worker) intercepts network requests at the network level. Your code uses real fetch/axios — no mocking implementation details. Define handlers for your API endpoints and override per test for error scenarios.',
          code: `import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

const handlers = [
  http.get('/api/users', () => {
    return HttpResponse.json([{ id: 1, name: 'Alice' }]);
  }),
];

const server = setupServer(...handlers);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

it('should handle server error', async () => {
  server.use(
    http.get('/api/users', () => {
      return new HttpResponse(null, { status: 500 });
    })
  );
  // Test error handling...
});`,
          language: 'typescript',
          tip: 'MSW works in both browser (service worker) and Node (request interception) — same handlers for tests and dev.'
        }
      ]
    },
    {
      id: 'test-e2e-cypress',
      title: 'E2E Testing with Cypress',
      description: 'Cypress setup, commands, network interception, fixtures, custom commands, and configuration.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Install and Setup Cypress (5 minutes)',
          content: 'Cypress runs tests inside a real browser with time-travel debugging. Install it and open the test runner to scaffold the default folder structure.',
          code: `npm install --save-dev cypress

# Open Cypress test runner
npx cypress open

# Or run headless
npx cypress run`,
          language: 'bash'
        },
        {
          emoji: '📦',
          title: 'Step 2: Core Commands (10 minutes)',
          content: 'cy.visit() navigates to a URL. cy.get() selects DOM elements using CSS selectors or data-testid attributes. cy.contains() finds elements by text content. Cypress auto-waits for elements to appear before interacting.',
          code: `describe('Login Page', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('should log in successfully', () => {
    cy.get('[data-testid="email-input"]').type('alice@test.com');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.contains('button', 'Sign In').click();

    cy.url().should('include', '/dashboard');
    cy.contains('Welcome, Alice').should('be.visible');
  });
});`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Network Interception (10 minutes)',
          content: 'cy.intercept() stubs or spies on network requests. You can return mock responses, delay them, or assert they were called. Use .as() to alias requests and cy.wait() to wait for them.',
          code: `describe('Login with API mocking', () => {
  beforeEach(() => {
    cy.intercept('POST', '/api/login', {
      statusCode: 200,
      body: { token: 'fake-jwt-token', user: { name: 'Alice' } }
    }).as('loginRequest');

    cy.visit('/login');
  });

  it('should handle successful login', () => {
    cy.get('[data-testid="email-input"]').type('alice@test.com');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.contains('button', 'Sign In').click();

    cy.wait('@loginRequest');
    cy.url().should('include', '/dashboard');
  });

  it('should show error for invalid credentials', () => {
    cy.intercept('POST', '/api/login', { statusCode: 401 }).as('failedLogin');
    cy.get('[data-testid="email-input"]').type('wrong@test.com');
    cy.get('[data-testid="password-input"]').type('bad');
    cy.contains('button', 'Sign In').click();
    cy.contains('Invalid credentials').should('be.visible');
  });
});`,
          language: 'typescript'
        },
        {
          emoji: '💡',
          title: 'Step 4: Custom Commands and Config (5 minutes)',
          content: 'Custom commands extend the cy object for reusable actions like login. Fixtures load static test data from cypress/fixtures/. Configure baseUrl, viewport, and retries in cypress.config.ts.',
          tip: 'Create a cy.login() custom command to avoid repeating login steps in every test file.'
        }
      ]
    },
    {
      id: 'test-e2e-playwright',
      title: 'E2E Testing with Playwright',
      description: 'Multi-browser testing, auto-waiting, locators, page objects, tracing, and visual comparisons.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Setup Playwright (5 minutes)',
          content: 'Playwright supports Chromium, Firefox, and WebKit from one API. Install it with the init command to scaffold config, example tests, and browser binaries.',
          code: `# Install Playwright
npm init playwright@latest

# Run tests
npx playwright test

# Open interactive UI mode
npx playwright test --ui`,
          language: 'bash'
        },
        {
          emoji: '📦',
          title: 'Step 2: Locators and Auto-Waiting (10 minutes)',
          content: 'Playwright auto-waits for elements to be actionable before interacting. Use resilient locators like page.getByRole(), page.getByText(), page.getByLabel(). These are more stable than CSS selectors.',
          code: `import { test, expect } from '@playwright/test';

test('should add a todo item', async ({ page }) => {
  await page.goto('/todos');

  await page.getByPlaceholder('What needs to be done?').fill('Write tests');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  await expect(page.getByText('Write tests')).toBeVisible();
  await expect(page.getByTestId('todo-count')).toHaveText('1 item');
});`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Page Object Model (10 minutes)',
          content: 'The Page Object Model encapsulates page interactions into reusable classes. This makes tests cleaner and easier to maintain — when the UI changes, you update the page object, not every test.',
          code: `import { test, expect } from '@playwright/test';

class TodoPage {
  constructor(private page: any) {}

  async goto() {
    await this.page.goto('/todos');
  }
  async addTodo(text: string) {
    await this.page.getByPlaceholder('What needs to be done?').fill(text);
    await this.page.getByPlaceholder('What needs to be done?').press('Enter');
  }
  async todoCount() {
    return this.page.getByTestId('todo-item').count();
  }
}

test('should add and display todos', async ({ page }) => {
  const todoPage = new TodoPage(page);
  await todoPage.goto();
  await todoPage.addTodo('Write tests');
  await todoPage.addTodo('Ship feature');
  expect(await todoPage.todoCount()).toBe(2);
  await expect(page.getByText('Write tests')).toBeVisible();
});`,
          language: 'typescript'
        },
        {
          emoji: '💡',
          title: 'Step 4: Tracing and Visual Testing (5 minutes)',
          content: 'Tracing captures screenshots, DOM snapshots, and network logs for debugging failed tests. toHaveScreenshot() enables visual regression testing with pixel comparison. Use test.use() to customize browser context per test.',
          tip: 'Run npx playwright show-trace trace.zip to open the trace viewer — it is incredibly helpful for debugging CI failures.'
        }
      ]
    },
    {
      id: 'test-tdd',
      title: 'TDD & BDD Patterns',
      description: 'Red-Green-Refactor cycle, writing tests first, Given-When-Then, and behavior specifications.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: The Red-Green-Refactor Cycle (5 minutes)',
          content: 'TDD follows three steps: Red — write a failing test that defines desired behavior. Green — write the minimum code to make the test pass. Refactor — clean up the code while keeping tests green. This forces you to think about the API before implementation.',
          tip: 'Resist the urge to write more code than needed in the Green step — just make the test pass.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Write Tests First (10 minutes)',
          content: 'Start by writing failing tests that describe the expected behavior. Then implement the code to satisfy those tests. Small, incremental steps keep you focused and reduce debugging time.',
          code: `// Step 1 - RED: Write failing tests first
import { validatePassword } from './password';

describe('validatePassword', () => {
  it('should reject passwords shorter than 8 chars', () => {
    expect(validatePassword('Ab1!xyz')).toEqual({
      valid: false,
      errors: ['Password must be at least 8 characters']
    });
  });

  it('should require at least one uppercase letter', () => {
    expect(validatePassword('abcd1234!')).toEqual({
      valid: false,
      errors: ['Password must contain an uppercase letter']
    });
  });

  it('should accept a strong password', () => {
    expect(validatePassword('MyStr0ng!Pass')).toEqual({
      valid: true,
      errors: []
    });
  });
});
// Step 2 - GREEN: Write minimal code to pass
// Step 3 - REFACTOR: Clean up while tests stay green`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: BDD - Given-When-Then (5 minutes)',
          content: 'BDD uses Given-When-Then language to describe behavior from the user perspective. Given sets up preconditions, When describes the action, Then verifies the outcome. This bridges the gap between business requirements and tests.',
          code: `// BDD-style test
describe('Shopping Cart', () => {
  it('should apply discount when coupon is valid', () => {
    // Given
    const cart = new Cart();
    cart.addItem({ name: 'Book', price: 20 });

    // When
    cart.applyCoupon('SAVE10');

    // Then
    expect(cart.total).toBe(18); // 10% off
    expect(cart.discount).toBe(2);
  });
});`,
          language: 'typescript',
          tip: 'TDD works best for well-defined logic. Avoid it for exploratory/prototype code where requirements are unclear.'
        }
      ]
    },
    {
      id: 'test-mocking',
      title: 'Mocking & Test Doubles',
      description: 'Spies, stubs, mocks, fakes, dependency injection for testing, and when NOT to mock.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Types of Test Doubles (5 minutes)',
          content: 'Spy — observes calls without changing behavior (jest.spyOn). Stub — replaces a function with a predetermined return value. Mock — a stub that also asserts it was called correctly. Fake — a working lightweight implementation (e.g., in-memory database). Each serves a different purpose.',
          tip: 'Use spies to observe, stubs to control, mocks to verify, and fakes when you need working behavior.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Using Fakes for Clean Tests (10 minutes)',
          content: 'Fakes provide a real working implementation without the overhead of production dependencies. Dependency injection makes code testable by passing dependencies as parameters rather than hardcoding them.',
          code: `import { OrderService } from './orderService';

// Fake: lightweight implementation
class FakePaymentGateway {
  charges: Array<{ amount: number }> = [];
  async charge(amount: number) {
    this.charges.push({ amount });
    return { success: true, id: 'fake-charge-id' };
  }
}

describe('OrderService', () => {
  it('should charge the correct amount', async () => {
    const fakeGateway = new FakePaymentGateway();
    const service = new OrderService(fakeGateway);

    await service.placeOrder({ item: 'Book', price: 29.99 });

    expect(fakeGateway.charges).toHaveLength(1);
    expect(fakeGateway.charges[0].amount).toBe(29.99);
  });
});`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Spies and When NOT to Mock (5 minutes)',
          content: 'Use jest.spyOn to observe real function calls without changing behavior. Over-mocking makes tests brittle and coupled to implementation. Prefer testing behavior over implementation — mock at boundaries only. Never mock what you do not own — wrap third-party code first.',
          code: `it('should use spy to verify logging', async () => {
  const logSpy = jest.spyOn(console, 'log').mockImplementation();
  const service = new OrderService(new FakePaymentGateway());

  await service.placeOrder({ item: 'Book', price: 9.99 });

  expect(logSpy).toHaveBeenCalledWith(
    expect.stringContaining('Order placed')
  );
  logSpy.mockRestore();
});`,
          language: 'typescript',
          tip: 'If you are mocking more than 2-3 things in a test, the code might need refactoring, not more mocks.'
        }
      ]
    },
    {
      id: 'test-async',
      title: 'Testing Async Code',
      description: 'Testing promises, async/await tests, timers, event emitters, streams, and race conditions.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Async/Await in Tests (5 minutes)',
          content: 'Always return or await promises in tests — otherwise failures are silently swallowed. Use async/await in test functions for cleaner code. The resolves/rejects matchers provide a concise way to test promise outcomes.',
          code: `describe('async testing patterns', () => {
  it('should test async/await functions', async () => {
    const data = await fetchData('/api/items');
    expect(data).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: expect.any(Number) })
    ]));
  });

  it('should test promise rejection', async () => {
    await expect(fetchData('/bad-url')).rejects.toThrow('Not found');
  });

  it('should use resolves matcher', async () => {
    await expect(fetchStatus()).resolves.toBe('ok');
  });
});`,
          language: 'typescript',
          tip: 'Forgetting to await a promise in a test is the #1 cause of false-passing async tests.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Fake Timers for Time-Based Code (10 minutes)',
          content: 'jest.useFakeTimers() + jest.advanceTimersByTime() lets you control setTimeout, setInterval, and Date.now. This makes time-dependent tests deterministic and fast instead of waiting real time.',
          code: `it('should test with fake timers', async () => {
  jest.useFakeTimers();

  const callback = jest.fn();
  setTimeout(callback, 5000);

  // Time hasn't passed yet
  expect(callback).not.toHaveBeenCalled();

  // Advance time by 5 seconds
  jest.advanceTimersByTime(5000);
  expect(callback).toHaveBeenCalledTimes(1);

  jest.useRealTimers();
});`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Event Emitters and Race Conditions (5 minutes)',
          content: 'Testing event emitters: subscribe a mock handler, trigger the event, assert the handler was called with correct data. For race conditions, test deterministic orderings separately rather than relying on timing.',
          code: `import { Emitter } from './async-utils';

it('should test event emitters', () => {
  const emitter = new Emitter();
  const handler = jest.fn();

  emitter.on('data', handler);
  emitter.emit('data', { value: 42 });

  expect(handler).toHaveBeenCalledWith({ value: 42 });
  expect(handler).toHaveBeenCalledTimes(1);
});`,
          language: 'typescript',
          tip: 'If a test uses real setTimeout or setInterval, it is almost certainly going to be flaky in CI.'
        }
      ]
    },
    {
      id: 'test-coverage',
      title: 'Code Coverage & Quality',
      description: 'Coverage metrics, Istanbul/c8, thresholds, mutation testing, and what to prioritize testing.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Understanding Coverage Metrics (5 minutes)',
          content: 'Four coverage metrics: Line coverage (% of executed lines), Branch coverage (% of taken if/else branches — the most important one), Function coverage (% of called functions), Statement coverage (% of executed statements). Istanbul (nyc) and c8 are popular tools; Jest and Vitest have built-in support.',
          tip: 'Branch coverage catching missing else/catch blocks is where the real bugs hide.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Configure Coverage Thresholds (10 minutes)',
          content: 'Set coverage thresholds in your test config to prevent coverage from dropping. 80% overall is a good target. 90-95% for critical business logic. Do NOT aim for 100% globally — diminishing returns are real.',
          code: `// jest.config.ts with coverage configuration
export default {
  preset: 'ts-jest',
  testEnvironment: 'node',
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/index.ts',
    '!src/**/*.stories.tsx'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 85,
      statements: 85
    },
    './src/services/': {
      branches: 90,
      functions: 95,
      lines: 95,
      statements: 95
    }
  },
  coverageReporters: ['text', 'lcov', 'clover'],
  coverageDirectory: 'coverage'
};`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Mutation Testing (5 minutes)',
          content: 'Regular coverage only tells you code ran, not that tests verified it. Mutation testing (Stryker) modifies your source code (changes + to -, true to false) and reruns tests. If tests still pass after a mutation, your tests are weak. Mutation score = killed mutants / total mutants.',
          code: `# Install Stryker for mutation testing
npm install --save-dev @stryker-mutator/core @stryker-mutator/jest-runner

# Run mutation testing
npx stryker run`,
          language: 'bash',
          tip: '100% coverage does not mean bug-free. A test suite with 60% meaningful coverage beats 95% of trivial assertions.'
        },
        {
          emoji: '💡',
          title: 'Step 4: What to Prioritize Testing (3 minutes)',
          content: 'Prioritize: (1) Business logic and domain rules, (2) Error handling and edge cases, (3) Data transformations and validations, (4) Integration points, (5) Complex conditional logic. Skip obsessing over: simple getters, framework boilerplate, type definitions, config files, generated code.',
          tip: 'Use coverage reports to find UNTESTED areas, not to prove quality. Quality over quantity always.'
        }
      ]
    }
  ],
  videos: [
    { id: 'test-v1', title: 'Testing in JavaScript - Complete Guide in Hindi', youtubeId: 'AoB0ppGDnEA', duration: '1:05:00', channel: 'Piyush Garg' },
    { id: 'test-v2', title: 'Jest Tutorial for Beginners in Hindi', youtubeId: '4kNpCm1jOXk', duration: '48:00', channel: 'Thapa Technical' },
    { id: 'test-v3', title: 'React Testing Library Complete Tutorial Hindi', youtubeId: 'fhQLuGOz7Dk', duration: '55:00', channel: 'CodeWithHarry' },
    { id: 'test-v4', title: 'Unit Testing Crash Course in Hindi', youtubeId: 'zuKbR8p3vUg', duration: '42:00', channel: 'Hitesh Choudhary' },
    { id: 'test-v5', title: 'Playwright E2E Testing Tutorial Hindi', youtubeId: 'wawbt1cATsk', duration: '50:00', channel: 'Piyush Garg' }
  ],
  notes: [
    {
      id: 'test-n1',
      title: 'The Testing Pyramid',
      category: 'testing',
      content: `The Testing Pyramid is a strategy for balancing the types of tests you write. Think of it like an actual pyramid with three layers:

BASE - Unit Tests (70% of your tests):
These are the foundation. Fast, cheap, isolated. They test individual functions and classes. If your sum() function returns the wrong value, a unit test catches it in milliseconds. You should have hundreds or thousands of these. They run in memory with no I/O, so they're blazing fast.

MIDDLE - Integration Tests (20% of your tests):
These verify that pieces work together. Does your API route actually call the service, which calls the database, and return the right response? Integration tests are slower because they touch real boundaries (HTTP, DB, file system). You need them because unit tests can all pass while the system is broken at the seams.

TOP - E2E Tests (10% of your tests):
Full end-to-end tests that automate a real browser or API client. "Can a user log in, add an item to cart, and check out?" These are slow, flaky, and expensive to maintain. Only cover critical user paths.

Why this ratio matters:
- If you invert the pyramid (lots of E2E, few unit tests), your test suite takes forever, breaks randomly, and nobody trusts it.
- Unit tests give fast feedback during development. Integration tests catch wiring bugs. E2E tests catch real-world regressions.
- The "Testing Trophy" (Kent C. Dodds) is a modern variation that emphasizes integration tests more, arguing they give the best confidence-to-cost ratio. Both models agree: avoid too many E2E tests.

Key takeaway: Write lots of fast, focused unit tests. Add integration tests at system boundaries. Use E2E tests sparingly for critical flows.`
    },
    {
      id: 'test-n2',
      title: 'Jest Matchers Cheatsheet',
      category: 'testing',
      content: `Jest matchers are the assertions you use to verify values in your tests. Here is a practical reference of the ones you will actually use every day:

EQUALITY:
- toBe(value) - strict equality using Object.is. Use for primitives. expect(2 + 2).toBe(4)
- toEqual(value) - deep equality for objects/arrays. expect({a: 1}).toEqual({a: 1})
- toStrictEqual(value) - like toEqual but also checks for undefined properties and array holes

TRUTHINESS:
- toBeTruthy() / toBeFalsy() - checks JS truthiness
- toBeNull() / toBeUndefined() / toBeDefined()

NUMBERS:
- toBeGreaterThan(n) / toBeGreaterThanOrEqual(n)
- toBeLessThan(n) / toBeLessThanOrEqual(n)
- toBeCloseTo(n, digits) - for floating point: expect(0.1 + 0.2).toBeCloseTo(0.3)

STRINGS:
- toMatch(/regex/) - regex match: expect('team').toMatch(/tea/)
- toContain(string) - substring check

ARRAYS & ITERABLES:
- toContain(item) - checks if array includes item (uses toBe)
- toContainEqual(item) - deep equality version for objects in arrays
- toHaveLength(n) - checks .length property

OBJECTS:
- toHaveProperty(path, value?) - expect(obj).toHaveProperty('a.b', 2)
- toMatchObject(subset) - partial object match, great for API responses
- expect.objectContaining({key: value}) - inline partial match

EXCEPTIONS:
- toThrow() / toThrow('message') / toThrow(ErrorClass)
- IMPORTANT: wrap in arrow function: expect(() => fn()).toThrow()

ASYNC:
- resolves / rejects: await expect(promise).resolves.toBe('done')

MOCK MATCHERS:
- toHaveBeenCalled() / toHaveBeenCalledTimes(n)
- toHaveBeenCalledWith(arg1, arg2)
- toHaveBeenLastCalledWith(arg1)

NEGATION: Chain .not before any matcher: expect(value).not.toBe(3)

ASYMMETRIC MATCHERS (use inside other matchers):
- expect.any(Number) - matches any number
- expect.stringContaining('sub') - partial string
- expect.arrayContaining([1, 2]) - subset of array

Pro tip: Use toMatchObject and expect.objectContaining for API response testing - you do not need to match every field.`
    },
    {
      id: 'test-n3',
      title: 'React Testing Library Queries',
      category: 'testing',
      content: `React Testing Library provides queries to find elements the way users would. Understanding which query to use and when is critical for writing good React tests.

THE QUERY PRIORITY (use in this order):
1. getByRole - THE preferred query. Matches accessible roles (button, textbox, heading, link, etc.). Users and screen readers see roles. Example: screen.getByRole('button', { name: /submit/i })
2. getByLabelText - For form fields. Finds input by its associated label. Example: screen.getByLabelText('Email')
3. getByPlaceholderText - When there is no label (not ideal for a11y, but practical)
4. getByText - For non-interactive elements. Finds by visible text content. Example: screen.getByText('Welcome back')
5. getByDisplayValue - For inputs with pre-filled values
6. getByAltText - For images
7. getByTitle - For elements with title attribute
8. getByTestId - LAST RESORT. Uses data-testid attribute. Only when no accessible query works.

THREE QUERY VARIANTS:
- getBy... - Returns element or THROWS if not found. Use when element MUST exist.
- queryBy... - Returns element or NULL if not found. Use when testing element does NOT exist: expect(screen.queryByText('Error')).not.toBeInTheDocument()
- findBy... - Returns a PROMISE that resolves when element appears. Use for async UI: const el = await screen.findByText('Loaded!')

getAllBy / queryAllBy / findAllBy - Same but returns arrays when multiple matches expected.

COMMON PATTERNS:
- Testing a button click: await user.click(screen.getByRole('button', { name: /save/i }))
- Checking text appears: expect(screen.getByText('Success')).toBeInTheDocument()
- Verifying element removed: await waitFor(() => expect(screen.queryByText('Loading')).not.toBeInTheDocument())
- Waiting for async content: const item = await screen.findByRole('listitem')

USER EVENT vs FIRE EVENT:
- Always prefer userEvent over fireEvent. userEvent simulates real user behavior (focus, keyDown, keyUp, input, change) while fireEvent dispatches a single DOM event.
- const user = userEvent.setup() then await user.click(...), await user.type(input, 'text')

IMPORTANT GOTCHA: findBy has a default timeout of 1000ms. Use waitFor with custom timeout for slower async operations.`
    },
    {
      id: 'test-n4',
      title: 'MSW (Mock Service Worker)',
      category: 'testing',
      content: `Mock Service Worker (MSW) is a library that intercepts actual network requests at the service worker/node level. Unlike mocking fetch or axios directly, MSW works at the network boundary so your code runs exactly as it would in production.

WHY MSW OVER MANUAL MOCKING:
- Your code uses the real fetch/axios - no mocking implementation details
- Works in both browser (service worker) and Node (request interception)
- Same mock definitions work for tests AND during development
- Other libraries (React Query, SWR, Apollo) work without special setup

SETTING UP MSW FOR TESTS:
1. Define handlers - describe what your mock API returns:
   http.get('/api/users', () => {
     return HttpResponse.json([{ id: 1, name: 'Alice' }])
   })

2. Create server for Node tests:
   const server = setupServer(...handlers)
   beforeAll(() => server.listen())
   afterEach(() => server.resetHandlers())
   afterAll(() => server.close())

3. Override handlers per test for error scenarios:
   server.use(
     http.get('/api/users', () => {
       return new HttpResponse(null, { status: 500 })
     })
   )

HANDLER PATTERNS:
- http.get, http.post, http.put, http.delete, http.patch for REST
- graphql.query, graphql.mutation for GraphQL
- Access request body: async ({ request }) => { const body = await request.json() }
- Dynamic params: http.get('/api/users/:id', ({ params }) => { ... })
- Delay response: await delay(200) before returning

MSW V2 CHANGES (current):
- Uses standard Web API Request/Response objects
- http.get instead of rest.get
- HttpResponse.json() instead of ctx.json()
- No more res/req/ctx pattern

TESTING WORKFLOW WITH MSW:
1. Define happy-path handlers as defaults
2. Test happy path with default handlers
3. Use server.use() to override for error cases, loading states, empty states
4. server.resetHandlers() in afterEach restores defaults

This approach gives you the most realistic tests without hitting real APIs. Your components, hooks, and services all work exactly as they would in production - the mock is invisible to your application code.`
    },
    {
      id: 'test-n5',
      title: 'Test Coverage Best Practices',
      category: 'testing',
      content: `Code coverage measures how much of your source code executes during tests. It is a useful metric but widely misunderstood. Here is what you actually need to know.

THE FOUR COVERAGE METRICS:
- Line coverage: What percentage of lines were executed? The most common metric but also the least meaningful on its own.
- Branch coverage: What percentage of if/else, ternary, switch, and logical branches were taken? THIS IS THE MOST IMPORTANT ONE. You can have 100% line coverage but miss the else branch entirely.
- Function coverage: What percentage of functions were called? Helps catch dead code.
- Statement coverage: Similar to line coverage but accounts for multiple statements per line.

REALISTIC THRESHOLDS:
- 80% overall is a good target for most projects
- 90-95% for critical business logic (payments, auth, data processing)
- Do NOT aim for 100% globally - diminishing returns are real
- Set thresholds in CI to prevent coverage from dropping, not to chase a number

WHAT TO PRIORITIZE TESTING:
1. Business logic and domain rules (highest value)
2. Error handling and edge cases
3. Data transformations and validations
4. Integration points (API calls, DB queries)
5. Complex conditional logic

WHAT NOT TO OBSESS OVER:
- Simple getters/setters
- Framework boilerplate
- Type definitions
- Configuration files
- Generated code

MUTATION TESTING:
Regular coverage only tells you code ran, not that tests verified it. Mutation testing (tools: Stryker) modifies your source code (e.g., changes + to -, true to false) and reruns tests. If tests still pass after a mutation, your tests are weak for that code. Mutation score = killed mutants / total mutants.

PRACTICAL TIPS:
- Run coverage in CI, not as a local dev step (it slows down the feedback loop)
- Use coverage reports to find UNTESTED areas, not to prove quality
- Review coverage diffs in PRs rather than absolute numbers
- Exclude test files, mocks, types, and config from coverage reports
- Branch coverage catching missing else/catch blocks is where the real bugs hide

Remember: A test suite with 60% meaningful coverage is better than 95% coverage full of snapshot tests and trivial assertions. Quality over quantity.`
    }
  ],
  questions: [
    {
      id: 'test-q1',
      question: 'What is the difference between mocks, stubs, and spies in testing?',
      answer: `These are all "test doubles" - stand-ins for real dependencies:

**Spy**: Wraps a real function and records how it was called (arguments, call count, return values) WITHOUT changing its behavior. You use spies when you want the real code to run but need to verify it was called correctly. Example: jest.spyOn(console, 'log') - console.log still works, but you can check it was called.

**Stub**: Replaces a function with a predetermined return value. The real code never runs. You use stubs when you want to control what a dependency returns. Example: jest.fn().mockReturnValue(42) - always returns 42 regardless of input.

**Mock**: A stub that also includes built-in assertions about how it should be called. In practice with Jest, jest.fn() acts as both a stub and mock since you can set return values AND assert on calls. The term "mock" is often used loosely to mean any test double.

**Fake**: A lightweight working implementation. Example: an in-memory database instead of a real one. Fakes have real logic but are simpler than the production version.

Rule of thumb: Use spies to observe, stubs to control, mocks to verify, and fakes when you need working behavior without the real thing.`,
      difficulty: 'medium'
    },
    {
      id: 'test-q2',
      question: 'How do you properly test asynchronous code in JavaScript tests?',
      answer: `There are several patterns for testing async code:

**1. Return the promise**: The test runner waits for the returned promise to resolve.
test('fetches data', () => {
  return fetchData().then(data => expect(data).toBe('value'));
});

**2. async/await (preferred)**: Cleaner and more readable.
test('fetches data', async () => {
  const data = await fetchData();
  expect(data).toBe('value');
});

**3. resolves/rejects matchers**:
await expect(fetchData()).resolves.toBe('value');
await expect(badFetch()).rejects.toThrow('error');

**4. Fake timers for setTimeout/setInterval**:
jest.useFakeTimers();
const promise = delayedAction();
jest.advanceTimersByTime(1000);
await promise;
jest.useRealTimers();

**5. Callback-based (legacy)**: Use the done callback:
test('callback test', (done) => {
  fetchData((data) => {
    expect(data).toBe('value');
    done();
  });
});

Common mistakes: Forgetting to await/return a promise (test passes even if assertion fails), not cleaning up fake timers, and not handling rejected promises properly.`,
      difficulty: 'medium'
    },
    {
      id: 'test-q3',
      question: 'What is snapshot testing, and when should (or shouldn\'t) you use it?',
      answer: `Snapshot testing serializes the output of a piece of code (like a React component's rendered HTML) and saves it to a .snap file. On subsequent runs, it compares the current output to the saved snapshot and fails if they differ.

**How it works**:
expect(renderer.create(<Button label="Click" />).toJSON()).toMatchSnapshot();
First run creates the snapshot file. Future runs compare against it.

**When to use snapshots**:
- Catching unintended UI changes in stable components
- Verifying serializable data structures (API responses, config objects)
- Quick regression tests for components that rarely change

**When NOT to use snapshots**:
- Large snapshots (entire pages) - nobody reviews 500-line diffs meaningfully
- Rapidly changing components - you end up blindly updating snapshots with "u"
- As a replacement for behavioral tests - snapshots verify structure, not behavior
- When the snapshot is so complex that failures are hard to understand

**Best practices**:
- Keep snapshots small and focused (single component, not entire trees)
- Use inline snapshots (toMatchInlineSnapshot) for small outputs
- Always review snapshot changes in code review
- If you find yourself constantly updating snapshots without reading them, they are not adding value

Snapshots are a complement to behavioral tests, not a replacement. They work best as a "did something change unexpectedly?" safety net.`,
      difficulty: 'easy'
    },
    {
      id: 'test-q4',
      question: 'What is the "Testing Trophy" and how does it differ from the Testing Pyramid?',
      answer: `The Testing Trophy is a testing strategy proposed by Kent C. Dodds as an alternative to the traditional Testing Pyramid.

**Testing Pyramid** (traditional):
- Bottom (most): Unit tests
- Middle: Integration tests
- Top (fewest): E2E tests
- Emphasizes lots of small, fast, isolated unit tests as the foundation

**Testing Trophy** (modern):
- Bottom: Static analysis (TypeScript, ESLint) - catches typos and type errors
- Lower-middle: Unit tests (some)
- Upper-middle (MOST): Integration tests
- Top (few): E2E tests
- Emphasizes integration tests as the "sweet spot"

**Why the shift**: The argument is that unit tests can all pass while the app is broken because units were tested in isolation but fail when connected. Integration tests (e.g., rendering a full component with its child components and mocked API) give the highest confidence-to-cost ratio. They test realistic scenarios without the speed and flakiness penalty of E2E tests.

**Key philosophy**: "Write tests. Not too many. Mostly integration." Tests should resemble the way your software is used. Testing implementation details (internal state, method calls) makes tests fragile.

**In practice**: Use TypeScript for static checks, write integration tests for most features (React Testing Library renders real components), add unit tests for complex pure logic, and use E2E only for critical user flows.

Neither approach is universally correct - the right balance depends on your application type, team size, and risk tolerance.`,
      difficulty: 'medium'
    },
    {
      id: 'test-q5',
      question: 'Explain the difference between getBy, queryBy, and findBy in React Testing Library.',
      answer: `These are the three query variants in React Testing Library, each with a distinct use case:

**getBy...** (synchronous, throws on miss):
- Returns the element if found, THROWS an error if not found or if multiple found
- Use when you EXPECT the element to be in the DOM right now
- Example: screen.getByRole('button', { name: /submit/i })
- If it throws, the test fails with a helpful error message showing the DOM

**queryBy...** (synchronous, returns null on miss):
- Returns the element if found, returns NULL if not found
- Use when you want to ASSERT an element is NOT present
- Example: expect(screen.queryByText('Error message')).not.toBeInTheDocument()
- This is the ONLY way to test for absence - getBy would throw before the assertion runs

**findBy...** (asynchronous, returns promise):
- Returns a promise that resolves when the element appears in the DOM
- Internally uses waitFor + getBy with polling
- Use for elements that appear AFTER an async operation (API call, state update, animation)
- Example: const item = await screen.findByText('Data loaded')
- Default timeout is 1000ms, rejects if element never appears

**Choosing the right query**:
- Element should be there now -> getBy
- Element should NOT be there -> queryBy
- Element will appear after async work -> findBy

All three have "All" variants (getAllBy, queryAllBy, findAllBy) for when multiple matching elements are expected.`,
      difficulty: 'easy'
    },
    {
      id: 'test-q6',
      question: 'How do you test custom React hooks?',
      answer: `Custom hooks cannot be called outside of a React component, so you need special utilities to test them:

**Method 1: renderHook (preferred)**
The @testing-library/react package provides renderHook:

import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

test('should increment counter', () => {
  const { result } = renderHook(() => useCounter(0));
  expect(result.current.count).toBe(0);
  act(() => { result.current.increment(); });
  expect(result.current.count).toBe(1);
});

- result.current always has the latest return value
- Wrap state updates in act() to flush React updates
- Pass a wrapper option for context providers:
  renderHook(() => useAuth(), { wrapper: AuthProvider })

**Method 2: Test through a component**
Instead of testing the hook directly, render a component that uses it and test the resulting UI. This is often better because it tests the hook in a realistic context.

**When to use which**:
- renderHook: For reusable hooks with complex logic (state machines, data fetching, form handling)
- Component test: For hooks tightly coupled to specific UI behavior

**Testing hooks with dependencies**:
- Hooks that call APIs: mock the API with MSW or jest.mock
- Hooks that use context: wrap with the provider in renderHook's wrapper option
- Hooks with timers: use fake timers and advance them

**Common pitfalls**:
- Forgetting act() around state updates causes warnings and stale values
- Testing implementation details instead of the hook's public API
- Not cleaning up effects (renderHook handles this via unmount())`,
      difficulty: 'hard'
    },
    {
      id: 'test-q7',
      question: 'What causes flaky tests and how do you fix them?',
      answer: `Flaky tests pass and fail intermittently without code changes. They destroy team confidence in the test suite. Here are the main causes and fixes:

**1. Timing and race conditions**:
- Cause: Test assumes async work completes within a fixed time, or depends on execution order
- Fix: Use proper async utilities (findBy, waitFor) instead of fixed delays. Never use setTimeout in tests. Use fake timers for time-dependent code.

**2. Shared mutable state**:
- Cause: Tests modify global state, module-level variables, or shared database records
- Fix: Reset state in beforeEach/afterEach. Use test isolation - each test should set up its own data. Use unique identifiers per test.

**3. Test order dependency**:
- Cause: Test B relies on state created by Test A
- Fix: Each test must be independently runnable. Run tests in random order to detect this (jest --randomize).

**4. Network dependencies**:
- Cause: Tests hit real APIs that are slow, rate-limited, or occasionally down
- Fix: Mock external services with MSW or similar. For integration tests, use local containers (testcontainers).

**5. Non-deterministic data**:
- Cause: Tests use Date.now(), Math.random(), or auto-generated IDs that change between runs
- Fix: Mock Date and Math.random. Use deterministic seeds. Use toMatchObject for partial matching instead of exact equality.

**6. Resource leaks**:
- Cause: Open handles (DB connections, timers, subscriptions) leak between tests
- Fix: Proper cleanup in afterEach. Jest's --detectOpenHandles flag helps find leaks.

**7. Environment differences**:
- Cause: Test passes locally but fails in CI due to timezone, locale, OS, or resource limits
- Fix: Use UTC for dates, normalize paths, set explicit locales, increase CI timeouts.

**Strategy**: Quarantine flaky tests (skip and create a ticket), fix them promptly, and never let flaky tests stay in the suite long enough to become "normal."`,
      difficulty: 'hard'
    }
  ]
};
