import { Topic } from '../../types';

export const backendTopic: Topic = {
  id: 'backend',
  title: 'Backend (Node.js)',
  icon: 'BE',
  color: '#68a063',
  accentColor: '#4e8a48',
  description: 'Build robust server-side applications with Node.js, Express, and modern backend patterns.',
  subtopics: [
    {
      id: 'be-getting-started',
      title: 'Getting Started with Node.js',
      description: 'Installation with nvm, creating your first server, understanding package.json, npm scripts, and module systems.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Install Node.js with nvm (5 minutes)',
          content: 'Use nvm (Node Version Manager) to install and manage multiple Node.js versions. This avoids permission issues and lets you switch versions per project.',
          code: `# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Install latest LTS version
nvm install --lts

# Switch versions
nvm use 20
nvm alias default 20

# Verify installation
node -v
npm -v`,
          language: 'bash',
          tip: 'Always use nvm instead of installing Node.js directly — it saves you from permission headaches and lets you test across versions.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Initialize a Project with package.json (5 minutes)',
          content: 'npm init creates a package.json that tracks your dependencies, scripts, and metadata. Use -y for defaults. Add "type": "module" to use ES module imports.',
          code: `# Create project
mkdir my-server && cd my-server
npm init -y

# Add ESM support and useful scripts
# In package.json:
{
  "name": "my-server",
  "type": "module",
  "scripts": {
    "start": "node src/index.js",
    "dev": "node --watch src/index.js",
    "build": "tsc",
    "test": "vitest"
  }
}`,
          language: 'bash',
          tip: 'Use "type": "module" in package.json for ESM imports. CommonJS uses require()/module.exports, ESM uses import/export.'
        },
        {
          emoji: '🚀',
          title: 'Step 3: Create Your First HTTP Server (10 minutes)',
          content: 'Node.js has a built-in http module that lets you create a server without any framework. This is the foundation that Express builds upon.',
          code: `import http from 'node:http';

const server = http.createServer((req, res) => {
  if (req.url === '/api/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', uptime: process.uptime() }));
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});`,
          language: 'typescript',
          tip: 'Use nodemon or the built-in --watch flag (Node 18+) for auto-restart during development.'
        },
        {
          emoji: '💡',
          title: 'Step 4: Understand Module Systems (5 minutes)',
          content: 'Node.js supports two module systems: CommonJS (require/module.exports) and ESM (import/export). ESM is the modern standard — use it for new projects.',
          code: `// CommonJS (legacy)
const fs = require('fs');
module.exports = { myFunction };

// ESM (modern — requires "type": "module" in package.json)
import fs from 'node:fs';
export function myFunction() {}

// npx runs packages without installing globally
npx create-express-app my-app`,
          language: 'typescript'
        }
      ]
    },
    {
      id: 'be-node',
      title: 'Node.js Core',
      description: 'Event loop phases, libuv internals, streams, buffers, worker threads, and the differences between process.nextTick and setImmediate.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Understand the Event Loop Phases (10 minutes)',
          content: 'The event loop has 6 phases: timers → pending callbacks → idle/prepare → poll → check → close callbacks. Microtasks (nextTick, Promises) run between every phase.',
          code: `import { setImmediate } from 'node:timers';

console.log('1. Synchronous');

setTimeout(() => console.log('2. setTimeout (timers phase)'), 0);
setImmediate(() => console.log('3. setImmediate (check phase)'));
process.nextTick(() => console.log('4. nextTick (microtask)'));
Promise.resolve().then(() => console.log('5. Promise (microtask)'));

console.log('6. Synchronous end');

// Output order: 1, 6, 4, 5, 2, 3
// Sync first, then microtasks (nextTick before Promises),
// then timers, then check phase`,
          language: 'typescript',
          tip: 'process.nextTick() fires before Promises. Recursive nextTick can starve the event loop — prefer setImmediate for recursive callbacks.'
        },
        {
          emoji: '⚡',
          title: 'Step 2: Streams and Buffers (10 minutes)',
          content: 'Streams process data in chunks without loading everything into memory. Four types: Readable, Writable, Transform, Duplex. Buffers hold raw binary data.',
          code: `import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { createGzip } from 'node:zlib';

// Stream a file through gzip compression
await pipeline(
  createReadStream('input.txt'),
  createGzip(),
  createWriteStream('input.txt.gz')
);

// Buffer basics
const buf = Buffer.from('Hello, Node.js!', 'utf-8');
console.log(buf.length);         // 15 bytes
console.log(buf.toString('hex')); // hex representation`,
          language: 'typescript',
          tip: 'Always use stream.pipeline() instead of .pipe() — it handles backpressure and cleanup automatically.'
        },
        {
          emoji: '🛠️',
          title: 'Step 3: Worker Threads for CPU-Intensive Work (10 minutes)',
          content: 'Worker threads run JavaScript in parallel threads, ideal for CPU-heavy tasks like image processing or data crunching without blocking the event loop.',
          code: `import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';

if (isMainThread) {
  // Main thread — spawn a worker
  const worker = new Worker(new URL(import.meta.url), {
    workerData: { num: 40 }
  });
  worker.on('message', (result) => console.log('Fibonacci:', result));
  worker.on('error', (err) => console.error(err));
} else {
  // Worker thread — do heavy computation
  function fibonacci(n: number): number {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
  }
  parentPort?.postMessage(fibonacci(workerData.num));
}`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 4: Debugging with --inspect (5 minutes)',
          content: 'Use the --inspect flag to attach Chrome DevTools or VS Code debugger to a running Node.js process for step-through debugging.',
          code: `# Start with debugger
node --inspect src/index.js

# Break on first line
node --inspect-brk src/index.js

# Then open chrome://inspect in Chrome
# Or use VS Code launch.json with "attach" config

# libuv thread pool — increase for heavy I/O
UV_THREADPOOL_SIZE=8 node src/index.js`,
          language: 'bash',
          tip: 'The default libuv thread pool size is 4. Increase UV_THREADPOOL_SIZE for apps with heavy file system or DNS operations.'
        }
      ]
    },
    {
      id: 'be-express',
      title: 'Express.js Fundamentals',
      description: 'Creating an Express app, routing, middleware chain, request/response objects, serving static files, and template engines.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Create an Express App (5 minutes)',
          content: 'Install Express and create a basic application. express() creates an app instance, app.listen() starts the server.',
          code: `npm install express
npm install -D @types/express typescript

// src/app.ts
import express from 'express';

const app = express();

// Built-in middleware
app.use(express.json());              // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse form data
app.use(express.static('public'));    // Serve static files

app.get('/', (req, res) => {
  res.json({ message: 'Hello from Express!' });
});

app.listen(3000, () => console.log('Server running on port 3000'));`,
          language: 'typescript',
          tip: 'Always register express.json() before your routes, otherwise req.body will be undefined.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Routing and Route Parameters (10 minutes)',
          content: 'Express routes are defined with HTTP method + path. Use req.params for URL parameters, req.query for query strings, req.body for request body.',
          code: `import express from 'express';
const router = express.Router();

// GET /api/users?page=1&limit=10
router.get('/', (req, res) => {
  const { page = '1', limit = '10' } = req.query;
  res.json({ page: Number(page), limit: Number(limit), users: [] });
});

// GET /api/users/:id
router.get('/:id', (req, res) => {
  const { id } = req.params;
  res.json({ id, name: 'John Doe' });
});

// POST /api/users
router.post('/', (req, res) => {
  const { name, email } = req.body;
  res.status(201).json({ id: '1', name, email });
});

export { router as userRouter };`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Modular Routes with express.Router() (5 minutes)',
          content: 'Router instances let you split routes into separate files. Mount them on a base path with app.use().',
          code: `// src/routes/index.ts
import express from 'express';
import { userRouter } from './users';
import { postRouter } from './posts';

const apiRouter = express.Router();
apiRouter.use('/users', userRouter);
apiRouter.use('/posts', postRouter);

export { apiRouter };

// src/app.ts
import { apiRouter } from './routes';
app.use('/api/v1', apiRouter);
// Now: GET /api/v1/users, POST /api/v1/posts, etc.`,
          language: 'typescript',
          tip: 'Keep route files thin — they should only parse the request and call a service. Business logic belongs in the service layer.'
        },
        {
          emoji: '🚀',
          title: 'Step 4: Response Methods and Status Codes (5 minutes)',
          content: 'Express provides convenient response methods: res.json(), res.status(), res.redirect(), res.sendFile(), and more.',
          code: `// Common response patterns
app.get('/api/data', (req, res) => {
  res.json({ data: [] });                // 200 + JSON
});

app.post('/api/items', (req, res) => {
  res.status(201).json({ id: '1' });     // 201 Created
});

app.delete('/api/items/:id', (req, res) => {
  res.status(204).send();                // 204 No Content
});

app.get('/old-page', (req, res) => {
  res.redirect(301, '/new-page');        // 301 Redirect
});`,
          language: 'typescript'
        }
      ]
    },
    {
      id: 'be-rest-api',
      title: 'REST API Design',
      description: 'Resource naming conventions, HTTP methods, status codes, pagination strategies, filtering, sorting, HATEOAS, and API versioning.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Resource Naming and HTTP Methods (5 minutes)',
          content: 'Use plural nouns for resources (/users, /posts). HTTP methods convey actions: GET (read), POST (create), PUT (replace), PATCH (update), DELETE (remove). Never put verbs in URLs.',
          code: `// Good REST design
// GET    /api/v1/users          → List users
// POST   /api/v1/users          → Create user
// GET    /api/v1/users/:id      → Get one user
// PUT    /api/v1/users/:id      → Full replace
// PATCH  /api/v1/users/:id      → Partial update
// DELETE /api/v1/users/:id      → Delete user
// GET    /api/v1/users/:id/posts → Nested resource

// Bad: /api/getUsers, /api/createUser, /api/deleteUser/1`,
          language: 'typescript',
          tip: 'Nest related resources max 1 level deep: /users/:id/posts is fine, but /users/:id/posts/:pid/comments is too deep.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Pagination Strategies (10 minutes)',
          content: 'Cursor-based pagination scales better for large datasets. Offset-based is simpler but expensive for deep pages.',
          code: `// Cursor-based pagination (preferred)
router.get('/posts', async (req, res) => {
  const { cursor, limit = '20', sort = '-createdAt' } = req.query;
  const posts = []; // fetch from DB with cursor
  const nextCursor = posts.length ? posts[posts.length - 1].id : null;

  res.json({
    data: posts,
    pagination: { nextCursor, limit: Number(limit), hasMore: !!nextCursor },
    _links: {
      self: \`/api/v1/posts?cursor=\${cursor}&limit=\${limit}\`,
      next: nextCursor ? \`/api/v1/posts?cursor=\${nextCursor}&limit=\${limit}\` : null,
    },
  });
});`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Status Codes and Error Responses (5 minutes)',
          content: 'Use correct HTTP status codes: 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 500 Server Error.',
          code: `// POST /api/v1/posts → 201 Created
router.post('/posts', async (req, res) => {
  const post = { id: '1', ...req.body, createdAt: new Date() };
  res.status(201).json({ data: post });
});

// Consistent error response shape
// {
//   "error": {
//     "code": "VALIDATION_ERROR",
//     "message": "Invalid input",
//     "details": [{ "field": "email", "message": "Must be valid email" }]
//   }
// }`,
          language: 'typescript',
          tip: 'Version APIs via URL prefix (/api/v1/users) or Accept header. URL prefix is simpler and more common.'
        },
        {
          emoji: '💡',
          title: 'Step 4: Filtering, Sorting, and HATEOAS (5 minutes)',
          content: 'Support filtering via query params, sorting with +/- prefix, and include HATEOAS links so clients can discover related actions.',
          code: `// GET /api/v1/users?role=admin&active=true&sort=-createdAt,+name
router.get('/users', async (req, res) => {
  const { role, active, sort = '-createdAt' } = req.query;

  // Parse sort: "-createdAt" → { createdAt: 'desc' }
  const orderBy = String(sort).split(',').map(field => {
    const dir = field.startsWith('-') ? 'desc' : 'asc';
    const name = field.replace(/^[+-]/, '');
    return { [name]: dir };
  });

  const users = []; // query with filters + orderBy
  res.json({
    data: users,
    _links: {
      self: '/api/v1/users',
      create: { href: '/api/v1/users', method: 'POST' },
    },
  });
});`,
          language: 'typescript'
        }
      ]
    },
    {
      id: 'be-auth',
      title: 'Authentication & Security',
      description: 'JWT access and refresh tokens, OAuth2 flows, bcrypt password hashing, Passport.js, CORS, Helmet, rate limiting, and CSRF protection.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Password Hashing with bcrypt (5 minutes)',
          content: 'Never store plain text passwords. Use bcrypt to hash passwords with a salt. Use 10-12 salt rounds for a good speed/security balance.',
          code: `import bcrypt from 'bcrypt';

// Hash password before storing
async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12); // 12 salt rounds
}

// Verify password on login
async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

// Usage in register route
const hashedPassword = await hashPassword(req.body.password);
await db.createUser({ email, password: hashedPassword });`,
          language: 'typescript',
          tip: 'bcrypt is intentionally slow — that is the point. It makes brute-force attacks computationally expensive.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: JWT Access and Refresh Tokens (10 minutes)',
          content: 'Use short-lived access tokens (15 min) paired with long-lived refresh tokens (7 days). Store refresh tokens in httpOnly cookies.',
          code: `import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET!;

// Generate token pair
function generateTokens(userId: string) {
  const accessToken = jwt.sign({ sub: userId }, JWT_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ sub: userId, type: 'refresh' }, JWT_SECRET, { expiresIn: '7d' });
  return { accessToken, refreshToken };
}

// Auth middleware
function authenticate(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing token' });
  try {
    const payload = jwt.verify(header.slice(7), JWT_SECRET);
    (req as any).userId = (payload as any).sub;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}`,
          language: 'typescript'
        },
        {
          emoji: '🛠️',
          title: 'Step 3: CORS, Helmet, and Rate Limiting (10 minutes)',
          content: 'Helmet sets security headers. CORS controls which origins can access your API. Rate limiting prevents brute-force and DDoS attacks.',
          code: `import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

// Security headers
app.use(helmet());

// CORS — never use '*' in production
app.use(cors({
  origin: ['https://myapp.com'],
  credentials: true,
  maxAge: 86400,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100,
  standardHeaders: true,
  message: { error: 'Too many requests' },
});
app.use('/api/', limiter);

// Stricter for auth
const authLimiter = rateLimit({ windowMs: 60 * 1000, max: 5 });
app.use('/api/auth/login', authLimiter);`,
          language: 'typescript',
          tip: 'OAuth2 flows: Authorization Code (server apps), PKCE (SPAs/mobile), Client Credentials (machine-to-machine).'
        }
      ]
    },
    {
      id: 'be-database',
      title: 'Database Integration',
      description: 'Connecting to PostgreSQL with pg, MongoDB with Mongoose, connection pooling, parameterized queries, migrations, and seeds.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Connection Pooling with PostgreSQL (10 minutes)',
          content: 'Use connection pooling (pg.Pool) to reuse database connections. Always use parameterized queries to prevent SQL injection.',
          code: `import pg from 'pg';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,           // max connections in pool
  idleTimeoutMillis: 30000,
});

// Safe parameterized query — prevents SQL injection
async function getUserByEmail(email: string) {
  const { rows } = await pool.query(
    'SELECT id, name, email FROM users WHERE email = $1',
    [email]
  );
  return rows[0] ?? null;
}`,
          language: 'typescript',
          tip: 'Never interpolate user input into SQL strings. Always use $1, $2 placeholders with pg or ? with mysql2.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Transactions for Atomic Operations (10 minutes)',
          content: 'Use transactions (BEGIN/COMMIT/ROLLBACK) when multiple queries must succeed or fail together. Always release the client in a finally block.',
          code: `async function transferFunds(fromId: string, toId: string, amount: number) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(
      'UPDATE accounts SET balance = balance - $1 WHERE id = $2',
      [amount, fromId]
    );
    await client.query(
      'UPDATE accounts SET balance = balance + $1 WHERE id = $2',
      [amount, toId]
    );
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}`,
          language: 'typescript'
        },
        {
          emoji: '📦',
          title: 'Step 3: MongoDB with Mongoose (10 minutes)',
          content: 'Mongoose provides schemas, validation, and methods for MongoDB. Define document structure with a schema, create a model, and query with it.',
          code: `import mongoose from 'mongoose';

await mongoose.connect(process.env.MONGODB_URI!);

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 2 },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now },
});

userSchema.index({ email: 1 });

const User = mongoose.model('User', userSchema);

// Query
const admins = await User.find({ role: 'admin' }).sort('-createdAt').limit(10);`,
          language: 'typescript',
          tip: 'Use migrations (knex migrate, prisma migrate) to track schema changes in version-controlled files.'
        }
      ]
    },
    {
      id: 'be-orm',
      title: 'ORM & Query Builders',
      description: 'Prisma schema, client, and migrations. Drizzle ORM, TypeORM basics. Raw SQL vs ORM trade-offs, the N+1 problem, and eager vs lazy loading.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Prisma Schema and Migrations (10 minutes)',
          content: 'Prisma uses a declarative schema.prisma file to define models and relations, then generates a type-safe client. Use prisma migrate dev to create and apply migrations.',
          code: `# Install Prisma
npm install prisma @prisma/client
npx prisma init

# schema.prisma
# model User {
#   id    String  @id @default(cuid())
#   email String  @unique
#   name  String
#   posts Post[]
# }
# model Post {
#   id       String @id @default(cuid())
#   title    String
#   author   User   @relation(fields: [authorId], references: [id])
#   authorId String
# }

# Run migration
npx prisma migrate dev --name init
npx prisma generate`,
          language: 'bash',
          tip: 'prisma migrate dev creates migration files; prisma db push syncs schema without creating migration files (good for prototyping).'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Querying with Prisma Client (10 minutes)',
          content: 'The generated Prisma client provides type-safe queries. Use include to eager-load relations and avoid the N+1 problem.',
          code: `import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Avoid N+1: use include to eager-load relations
async function getUsersWithPosts() {
  return prisma.user.findMany({
    include: { posts: { orderBy: { title: 'asc' }, take: 10 } },
  });
}

// Create with nested relation
async function createUserWithPost(email: string, name: string, postTitle: string) {
  return prisma.user.create({
    data: {
      email, name,
      posts: { create: { title: postTitle } },
    },
    include: { posts: true },
  });
}`,
          language: 'typescript'
        },
        {
          emoji: '💡',
          title: 'Step 3: ORM vs Raw SQL Trade-offs (5 minutes)',
          content: 'ORMs add abstraction but may generate suboptimal SQL. Profile queries and use raw SQL for performance-critical paths. Drizzle ORM maps closely to SQL syntax for those who prefer control.',
          code: `// Drizzle ORM — SQL-like syntax
import { drizzle } from 'drizzle-orm/node-postgres';
import { pgTable, text, timestamp } from 'drizzle-orm/pg-core';

const users = pgTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').unique().notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

const db = drizzle(pool);
const result = await db.select().from(users).where(eq(users.email, 'a@b.com'));

// Raw SQL with Prisma for hot paths
const heavy = await prisma.$queryRaw\`
  SELECT u.*, COUNT(p.id) as post_count
  FROM users u LEFT JOIN posts p ON p.author_id = u.id
  GROUP BY u.id ORDER BY post_count DESC LIMIT 10
\`;`,
          language: 'typescript',
          tip: 'Always run migrations in CI/CD to ensure the database schema matches the application code.'
        }
      ]
    },
    {
      id: 'be-middleware',
      title: 'Middleware & Error Handling',
      description: 'Custom middleware functions, Express error-handling middleware (4 parameters), async error wrappers, express-async-errors, and input validation with Zod and Joi.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Writing Custom Middleware (5 minutes)',
          content: 'Middleware functions receive (req, res, next). Call next() to pass control to the next handler. If you don\'t call next(), the request hangs.',
          code: `import { Request, Response, NextFunction } from 'express';

// Logging middleware
function logger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(\`\${req.method} \${req.url} \${res.statusCode} \${ms}ms\`);
  });
  next(); // MUST call next()
}

// Apply to all routes
app.use(logger);`,
          language: 'typescript',
          tip: 'Middleware runs in the order it is registered. Always register error handlers last.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Input Validation with Zod (10 minutes)',
          content: 'Zod provides TypeScript-first schema validation with automatic type inference. Validate request body, params, and query in middleware before the route handler runs.',
          code: `import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

const CreateUserSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  age: z.number().int().min(18).optional(),
});

// Validation middleware factory
function validate(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: result.error.flatten().fieldErrors,
      });
    }
    req.body = result.data;
    next();
  };
}

// Usage: router.post('/users', validate(CreateUserSchema), createUser);`,
          language: 'typescript'
        },
        {
          emoji: '🚀',
          title: 'Step 3: Error-Handling Middleware (10 minutes)',
          content: 'Express error handlers MUST have 4 parameters: (err, req, res, next). Express checks the function\'s .length property to identify error handlers. Register them last.',
          code: `// Error-handling middleware (must have 4 params)
function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction) {
  console.error(err.stack);

  // Custom AppError with status code
  if ('statusCode' in err) {
    return res.status((err as any).statusCode).json({
      error: { code: (err as any).code, message: err.message },
    });
  }

  // Unknown errors — don't leak details
  res.status(500).json({ error: err.message || 'Internal Server Error' });
}

// Async wrapper — catches rejected promises
const asyncHandler = (fn: Function) =>
  (req: Request, res: Response, next: NextFunction) =>
    Promise.resolve(fn(req, res, next)).catch(next);

// Or just: import 'express-async-errors';`,
          language: 'typescript',
          tip: 'Return consistent error shapes: { error: string, details?: any, statusCode: number }.'
        }
      ]
    },
    {
      id: 'be-files',
      title: 'File Handling & Streams',
      description: 'The fs module, reading and writing files, stream pipelines, multer for file uploads, serving static files, and streaming large responses.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Async File Operations with fs/promises (5 minutes)',
          content: 'Use fs/promises for async file operations. Avoid the synchronous fs methods (readFileSync) in production — they block the event loop.',
          code: `import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';

// Read a file
const data = await readFile('config.json', 'utf-8');
const config = JSON.parse(data);

// Write a file
await writeFile('output.json', JSON.stringify(config, null, 2));

// Create directory recursively
await mkdir('uploads/images', { recursive: true });

// List directory contents
const files = await readdir('uploads');`,
          language: 'typescript',
          tip: 'Use createReadStream() for large files instead of readFile() — it processes data in chunks without loading everything into memory.'
        },
        {
          emoji: '📦',
          title: 'Step 2: File Uploads with Multer (10 minutes)',
          content: 'Multer is Express middleware for handling multipart/form-data (file uploads). Configure storage, file size limits, and file type filters.',
          code: `import express from 'express';
import multer from 'multer';

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/png', 'image/jpeg', 'application/pdf'];
    cb(null, allowed.includes(file.mimetype));
  },
});

const app = express();

// Single file upload
app.post('/upload', upload.single('file'), (req, res) => {
  res.json({ filename: req.file?.filename, size: req.file?.size });
});

// Multiple files
app.post('/gallery', upload.array('photos', 10), (req, res) => {
  const files = (req.files as Express.Multer.File[]) ?? [];
  res.json({ count: files.length });
});`,
          language: 'typescript'
        },
        {
          emoji: '🚀',
          title: 'Step 3: Streaming Large Files to Clients (10 minutes)',
          content: 'Use stream.pipeline() to connect readable streams to the response. This handles backpressure and cleanup automatically.',
          code: `import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';

// Stream a large file to client
app.get('/download/:name', async (req, res) => {
  const path = \`uploads/\${req.params.name}\`;
  const info = await stat(path);
  res.setHeader('Content-Length', info.size);
  res.setHeader('Content-Disposition', \`attachment; filename="\${req.params.name}"\`);
  await pipeline(createReadStream(path), res);
});`,
          language: 'typescript',
          tip: 'Always set Content-Length and Content-Disposition headers when streaming file downloads.'
        }
      ]
    },
    {
      id: 'be-websockets',
      title: 'WebSockets & Real-time',
      description: 'The ws library, Socket.io rooms and namespaces, broadcasting, reconnection strategies, and scaling WebSockets with a Redis adapter.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: WebSocket Basics with ws Library (5 minutes)',
          content: 'WebSockets provide full-duplex communication over a single TCP connection. The ws library is a lightweight, spec-compliant implementation.',
          code: `import { WebSocketServer } from 'ws';
import http from 'node:http';

const server = http.createServer();
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log('Client connected');

  ws.on('message', (data) => {
    const message = data.toString();
    console.log('Received:', message);
    ws.send(\`Echo: \${message}\`);
  });

  ws.on('close', () => console.log('Client disconnected'));
  ws.on('error', (err) => console.error('WS error:', err));
});

server.listen(3001);`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Socket.io with Rooms and Broadcasting (10 minutes)',
          content: 'Socket.io adds rooms, namespaces, auto-reconnection, and fallback transports on top of WebSockets. Rooms let you broadcast to subsets of clients.',
          code: `import { Server } from 'socket.io';
import http from 'node:http';

const httpServer = http.createServer();
const io = new Server(httpServer, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  console.log(\`Connected: \${socket.id}\`);

  // Join a room
  socket.on('join-room', (room: string) => {
    socket.join(room);
    socket.to(room).emit('user-joined', { userId: socket.id });
  });

  // Broadcast message to room
  socket.on('message', ({ room, text }: { room: string; text: string }) => {
    io.to(room).emit('message', { userId: socket.id, text, timestamp: Date.now() });
  });

  socket.on('disconnect', () => {
    console.log(\`Disconnected: \${socket.id}\`);
  });
});

httpServer.listen(3001);`,
          language: 'typescript',
          tip: 'Use namespaces (/chat, /admin) to partition a single Socket.io server into separate communication channels.'
        },
        {
          emoji: '🚀',
          title: 'Step 3: Scaling with Redis Adapter (5 minutes)',
          content: 'To scale WebSocket servers across multiple processes or machines, use the @socket.io/redis-adapter to share state via Redis pub/sub.',
          code: `import { Server } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';

const pubClient = createClient({ url: process.env.REDIS_URL });
const subClient = pubClient.duplicate();
await Promise.all([pubClient.connect(), subClient.connect()]);

const io = new Server(httpServer);
io.adapter(createAdapter(pubClient, subClient));

// Now events are broadcast across all server instances
// Each process can handle connections independently
// Redis pub/sub syncs room state and messages`,
          language: 'typescript',
          tip: 'Always handle disconnect, error, and reconnect events for robust real-time apps.'
        }
      ]
    },
    {
      id: 'be-patterns',
      title: 'Design Patterns',
      description: 'Repository pattern, service layer, dependency injection, event-driven architecture with EventEmitter, middleware pattern, and factory pattern.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Repository Pattern (10 minutes)',
          content: 'The Repository pattern abstracts data access behind an interface, making it easy to swap databases or mock in tests.',
          code: `// Define interface — not tied to any database
interface UserRepository {
  findById(id: string): Promise<User | null>;
  create(data: CreateUserDTO): Promise<User>;
}

// Implementation with Prisma
class PrismaUserRepository implements UserRepository {
  constructor(private prisma: PrismaClient) {}

  async findById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async create(data: CreateUserDTO) {
    return this.prisma.user.create({ data });
  }
}

// For tests — in-memory implementation
class InMemoryUserRepository implements UserRepository {
  private users: User[] = [];
  async findById(id: string) { return this.users.find(u => u.id === id) ?? null; }
  async create(data: CreateUserDTO) {
    const user = { id: crypto.randomUUID(), ...data };
    this.users.push(user);
    return user;
  }
}`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Service Layer and Dependency Injection (10 minutes)',
          content: 'The Service layer contains business logic. Controllers stay thin. Dependency Injection passes dependencies as constructor params instead of importing them directly.',
          code: `// Service depends on interface, not implementation
class UserService {
  constructor(private userRepo: UserRepository) {}

  async getUser(id: string) {
    const user = await this.userRepo.findById(id);
    if (!user) throw new NotFoundError('User not found');
    return user;
  }

  async createUser(data: CreateUserDTO) {
    return this.userRepo.create(data);
  }
}

// Compose at startup (composition root)
const userRepo = new PrismaUserRepository(prisma);
const userService = new UserService(userRepo);

// In tests
const fakeRepo = new InMemoryUserRepository();
const testService = new UserService(fakeRepo);`,
          language: 'typescript',
          tip: 'Combine patterns: controllers → services → repositories, with events for cross-cutting concerns like logging and notifications.'
        },
        {
          emoji: '⚡',
          title: 'Step 3: EventEmitter for Decoupled Side Effects (5 minutes)',
          content: 'EventEmitter enables publish/subscribe within a process. Use it to decouple side effects like sending emails or updating caches from core business logic.',
          code: `import { EventEmitter } from 'node:events';

const appEvents = new EventEmitter();

// Register listeners (in separate modules)
appEvents.on('user:created', async (user: User) => {
  await sendWelcomeEmail(user.email);
});

appEvents.on('user:created', async (user: User) => {
  await analytics.track('signup', { userId: user.id });
});

// Emit in service — doesn't need to know about email/analytics
class UserService {
  async createUser(data: CreateUserDTO) {
    const user = await this.userRepo.create(data);
    appEvents.emit('user:created', user); // fire and forget
    return user;
  }
}`,
          language: 'typescript'
        }
      ]
    },
    {
      id: 'be-performance',
      title: 'Performance & Scaling',
      description: 'Node.js clustering, PM2 process manager, caching with Redis, connection pooling, compression, profiling with clinic.js, and load testing with k6.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Clustering and PM2 (10 minutes)',
          content: 'The cluster module forks worker processes to use all CPU cores. PM2 provides process management, clustering, and zero-downtime reloads in production.',
          code: `import cluster from 'node:cluster';
import { cpus } from 'node:os';

if (cluster.isPrimary) {
  const numCPUs = cpus().length;
  console.log(\`Primary \${process.pid} forking \${numCPUs} workers\`);
  for (let i = 0; i < numCPUs; i++) cluster.fork();
  cluster.on('exit', (worker) => {
    console.log(\`Worker \${worker.process.pid} died, restarting...\`);
    cluster.fork();
  });
} else {
  // Each worker runs the server
  app.listen(3000);
}

// Or use PM2 (easier):
// pm2 start src/index.js -i max     → cluster mode, all cores
// pm2 reload app                     → zero-downtime restart
// pm2 logs                           → view logs
// pm2 monit                          → monitor CPU/memory`,
          language: 'typescript'
        },
        {
          emoji: '⚡',
          title: 'Step 2: Redis Cache-Aside Pattern (10 minutes)',
          content: 'Redis caching reduces database load. Cache-aside: check cache → miss → query DB → set cache. Invalidate on update.',
          code: `import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);
const CACHE_TTL = 300; // 5 minutes

async function getCachedUser(id: string): Promise<User | null> {
  const cacheKey = \`user:\${id}\`;

  // 1. Check cache
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  // 2. Cache miss — query database
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) return null;

  // 3. Populate cache
  await redis.set(cacheKey, JSON.stringify(user), 'EX', CACHE_TTL);
  return user;
}

// Invalidate on update
async function updateUser(id: string, data: Partial<User>) {
  const user = await prisma.user.update({ where: { id }, data });
  await redis.del(\`user:\${id}\`);
  return user;
}`,
          language: 'typescript',
          tip: 'Use compression middleware (gzip/brotli) to reduce response sizes by 60-80% for text content.'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Profiling and Load Testing (5 minutes)',
          content: 'Use clinic.js to profile CPU, event loop delays, and async operations. Use k6 to simulate concurrent users and find bottlenecks.',
          code: `# Install profiling tools
npm install -g clinic

# Profile your app
clinic doctor -- node src/index.js
clinic flame -- node src/index.js
clinic bubbleprof -- node src/index.js

# Load testing with k6
# install: brew install k6
# k6 script (load-test.js):
# import http from 'k6/http';
# export const options = { vus: 50, duration: '30s' };
# export default function () {
#   http.get('http://localhost:3000/api/users');
# }

k6 run load-test.js`,
          language: 'bash',
          tip: 'Connection pooling (pg.Pool, ioredis) reuses connections — avoid the overhead of a new connection per request.'
        }
      ]
    },
    {
      id: 'be-testing',
      title: 'Testing Node.js Apps',
      description: 'Testing Express routes with supertest, mocking database calls, testing middleware, integration test setup, and running tests in CI.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Testing Express Routes with Supertest (10 minutes)',
          content: 'supertest sends HTTP requests to an Express app without starting the server. Create an app factory for testing with injected dependencies.',
          code: `import request from 'supertest';
import express from 'express';

// Create app factory for testing
function createApp(userService: UserService) {
  const app = express();
  app.use(express.json());

  app.get('/api/users/:id', async (req, res) => {
    try {
      const user = await userService.getUser(req.params.id);
      res.json(user);
    } catch {
      res.status(404).json({ error: 'Not found' });
    }
  });
  return app;
}

describe('GET /api/users/:id', () => {
  it('returns 200 with user data', async () => {
    const mockService = {
      getUser: jest.fn().mockResolvedValue({ id: '1', name: 'Alice' })
    };
    const app = createApp(mockService as any);

    const res = await request(app).get('/api/users/1');
    expect(res.status).toBe(200);
    expect(res.body.name).toBe('Alice');
  });
});`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Mocking and Testing Middleware (5 minutes)',
          content: 'Mock database calls with jest.mock() or by injecting fake repositories. Test middleware independently with mock req, res, next objects.',
          code: `// Test middleware independently
describe('authenticate middleware', () => {
  it('returns 401 without token', () => {
    const req = { headers: {} } as any;
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    } as any;
    const next = jest.fn();

    authenticate(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('calls next() with valid token', () => {
    const token = jwt.sign({ sub: '1' }, JWT_SECRET);
    const req = { headers: { authorization: \`Bearer \${token}\` } } as any;
    const res = {} as any;
    const next = jest.fn();

    authenticate(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(req.userId).toBe('1');
  });
});`,
          language: 'typescript'
        },
        {
          emoji: '🚀',
          title: 'Step 3: Integration Tests and CI Setup (10 minutes)',
          content: 'Integration tests use a real database. Use beforeAll/afterAll for setup/teardown. In CI, use Docker Compose or testcontainers.',
          code: `// Integration test setup
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

beforeAll(async () => {
  // Run migrations on test database
  await prisma.$executeRaw\`DELETE FROM users\`;
});

afterAll(async () => {
  await prisma.$disconnect();
});

beforeEach(async () => {
  // Reset state between tests
  await prisma.user.deleteMany();
});

// docker-compose.test.yml
// services:
//   db:
//     image: postgres:16
//     environment:
//       POSTGRES_DB: testdb
//       POSTGRES_PASSWORD: test
//     ports: ["5433:5432"]`,
          language: 'typescript',
          tip: 'Use npm ci in CI (installs from lockfile exactly) and run npm audit to catch vulnerabilities.'
        }
      ]
    },
    {
      id: 'be-project',
      title: 'Mini Project: Full REST API',
      description: 'Build a complete CRUD API with Express, Prisma, JWT authentication, Zod validation, centralized error handling, and tests.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Project Structure and Setup (10 minutes)',
          content: 'Structure the project with clear separation: routes, services, middleware, and lib. Initialize Prisma and define your models.',
          code: `# Project structure
mkdir -p src/{routes,services,middleware,lib}

# src/
# ├── routes/       (auth.ts, posts.ts)
# ├── services/     (authService.ts, postService.ts)
# ├── middleware/    (auth.ts, validate.ts, errorHandler.ts)
# ├── lib/          (prisma.ts, redis.ts)
# └── app.ts

npm install express helmet cors jsonwebtoken bcrypt zod
npm install -D typescript @types/express @types/jsonwebtoken @types/bcrypt
npm install prisma @prisma/client
npx prisma init`,
          language: 'bash'
        },
        {
          emoji: '📦',
          title: 'Step 2: Define Models and Auth Routes (15 minutes)',
          content: 'Create Prisma models for User and Post. Implement register/login routes with bcrypt hashing and JWT tokens.',
          code: `// prisma/schema.prisma models:
// model User {
//   id       String @id @default(cuid())
//   email    String @unique
//   name     String
//   password String
//   posts    Post[]
// }
// model Post {
//   id        String   @id @default(cuid())
//   title     String
//   content   String
//   author    User     @relation(fields: [authorId], references: [id])
//   authorId  String
//   createdAt DateTime @default(now())
// }

// src/routes/auth.ts
import express from 'express';
const authRouter = express.Router();

authRouter.post('/register', validate(RegisterSchema), async (req, res) => {
  const { email, name, password } = req.body;
  const hashed = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({ data: { email, name, password: hashed } });
  const tokens = generateTokens(user.id);
  res.status(201).json({ user: { id: user.id, email, name }, ...tokens });
});`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: CRUD Routes with Middleware (15 minutes)',
          content: 'Protect CRUD routes with auth middleware. Validate request bodies with Zod. Add centralized error handling as the last middleware.',
          code: `// src/app.ts — project entry point
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { authRouter } from './routes/auth';
import { postRouter } from './routes/posts';
import { authenticate } from './middleware/auth';
import { errorHandler } from './middleware/errorHandler';

const app = express();

// Global middleware
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

// Routes
app.use('/api/auth', authRouter);
app.use('/api/posts', authenticate, postRouter);

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// Error handler (must be last)
app.use(errorHandler);

export { app };`,
          language: 'typescript'
        },
        {
          emoji: '🚀',
          title: 'Step 4: Tests and Docker Setup (10 minutes)',
          content: 'Write integration tests with supertest. Add Dockerfile and docker-compose.yml with Postgres for reproducible development.',
          code: `# Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["node", "dist/index.js"]

# docker-compose.yml
# services:
#   app:
#     build: .
#     ports: ["3000:3000"]
#     environment:
#       DATABASE_URL: postgresql://postgres:secret@db:5432/myapp
#     depends_on: [db]
#   db:
#     image: postgres:16
#     environment:
#       POSTGRES_PASSWORD: secret
#       POSTGRES_DB: myapp
#     volumes: [pgdata:/var/lib/postgresql/data]
# volumes:
#   pgdata:`,
          language: 'bash',
          tip: 'Run npx prisma migrate deploy in production (applies pending migrations) vs prisma migrate dev in development (creates + applies).'
        }
      ]
    },
  ],
  videos: [
    { id: 'be-v1', title: 'Node.js Full Course in Hindi', youtubeId: 'BLl32FvcdVM', duration: '9:30:00', channel: 'Piyush Garg' },
    { id: 'be-v2', title: 'Node.js & Express Complete Tutorial Hindi', youtubeId: 'ohIAiuHMKMI', duration: '3:45:00', channel: 'CodeWithHarry' },
    { id: 'be-v3', title: 'Backend Development with Node.js Hindi', youtubeId: 'EH3vGeqeIAo', duration: '5:20:00', channel: 'Hitesh Choudhary' },
    { id: 'be-v4', title: 'REST API with Node.js & Express Hindi', youtubeId: '7H_QH9nipNs', duration: '2:15:00', channel: 'Thapa Technical' },
    { id: 'be-v5', title: 'Backend Roadmap & Node.js Complete Course', youtubeId: 'tVzUXW6siu0', duration: '6:00:00', channel: 'Sheriyans Coding School' },
  ],
  notes: [
    {
      id: 'be-n1',
      title: 'Event Loop Phases',
      category: 'core',
      content: `# Node.js Event Loop Phases

The event loop is the heart of Node.js. It processes callbacks in a specific order across six phases:

\`\`\`
   ┌───────────────────────────┐
┌─>│        timers              │  ← setTimeout, setInterval callbacks
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     pending callbacks      │  ← I/O callbacks deferred to next iteration
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     idle, prepare          │  ← internal use only
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │         poll               │  ← retrieve new I/O events; execute I/O callbacks
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │        check               │  ← setImmediate callbacks
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │    close callbacks         │  ← socket.on('close', ...)
│  └───────────────────────────┘
\`\`\`

## Microtask Queues (between every phase)

Before moving to the next phase, Node processes ALL microtasks:

1. **process.nextTick queue** — runs first (highest priority microtask)
2. **Promise queue** — .then(), .catch(), .finally() callbacks

\`\`\`javascript
setTimeout(() => console.log('timeout'), 0);       // timers phase
setImmediate(() => console.log('immediate'));       // check phase
process.nextTick(() => console.log('nextTick'));    // microtask
Promise.resolve().then(() => console.log('promise')); // microtask

// Output: nextTick → promise → timeout → immediate
\`\`\`

## Key Rules

- **process.nextTick** can starve the event loop if called recursively — prefer setImmediate for recursive callbacks
- Inside an I/O callback, **setImmediate** always fires before **setTimeout(fn, 0)**
- The **poll** phase waits for I/O if there are no timers scheduled
- **libuv** manages the thread pool (default 4 threads) for file system ops and DNS lookups
`,
    },
    {
      id: 'be-n2',
      title: 'Express Middleware Flow',
      category: 'express',
      content: `# Express Middleware Flow

Middleware functions are the building blocks of Express applications. They have access to the request, response, and next function.

## Execution Order

Middleware runs in the order it is registered with \`app.use()\` or route methods:

\`\`\`javascript
app.use(logger);           // 1. Runs for ALL requests
app.use(express.json());   // 2. Parses JSON body
app.use('/api', authCheck); // 3. Runs only for /api/* routes
app.get('/api/users', handler); // 4. Route handler
app.use(errorHandler);     // 5. Error handler (must be last)
\`\`\`

## Types of Middleware

1. **Application-level** — \`app.use(fn)\` or \`app.get(path, fn)\`
2. **Router-level** — \`router.use(fn)\` — scoped to a Router instance
3. **Built-in** — \`express.json()\`, \`express.urlencoded()\`, \`express.static()\`
4. **Third-party** — cors, helmet, morgan, compression
5. **Error-handling** — \`(err, req, res, next)\` — MUST have 4 parameters

## Custom Middleware Example

\`\`\`javascript
// Logging middleware
function logger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(\\\`\${req.method} \${req.url} \${res.statusCode} \${ms}ms\\\`);
  });
  next(); // MUST call next() or the request hangs
}

// Auth middleware
function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}
\`\`\`

## Error Handling Flow

\`\`\`javascript
// Async wrapper (or use express-async-errors)
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Route using wrapper
app.get('/api/users', asyncHandler(async (req, res) => {
  const users = await db.getUsers(); // if this throws, error handler catches it
  res.json(users);
}));

// Error handler — MUST be registered last
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({ error: err.message });
});
\`\`\`
`,
    },
    {
      id: 'be-n3',
      title: 'REST API Best Practices',
      category: 'api',
      content: `# REST API Best Practices

## URL Design

\`\`\`
GET    /api/v1/users          → List users (with pagination)
POST   /api/v1/users          → Create a user
GET    /api/v1/users/:id      → Get a single user
PUT    /api/v1/users/:id      → Full update (replace)
PATCH  /api/v1/users/:id      → Partial update
DELETE /api/v1/users/:id      → Delete a user
GET    /api/v1/users/:id/posts → Get user's posts (nested resource)
\`\`\`

## Rules

- Use **plural nouns** for resources: \`/users\` not \`/user\`
- Use **HTTP methods** to express actions, not URL verbs
- Use **kebab-case** for multi-word resources: \`/user-profiles\`
- Nest related resources max 1 level deep: \`/users/:id/posts\` (not \`/users/:id/posts/:pid/comments\`)

## Pagination

\`\`\`javascript
// Cursor-based (preferred for large/real-time datasets)
GET /api/posts?cursor=abc123&limit=20

{
  "data": [...],
  "pagination": {
    "nextCursor": "def456",
    "hasMore": true
  }
}

// Offset-based (simpler, but skips can be expensive)
GET /api/posts?page=2&limit=20

{
  "data": [...],
  "pagination": {
    "page": 2,
    "totalPages": 10,
    "totalItems": 200
  }
}
\`\`\`

## Status Codes Cheat Sheet

| Code | Meaning          | When to use                        |
|------|------------------|------------------------------------|
| 200  | OK               | Successful GET, PUT, PATCH         |
| 201  | Created          | Successful POST that creates       |
| 204  | No Content       | Successful DELETE                  |
| 400  | Bad Request      | Validation error, malformed body   |
| 401  | Unauthorized     | Missing or invalid auth token      |
| 403  | Forbidden        | Valid token but insufficient perms |
| 404  | Not Found        | Resource doesn't exist             |
| 409  | Conflict         | Duplicate resource (e.g., email)   |
| 422  | Unprocessable    | Semantically invalid request       |
| 429  | Too Many Requests| Rate limit exceeded                |
| 500  | Server Error     | Unexpected server failure          |

## Consistent Error Response

\`\`\`json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [
      { "field": "email", "message": "Must be a valid email address" }
    ]
  }
}
\`\`\`
`,
    },
    {
      id: 'be-n4',
      title: 'Error Handling Patterns',
      category: 'patterns',
      content: `# Error Handling Patterns in Node.js

## Custom Error Classes

\`\`\`typescript
class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public code: string = 'INTERNAL_ERROR'
  ) {
    super(message);
    this.name = 'AppError';
    Error.captureStackTrace(this, this.constructor);
  }
}

class NotFoundError extends AppError {
  constructor(resource: string) {
    super(\\\`\${resource} not found\\\`, 404, 'NOT_FOUND');
  }
}

class ValidationError extends AppError {
  constructor(public details: Record<string, string[]>) {
    super('Validation failed', 400, 'VALIDATION_ERROR');
  }
}
\`\`\`

## Centralized Error Handler

\`\`\`typescript
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  // Log error (use a real logger in production)
  console.error(\\\`[\${new Date().toISOString()}] \${err.stack}\\\`);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: { code: err.code, message: err.message },
    });
  }

  // Prisma known errors
  if (err.constructor.name === 'PrismaClientKnownRequestError') {
    if ((err as any).code === 'P2002') {
      return res.status(409).json({
        error: { code: 'CONFLICT', message: 'Resource already exists' },
      });
    }
  }

  // Unknown errors — don't leak details
  res.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' },
  });
}
\`\`\`

## Async Error Wrapper

\`\`\`typescript
// Option 1: Manual wrapper
type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<any>;

function asyncHandler(fn: AsyncHandler) {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
}

app.get('/users/:id', asyncHandler(async (req, res) => {
  const user = await userService.getUser(req.params.id);
  res.json(user);
}));

// Option 2: Use express-async-errors (just import it)
import 'express-async-errors';
// Now async errors are automatically forwarded — no wrapper needed
\`\`\`

## Unhandled Rejections & Exceptions

\`\`\`typescript
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
  // Log to monitoring service, then gracefully shut down
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1); // Process is in undefined state — must exit
});
\`\`\`
`,
    },
    {
      id: 'be-n5',
      title: 'Security Checklist',
      category: 'security',
      content: `# Node.js Security Checklist

## Authentication

- [ ] Hash passwords with **bcrypt** (12 salt rounds minimum)
- [ ] Use **short-lived access tokens** (15 min) + **refresh tokens** (7 days)
- [ ] Store refresh tokens in **httpOnly, secure, sameSite** cookies
- [ ] Implement **token rotation**: issue new refresh token on each use, invalidate the old one
- [ ] Add **rate limiting** to login/register endpoints (e.g., 5 attempts per minute)

## Input Validation

- [ ] Validate ALL input with **Zod** or **Joi** — never trust client data
- [ ] Use **parameterized queries** — never concatenate user input into SQL strings
- [ ] Sanitize HTML input to prevent **XSS** (use DOMPurify or similar)
- [ ] Limit request body size: \`express.json({ limit: '10kb' })\`

## HTTP Security Headers (Helmet)

\`\`\`javascript
import helmet from 'helmet';
app.use(helmet()); // Sets these headers:
// X-Content-Type-Options: nosniff
// X-Frame-Options: DENY
// Strict-Transport-Security: max-age=31536000
// X-XSS-Protection: 0 (deprecated, CSP is better)
// Content-Security-Policy: default-src 'self'
\`\`\`

## CORS Configuration

\`\`\`javascript
import cors from 'cors';
app.use(cors({
  origin: ['https://myapp.com'],    // Never use '*' in production
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,                // Allow cookies
  maxAge: 86400,                    // Cache preflight for 24h
}));
\`\`\`

## Rate Limiting

\`\`\`javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100,                   // limit each IP to 100 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, try again later' },
});
app.use('/api/', limiter);

// Stricter limiter for auth routes
const authLimiter = rateLimit({ windowMs: 60 * 1000, max: 5 });
app.use('/api/auth/login', authLimiter);
\`\`\`

## Environment & Secrets

- [ ] Store secrets in **environment variables**, never in code
- [ ] Use **.env** files locally with dotenv; use secret managers (AWS SSM, Vault) in production
- [ ] Add **.env** to **.gitignore** — never commit secrets
- [ ] Rotate secrets and API keys regularly

## Dependencies

- [ ] Run \`npm audit\` regularly and fix vulnerabilities
- [ ] Use \`npm ci\` in CI/CD (uses lockfile exactly)
- [ ] Pin dependency versions or use lockfiles for reproducible builds
`,
    },
  ],
  questions: [
    {
      id: 'be-q1',
      question: 'Explain the Node.js event loop and its phases. What is the difference between the microtask queue and the macrotask queue?',
      difficulty: 'hard',
      answer: `The Node.js event loop handles async operations in phases: timers, I/O callbacks, poll, check (setImmediate), and close callbacks. Between phases, it runs all microtasks (process.nextTick and Promises) before moving on.

Microtasks (Promises, nextTick) always run before macrotasks (setTimeout, setImmediate, I/O). This means Promise.then() executes before the next setTimeout callback. Ordering: synchronous code → nextTick → Promises → timers → setImmediate.`,
    },
    {
      id: 'be-q2',
      question: 'How does Express error handling work? Why does the error-handling middleware need exactly 4 parameters?',
      difficulty: 'medium',
      answer: `Express error-handling middleware must have exactly 4 parameters: (err, req, res, next). Express checks the function's .length property to identify it as an error handler.

When you call next(err), Express skips normal middleware and jumps to the error handler. Register it as the last app.use() call. For async routes, wrap handlers in try/catch and call next(err) to forward errors properly.`,
    },
    {
      id: 'be-q3',
      question: 'Compare JWT-based authentication with session-based authentication. When would you choose one over the other?',
      difficulty: 'medium',
      answer: `Session-based auth stores session data on the server and sends a session ID cookie to the client. It's easy to invalidate but harder to scale across multiple servers.

JWT-based auth sends a signed token to the client. The server verifies it without a database lookup, making it stateless and good for microservices. However, JWTs can't be easily revoked before they expire. Use sessions for simple apps, JWTs for APIs and distributed systems.`,
    },
    {
      id: 'be-q4',
      question: 'What are Node.js streams and why are they useful? Explain the four types.',
      difficulty: 'medium',
      answer: `Streams process data in chunks instead of loading everything into memory at once. The four types are: Readable (data source, like reading a file), Writable (data destination, like writing to a file), Duplex (both readable and writable, like a TCP socket), and Transform (modifies data as it passes through, like compression).

Streams are great for handling large files because they use very little memory regardless of file size.`,
    },
    {
      id: 'be-q5',
      question: 'What is the difference between process.nextTick() and setImmediate()? When would you use each?',
      difficulty: 'easy',
      answer: `process.nextTick() runs a callback immediately after the current code finishes, before any I/O. setImmediate() runs after I/O events are processed. Use nextTick when you need something to happen right away, and setImmediate when you want to let I/O happen first.`,
    },
    {
      id: 'be-q6',
      question: 'How do you prevent SQL injection in Node.js?',
      difficulty: 'easy',
      answer: `SQL injection happens when user input is directly inserted into SQL queries. Prevent it by using parameterized queries (placeholders like $1 or ?) or ORMs like Prisma that handle escaping automatically. Never concatenate user input into SQL strings.`,
    },
    {
      id: 'be-q7',
      question: 'What is the N+1 query problem? How do you fix it?',
      difficulty: 'hard',
      answer: `The N+1 problem happens when you fetch a list of N items, then run a separate query for each item's related data — so 1 + N total queries. For example, fetching 100 users then querying each user's posts individually.

Fix it by using eager loading (like Prisma's include option) or JOINs to fetch related data in one or two queries instead of hundreds. Enable query logging to detect repeated similar queries.`,
    },
    {
      id: 'be-q8',
      question: 'What is Node.js and why is it popular?',
      difficulty: 'easy',
      answer: `Node.js is a JavaScript runtime built on Chrome's V8 engine that lets you run JavaScript on the server. It's popular because developers can use one language (JavaScript) for both frontend and backend, and its non-blocking I/O model handles many connections efficiently.`,
    },
    {
      id: 'be-q9',
      question: 'What is Express.js?',
      difficulty: 'easy',
      answer: `Express.js is a minimal web framework for Node.js. It makes it easy to create APIs and web servers by providing routing, middleware support, and request/response handling. It's the most popular Node.js framework.`,
    },
    {
      id: 'be-q10',
      question: 'What is middleware in Express?',
      difficulty: 'easy',
      answer: `Middleware is a function that runs between receiving a request and sending a response. It has access to the request object, response object, and a next() function to pass control to the next middleware. Common uses include logging, authentication, and parsing request bodies.`,
    },
    {
      id: 'be-q11',
      question: 'What is a REST API?',
      difficulty: 'easy',
      answer: `A REST API is a way to build web services using standard HTTP methods. Resources are identified by URLs, and you use GET to read, POST to create, PUT/PATCH to update, and DELETE to remove data. REST APIs are stateless, meaning each request contains all the information needed to process it.`,
    },
    {
      id: 'be-q12',
      question: 'What is the difference between GET and POST?',
      difficulty: 'easy',
      answer: `GET is used to retrieve data from a server. It sends data in the URL and can be bookmarked and cached. POST is used to send data to the server (like submitting a form). It sends data in the request body, is more secure for sensitive data, and is not cached.`,
    },
    {
      id: 'be-q13',
      question: 'What is CORS and why does it happen?',
      difficulty: 'easy',
      answer: `CORS (Cross-Origin Resource Sharing) is a browser security feature that blocks requests from one domain to another. It happens when your frontend (e.g., localhost:3000) tries to call an API on a different domain (e.g., localhost:5000). Fix it by adding CORS headers on your backend or using the cors middleware in Express.`,
    },
    {
      id: 'be-q14',
      question: 'What is authentication vs authorization?',
      difficulty: 'easy',
      answer: `Authentication is verifying who a user is (e.g., logging in with email and password). Authorization is checking what that user is allowed to do (e.g., can this user delete posts?). Authentication comes first, then authorization.`,
    },
    {
      id: 'be-q15',
      question: 'What are environment variables and why use them?',
      difficulty: 'easy',
      answer: `Environment variables are values stored outside your code, typically in a .env file. They hold sensitive information like API keys, database URLs, and secrets. Using them keeps secrets out of your source code and lets you change settings between environments (development, staging, production) without changing code.`,
    },
    {
      id: 'be-q16',
      question: 'What is an ORM?',
      difficulty: 'medium',
      answer: `An ORM (Object-Relational Mapping) is a tool that lets you interact with a database using your programming language instead of raw SQL. For example, Prisma and Sequelize are popular ORMs for Node.js. Instead of writing SQL queries, you call methods like User.findMany(). ORMs handle query building, data validation, and help prevent SQL injection.`,
    },
    {
      id: 'be-q17',
      question: 'What is rate limiting?',
      difficulty: 'medium',
      answer: `Rate limiting restricts how many requests a client can make to your API in a given time window (e.g., 100 requests per minute). It protects your server from being overwhelmed by too many requests, prevents abuse, and helps defend against DDoS attacks. In Express, you can use the express-rate-limit middleware to set this up easily.`,
    },
    {
      id: 'be-q18',
      question: 'What is WebSocket and when to use it?',
      difficulty: 'medium',
      answer: `WebSocket is a protocol that enables two-way, real-time communication between a client and server over a single persistent connection. Unlike HTTP where the client must always initiate requests, WebSocket lets the server push data to the client at any time. Use it for real-time features like chat apps, live notifications, multiplayer games, and live dashboards.`,
    },
    {
      id: 'be-q19',
      question: 'What is caching in backend?',
      difficulty: 'medium',
      answer: `Caching means storing frequently accessed data in a fast storage layer (like Redis or in-memory) so you don't have to fetch it from the database every time. This dramatically improves response times and reduces database load. Common strategies include caching API responses, database query results, and session data. You need to handle cache invalidation — making sure cached data is updated when the source data changes.`,
    },
    {
      id: 'be-q20',
      question: 'What is a microservice?',
      difficulty: 'medium',
      answer: `A microservice is a small, independent service that does one specific thing (e.g., user authentication, payment processing). Instead of one large application (monolith), you break it into smaller services that communicate over APIs. Each microservice can be developed, deployed, and scaled independently. The trade-off is added complexity in communication, deployment, and debugging.`,
    },
  ],
};
