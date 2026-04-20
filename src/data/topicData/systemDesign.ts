import { Topic } from '../../types';

export const systemDesignTopic: Topic = {
  id: 'system-design',
  title: 'System Design',
  icon: 'SD',
  color: '#8b5cf6',
  accentColor: '#7c3aed',
  description: 'Design scalable, reliable distributed systems like a senior engineer.',
  subtopics: [
    {
      id: 'sd-fundamentals',
      title: 'Core Concepts',
      description: 'Foundational principles of system design including scalability, availability, consistency, and performance trade-offs.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Understand Scalability',
          content: 'Scalability is the ability of a system to handle growing load. Horizontal scaling (adding more machines) is preferred for large-scale systems because it avoids single-machine hardware limits. Vertical scaling (upgrading CPU/RAM) is simpler but has a ceiling. Most production systems use horizontal scaling with load balancers distributing traffic across a fleet of servers.',
          tip: 'Start with vertical scaling for simplicity, move to horizontal when you hit limits or need fault tolerance.'
        },
        {
          emoji: '📐',
          title: 'Step 2: Availability & Reliability',
          content: 'Availability is measured in "nines" — 99.99% (four nines) means ~52 minutes downtime per year. Reliability means the system performs correctly even when components fail. Design for failure: use redundancy, failover mechanisms, and graceful degradation. SLA (Service Level Agreement) defines contractual availability targets, SLO (Objectives) are internal goals, and SLI (Indicators) are the actual measured metrics.',
          code: `// Availability calculation
function calculateAvailability(
  components: { name: string; availability: number }[]
): { serial: number; parallel: number } {
  // Serial: multiply availabilities (both must work)
  const serial = components.reduce((acc, c) => acc * c.availability, 1);

  // Parallel (redundant): 1 - product of failure probabilities
  const parallel = 1 - components.reduce(
    (acc, c) => acc * (1 - c.availability), 1
  );

  return {
    serial: Math.round(serial * 100_000) / 100_000,
    parallel: Math.round(parallel * 100_000) / 100_000,
  };
}

// Two services each at 99.9%
// Serial:   0.999 * 0.999 = 0.998001
// Parallel: 1 - (0.001 * 0.001) = 0.999999`,
          language: 'typescript'
        },
        {
          emoji: '⚖️',
          title: 'Step 3: Consistency Models & CAP Theorem',
          content: 'Consistency models define what guarantees reads have after writes. Strong consistency (linearizable) means every read returns the latest write — simplest but slowest. Eventual consistency means replicas converge over time — faster but stale reads possible. The CAP theorem states that during a network partition, you must choose between Consistency and Availability. In practice, partitions will happen, so you choose between CP (correct but may reject requests) and AP (always responds but may return stale data).',
          tip: 'Most real-world systems are AP with tunable consistency. Banking needs CP; social media feeds can tolerate AP.'
        },
        {
          emoji: '🚀',
          title: 'Step 4: Latency vs Throughput Trade-offs',
          content: 'Latency is the time for a single request; throughput is the number of requests per unit time. Optimizing one can hurt the other — batching increases throughput but adds latency. P50/P95/P99 latency percentiles matter more than averages. Tail latency (P99) often determines user experience since a single slow microservice call can block the entire request chain.',
          tip: 'Always quote latency in percentiles (P50, P99), never just averages. Averages hide outliers.'
        }
      ]
    },
    {
      id: 'sd-load-balancing',
      title: 'Load Balancing',
      description: 'Distribute traffic across servers using various algorithms to maximize throughput and minimize response time.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Why Load Balancing',
          content: 'Load balancers distribute incoming traffic across multiple backend servers to avoid overloading any single server. They improve availability (if one server dies, traffic routes to others), throughput (parallel processing across servers), and latency (route to least-loaded server). They sit between clients and servers, and can operate at Layer 4 (transport — IP/TCP, faster but dumber) or Layer 7 (application — HTTP headers/URLs/cookies, more flexible).',
          tip: 'Use L4 for raw TCP/UDP performance; use L7 when you need content-based routing (e.g., /api to app servers, /static to CDN).'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Core Algorithms',
          content: 'Round Robin distributes requests sequentially — simple but ignores server capacity. Weighted Round Robin assigns weights based on capacity. Least Connections routes to the server with fewest active connections — ideal for long-lived connections. IP Hash provides deterministic routing for session affinity. Consistent Hashing minimizes remapping when servers are added/removed — used by CDNs and distributed caches.',
          code: `// Weighted Round Robin load balancer
class WeightedRoundRobin {
  private servers: { address: string; weight: number }[];
  private currentIndex = 0;
  private currentWeight = 0;

  constructor(servers: { address: string; weight: number }[]) {
    this.servers = servers;
  }

  private gcd(a: number, b: number): number {
    return b === 0 ? a : this.gcd(b, a % b);
  }

  getNext(): string {
    const maxWeight = Math.max(...this.servers.map(s => s.weight));
    const gcdWeight = this.servers.reduce(
      (g, s) => this.gcd(g, s.weight), this.servers[0].weight
    );

    while (true) {
      this.currentIndex = (this.currentIndex + 1) % this.servers.length;
      if (this.currentIndex === 0) {
        this.currentWeight -= gcdWeight;
        if (this.currentWeight <= 0) this.currentWeight = maxWeight;
      }
      if (this.servers[this.currentIndex].weight >= this.currentWeight) {
        return this.servers[this.currentIndex].address;
      }
    }
  }
}`,
          language: 'typescript'
        },
        {
          emoji: '💡',
          title: 'Step 3: Health Checks & Failover',
          content: 'Health checks detect unhealthy backends. Active health checks: the LB periodically pings backends via HTTP or TCP. Passive health checks: the LB monitors real traffic for error codes and timeouts. Unhealthy servers are removed from the pool and re-added after a recovery period. Circuit breakers complement health checks by preventing cascading failures — if a downstream service is failing, stop sending it traffic entirely.',
          tip: 'Combine active + passive health checks. Active catches servers that are up but not receiving traffic; passive catches issues under real load.'
        },
        {
          emoji: '🏗️',
          title: 'Step 4: Production Tools & Patterns',
          content: 'Common tools: Nginx (high-performance L7, also L4 via stream module), HAProxy (battle-tested L4/L7), AWS ALB/NLB (managed L7/L4), Envoy (modern L7 proxy, gRPC-native, service mesh sidecar). In practice, you often have multiple layers: DNS-based global load balancing → regional L4 load balancer → L7 application load balancer → backend servers. This layered approach provides both geographic routing and application-aware traffic management.'
        }
      ]
    },
    {
      id: 'sd-databases',
      title: 'Database Design',
      description: 'Choose and design the right data storage strategy with proper indexing, replication, and consistency guarantees.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: SQL vs NoSQL Decision',
          content: 'SQL (relational) databases provide ACID transactions, structured schemas, and powerful joins — ideal when data relationships are complex and consistency is critical (e.g., banking, e-commerce orders). NoSQL databases offer flexibility and horizontal scalability — choose document stores (MongoDB) for flexible schemas, key-value stores (Redis, DynamoDB) for simple lookups, column-family (Cassandra) for write-heavy time-series, or graph databases (Neo4j) for relationship-heavy data.',
          tip: 'Default to SQL unless you have a specific reason for NoSQL. Most applications fit relational models well.'
        },
        {
          emoji: '📦',
          title: 'Step 2: ACID vs BASE',
          content: 'ACID (Atomicity, Consistency, Isolation, Durability) guarantees correctness for traditional databases — transactions either fully complete or fully rollback. BASE (Basically Available, Soft state, Eventually consistent) is the trade-off model for distributed NoSQL — accepts temporary inconsistency for higher availability and performance. Understanding this spectrum helps you choose the right database for your use case.',
          code: `// ACID example: Bank transfer must be atomic
// BEGIN TRANSACTION
//   UPDATE accounts SET balance = balance - 100 WHERE id = 'A';
//   UPDATE accounts SET balance = balance + 100 WHERE id = 'B';
// COMMIT;  -- both succeed or both fail

// BASE example: Social media like count
// Write to local replica → eventually propagate to all replicas
// Temporary inconsistency (user sees 99 likes on one server,
// 100 on another) is acceptable`,
          language: 'sql'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Indexing Strategies',
          content: 'B-tree indexes are the default in most RDBMS — balanced tree structure enabling O(log n) lookups, range queries, and ordered access. Hash indexes provide O(1) exact-match lookups but cannot do range scans. Composite indexes cover multiple columns — column order matters (leftmost prefix rule). Covering indexes include all queried columns, avoiding table lookups entirely. Over-indexing slows writes since every insert/update must update all indexes.',
          tip: 'Index columns used in WHERE, JOIN, and ORDER BY. But every index slows writes — measure before adding.'
        },
        {
          emoji: '🏗️',
          title: 'Step 4: Replication Patterns',
          content: 'Leader-follower replication: all writes go to the leader, reads from followers. Simple but has replication lag — a write may not be immediately visible on followers. Multi-leader replication: writes accepted on any leader, better write availability, but conflict resolution is complex (last-write-wins, vector clocks, or application-level merge). Leaderless replication (Dynamo-style): read/write from multiple nodes with quorum (W + R > N ensures consistency). Each pattern trades off between consistency, availability, and latency.'
        },
        {
          emoji: '📐',
          title: 'Step 5: Normalization vs Denormalization',
          content: 'Normalization (1NF–3NF) reduces data redundancy and ensures data integrity — updates happen in one place. Denormalization duplicates data to improve read performance — avoids expensive joins at the cost of write complexity and potential data inconsistency. In distributed systems, denormalization is common because cross-shard joins are expensive or impossible. Use denormalization for read-heavy workloads and accept the write overhead.'
        }
      ]
    },
    {
      id: 'sd-sharding',
      title: 'Data Partitioning & Sharding',
      description: 'Split data across multiple databases to handle scale, with strategies for routing, rebalancing, and cross-shard operations.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Why Shard',
          content: 'When a single database can no longer handle the load (storage, read/write throughput), you partition data across multiple database instances (shards). Each shard holds a subset of the data. This allows horizontal scaling of the data layer. The key challenge is choosing a partition strategy that distributes data evenly and supports your query patterns without creating hotspots.',
          tip: 'Exhaust vertical scaling and read replicas before sharding. Sharding adds significant operational complexity.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Sharding Strategies',
          content: 'Key-based (hash) sharding: hash(key) % N distributes data evenly but resharding requires moving most data. Range-based sharding: partition by key ranges (e.g., users A-M, N-Z) — great for range queries but can create hotspots if distribution is uneven. Directory-based sharding: a lookup table maps keys to shards — maximum flexibility but the directory is a single point of failure.',
          code: `// Consistent hashing ring — minimizes data movement on rebalancing
class ConsistentHashRing {
  private ring: Map<number, string> = new Map();
  private sortedKeys: number[] = [];
  private virtualNodes: number;

  constructor(nodes: string[], virtualNodes = 150) {
    this.virtualNodes = virtualNodes;
    nodes.forEach(node => this.addNode(node));
  }

  private hash(key: string): number {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = ((hash << 5) - hash + key.charCodeAt(i)) | 0;
    }
    return Math.abs(hash);
  }

  addNode(node: string): void {
    for (let i = 0; i < this.virtualNodes; i++) {
      const h = this.hash(\`\${node}#\${i}\`);
      this.ring.set(h, node);
      this.sortedKeys.push(h);
    }
    this.sortedKeys.sort((a, b) => a - b);
  }

  getNode(key: string): string {
    const h = this.hash(key);
    const idx = this.sortedKeys.findIndex(k => k >= h);
    return this.ring.get(this.sortedKeys[idx >= 0 ? idx : 0])!;
  }
}`,
          language: 'typescript'
        },
        {
          emoji: '🚀',
          title: 'Step 3: Handling Hotspots & Resharding',
          content: 'Hotspots occur when popular keys land on the same shard (e.g., a celebrity user). Mitigate with salting (append random suffix to spread writes) or splitting hot partitions. Resharding strategies: virtual nodes in consistent hashing allow gradual redistribution; double-write migration writes to both old and new shards during transition; shadow traffic tests the new scheme before cutover.',
          tip: 'Use virtual nodes (150+ per physical node) in consistent hashing to ensure even distribution and smooth rebalancing.'
        },
        {
          emoji: '💡',
          title: 'Step 4: Cross-Shard Operations',
          content: 'Cross-shard queries (joins, aggregations) are expensive and sometimes impossible. Strategies: denormalize data so each shard has what it needs, use application-level joins (query multiple shards and merge in the app layer), or use a scatter-gather pattern where a coordinator fans out the query to all shards and aggregates results. Design your shard key so that most queries hit a single shard.'
        }
      ]
    },
    {
      id: 'sd-caching',
      title: 'Caching Strategies',
      description: 'Reduce latency and database load with caching layers, eviction policies, and invalidation techniques.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Caching Patterns',
          content: 'Cache-aside (lazy loading): the app checks the cache first; on a miss, it reads from the DB and populates the cache. Most common pattern — cache only contains data that is actually requested. Write-through: every write goes to both cache and DB synchronously — ensures consistency but adds write latency. Write-back (write-behind): writes go to cache only, then asynchronously flushed to DB — fast writes but risk of data loss if cache fails.',
          tip: 'Cache-aside is the safest default. Use write-through when read-after-write consistency is critical.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Eviction Policies',
          content: 'When the cache is full, something must be evicted. LRU (Least Recently Used) is the most common — evicts the item not accessed for the longest time. LFU (Least Frequently Used) evicts the item accessed the fewest times — better for stable popularity distributions. TTL (Time-to-Live) expires items after a fixed duration regardless of access. Random eviction is surprisingly effective in some workloads and has zero overhead.',
          code: `// LRU Cache using Map (maintains insertion order)
class LRUCache<K, V> {
  private capacity: number;
  private cache: Map<K, V>;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key: K): V | undefined {
    if (!this.cache.has(key)) return undefined;
    const value = this.cache.get(key)!;
    this.cache.delete(key);
    this.cache.set(key, value); // move to end (most recent)
    return value;
  }

  put(key: K, value: V): void {
    if (this.cache.has(key)) this.cache.delete(key);
    this.cache.set(key, value);
    if (this.cache.size > this.capacity) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey !== undefined) this.cache.delete(firstKey);
    }
  }
}`,
          language: 'typescript'
        },
        {
          emoji: '💡',
          title: 'Step 3: Cache Invalidation Challenges',
          content: 'Cache invalidation is one of the two hard problems in CS. TTL-based: simple but stale data within the TTL window. Event-driven: invalidate on write events — more accurate but needs reliable event propagation. Versioned keys (e.g., user:123:v5): immutable cache entries, bump version on update — safest but requires version tracking. The thundering herd problem: many cache misses simultaneously after expiry. Mitigate with locking (only one thread refills), staggered TTLs (add jitter), or pre-warming (refresh before expiry).',
          tip: 'Add random jitter to TTLs (e.g., 60 ± 10 seconds) to prevent synchronized expiration storms.'
        },
        {
          emoji: '🏗️',
          title: 'Step 4: Multi-Layer Caching',
          content: 'Production systems use multiple cache layers: browser cache (HTTP cache headers) → CDN edge cache → application-level cache (Redis/Memcached) → database query cache → OS page cache. Each layer reduces load on the next. Redis is the most popular application cache — supports strings, hashes, lists, sorted sets, pub/sub, and persistence. Memcached is simpler and faster for pure key-value caching.'
        }
      ]
    },
    {
      id: 'sd-messaging',
      title: 'Message Queues & Events',
      description: 'Decouple services with asynchronous messaging, event-driven architectures, and stream processing.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Messaging Patterns',
          content: 'Point-to-point (task queue): each message is consumed by exactly one consumer — used for distributing work (e.g., processing uploaded images). Pub/Sub: messages are broadcast to all subscribers — used for event notification (e.g., order placed triggers inventory, shipping, and notification services). These patterns decouple producers from consumers, allowing independent scaling and failure isolation.',
          tip: 'Use task queues for work distribution, pub/sub for event broadcasting. Many systems need both.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Kafka vs RabbitMQ',
          content: 'Apache Kafka: a distributed log with partitions, consumer groups, and offset tracking. High throughput (1M+ msg/sec), durable, ordered within a partition. Messages are retained for a configurable period — consumers can replay. Best for event streaming, logs, and high-throughput pipelines. RabbitMQ: a traditional message broker with routing, exchanges, and acknowledgments. Lower throughput than Kafka but offers flexible routing patterns (direct, topic, fanout, headers). Better for task queues and complex routing requirements.',
          code: `// Simple event broker with retry and dead letter queue
type Handler = (event: any) => Promise<void>;

class MessageBroker {
  private topics: Map<string, Handler[]> = new Map();
  private dlq: { topic: string; event: any; error: string }[] = [];

  subscribe(topic: string, handler: Handler): void {
    if (!this.topics.has(topic)) this.topics.set(topic, []);
    this.topics.get(topic)!.push(handler);
  }

  async publish(topic: string, event: any): Promise<void> {
    const handlers = this.topics.get(topic) || [];
    for (const handler of handlers) {
      try {
        await this.retryWithBackoff(() => handler(event), 3);
      } catch (err) {
        this.dlq.push({ topic, event, error: String(err) });
      }
    }
  }

  private async retryWithBackoff(
    fn: () => Promise<void>, maxRetries: number
  ): Promise<void> {
    for (let i = 0; i <= maxRetries; i++) {
      try { return await fn(); } catch (err) {
        if (i === maxRetries) throw err;
        await new Promise(r => setTimeout(r, 2 ** i * 100));
      }
    }
  }
}`,
          language: 'typescript'
        },
        {
          emoji: '📐',
          title: 'Step 3: Event Sourcing & CQRS',
          content: 'Event sourcing: instead of storing current state, persist all state changes as immutable events. You can rebuild state by replaying events — provides a full audit trail and enables temporal queries. CQRS (Command Query Responsibility Segregation): separate the read model from the write model. The write side appends events; the read side maintains denormalized views optimized for queries. Powerful but adds complexity — use only when read and write patterns differ significantly.',
          tip: 'Event sourcing + CQRS is powerful but complex. Only use when you need audit trails, temporal queries, or vastly different read/write models.'
        },
        {
          emoji: '💡',
          title: 'Step 4: Delivery Guarantees & Backpressure',
          content: 'Exactly-once delivery is extremely hard in distributed systems. Most systems provide at-least-once delivery with idempotent consumers (processing the same message twice produces the same result). Use unique message IDs and deduplication tables to achieve effective exactly-once behavior. Backpressure is a mechanism to slow producers when consumers cannot keep up — prevents queue overflow, OOM, and cascading failures. Dead letter queues (DLQ) capture messages that fail processing after all retries — essential for debugging and recovery.'
        }
      ]
    },
    {
      id: 'sd-api',
      title: 'API Design',
      description: 'Design clean, versioned, and performant APIs using REST, GraphQL, and gRPC with proper error handling and pagination.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: REST vs GraphQL vs gRPC',
          content: 'REST: resource-based URLs, HTTP verbs (GET/POST/PUT/DELETE), stateless. Most common for public APIs — simple and well-understood. GraphQL: single endpoint, client specifies exact data shape — eliminates over/under-fetching but adds query complexity and caching challenges. gRPC with Protocol Buffers: binary serialization over HTTP/2, bidirectional streaming, strongly typed — ideal for service-to-service communication where latency matters. Choose REST for public APIs, GraphQL for complex frontend data needs, gRPC for internal microservice communication.',
          tip: 'You can mix: gRPC between services, REST/GraphQL for client-facing APIs. They are not mutually exclusive.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Pagination & Versioning',
          content: 'Pagination: offset-based (simple but slow for large offsets — DB must scan and skip), cursor-based (efficient, stateless, no skipping — encode last item ID as cursor), keyset-based (WHERE id > last_id LIMIT N — fast but requires a unique ordered column). API versioning: URL path (/v1/users) is most common and explicit, header-based (Accept: application/vnd.api.v1+json) is cleaner but less discoverable, query param (?version=1) is simple but pollutes the URL.',
          code: `// Cursor-based pagination
interface PaginatedResponse<T> {
  data: T[];
  cursor: string | null;
  hasMore: boolean;
}

async function fetchPaginated<T extends { id: string; createdAt: Date }>(
  items: T[],
  cursor: string | null,
  limit: number = 20
): Promise<PaginatedResponse<T>> {
  let filtered = items.sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
  );

  if (cursor) {
    const cursorIndex = filtered.findIndex(item => item.id === cursor);
    if (cursorIndex >= 0) filtered = filtered.slice(cursorIndex + 1);
  }

  const page = filtered.slice(0, limit);
  return {
    data: page,
    cursor: page.length > 0 ? page[page.length - 1].id : null,
    hasMore: filtered.length > limit,
  };
}`,
          language: 'typescript'
        },
        {
          emoji: '🚀',
          title: 'Step 3: Rate Limiting & Idempotency',
          content: 'Rate limiting protects APIs from abuse — return 429 Too Many Requests with a Retry-After header. Apply limits per user, per IP, or per API key. Idempotency ensures that retrying a request produces the same result — critical for payment endpoints and POST operations. Implement with idempotency keys: the client sends a unique key; the server stores the result and returns the cached response on retry.',
          tip: 'Always make POST endpoints idempotent for critical operations (payments, order creation). Use client-generated idempotency keys.'
        },
        {
          emoji: '📐',
          title: 'Step 4: Error Handling & Documentation',
          content: 'Use standard HTTP status codes consistently: 2xx for success, 4xx for client errors, 5xx for server errors. Return structured error responses with error code, human-readable message, and optional details. OpenAPI (Swagger) spec provides machine-readable API documentation enabling code generation, client SDK generation, validation, and automated testing. Good API design is consistent, predictable, and well-documented.'
        }
      ]
    },
    {
      id: 'sd-microservices',
      title: 'Microservices Architecture',
      description: 'Decompose monoliths into independently deployable services with proper communication, resilience, and orchestration patterns.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Service Decomposition',
          content: 'Split by business domain using bounded contexts from Domain-Driven Design (DDD). Each microservice owns a single business capability (user service, order service, payment service). Avoid splitting too early (premature decomposition) or too granularly (nano-services). The strangler fig pattern lets you incrementally extract services from a monolith. Database per service is the gold standard — each microservice owns its data to avoid tight coupling.',
          tip: 'Start monolith, extract services when you feel deployment pain. "Monolith first" is the pragmatic approach.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Communication Patterns',
          content: 'Synchronous (HTTP/gRPC): request-response, simpler to reason about, but creates temporal coupling (caller blocks until response). Asynchronous (message queues/events): loose coupling, better resilience (if downstream is down, messages queue up), but harder to debug and reason about. API Gateway serves as a single entry point — handles routing, authentication, rate limiting, and request aggregation for clients.',
          code: `// Circuit breaker — prevents cascading failures
class CircuitBreaker {
  private failures = 0;
  private lastFailureTime = 0;
  private state: 'closed' | 'open' | 'half-open' = 'closed';

  constructor(
    private threshold: number = 5,
    private resetTimeout: number = 30000
  ) {}

  async call<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === 'open') {
      if (Date.now() - this.lastFailureTime > this.resetTimeout) {
        this.state = 'half-open';
      } else {
        throw new Error('Circuit breaker is OPEN');
      }
    }

    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (err) {
      this.onFailure();
      throw err;
    }
  }

  private onSuccess(): void {
    this.failures = 0;
    this.state = 'closed';
  }

  private onFailure(): void {
    this.failures++;
    this.lastFailureTime = Date.now();
    if (this.failures >= this.threshold) this.state = 'open';
  }
}`,
          language: 'typescript'
        },
        {
          emoji: '🏗️',
          title: 'Step 3: Resilience Patterns',
          content: 'Saga pattern: manage distributed transactions via a sequence of local transactions with compensating actions on failure (e.g., if payment fails after inventory is reserved, release the reservation). Service mesh (Istio, Linkerd): handles service discovery, load balancing, mTLS, retries, and observability as infrastructure — your app code stays clean. Circuit breaker prevents cascading failures with three states: closed (normal), open (rejecting calls), half-open (testing recovery).',
          tip: 'Prefer choreography-based sagas (events) for simple flows; use orchestration-based sagas (central coordinator) for complex multi-step transactions.'
        },
        {
          emoji: '📐',
          title: 'Step 4: Observability',
          content: 'The observability triad: structured logging (what happened), distributed tracing with OpenTelemetry (how requests flow across services), and metrics with Prometheus/Grafana (system health over time). Without proper observability, debugging microservices is nearly impossible. Correlation IDs trace a single user request across all services. Centralized logging (ELK stack, Datadog) aggregates logs from all services into one searchable place.'
        }
      ]
    },
    {
      id: 'sd-cdn',
      title: 'CDN & Content Delivery',
      description: 'Serve content globally with low latency using CDN architectures, edge computing, and intelligent cache strategies.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: How CDNs Work',
          content: 'A CDN (Content Delivery Network) is a distributed network of edge servers (Points of Presence / PoPs) that cache content close to end users. DNS resolves to the nearest PoP via GeoDNS or anycast routing. On a cache hit, the edge serves content directly (10-30ms latency vs 150ms+ cross-continent). On a cache miss, the edge fetches from the origin server, caches it, then serves the user. CDNs reduce origin load by 60-90% and absorb traffic spikes and DDoS attacks.',
          tip: 'CDN is one of the cheapest performance wins. If your users are geographically distributed, always use a CDN.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Push vs Pull CDN',
          content: 'Push CDN: the origin proactively uploads content to edge servers. Full control over what is cached. Best for content that changes infrequently (software downloads, large media files). Requires more storage on edges and manual invalidation management. Pull CDN: edge servers fetch from origin on demand (first request triggers cache fill). Simpler setup, only caches what is actually requested. First request per edge has higher latency. Best for websites where only some pages are popular.',
          code: `// CDN routing simulation with GeoDNS
interface EdgeNode {
  id: string;
  region: string;
  lat: number;
  lng: number;
  load: number; // 0-1
}

function findNearestEdge(
  userLat: number, userLng: number,
  edges: EdgeNode[], maxLoad = 0.9
): EdgeNode | null {
  const available = edges.filter(e => e.load < maxLoad);
  if (available.length === 0) return null;

  return available.reduce((nearest, edge) => {
    const dist = haversine(userLat, userLng, edge.lat, edge.lng);
    const nearestDist = haversine(userLat, userLng, nearest.lat, nearest.lng);
    return dist < nearestDist ? edge : nearest;
  });
}

function haversine(
  lat1: number, lng1: number, lat2: number, lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}`,
          language: 'typescript'
        },
        {
          emoji: '🚀',
          title: 'Step 3: Cache Invalidation & Edge Computing',
          content: 'Cache invalidation strategies: purge by URL (immediate but doesn\'t scale), tag-based purge (invalidate all resources with a tag), or versioned filenames (app.abc123.js — safest, old versions naturally expire). Edge computing (Cloudflare Workers, Lambda@Edge) runs code at CDN edge locations — enables personalized content, A/B testing, and auth checks without round-tripping to the origin. Static content (images, JS, CSS) benefits most from CDN; dynamic content can use edge-side includes (ESI).',
          tip: 'Use versioned filenames (content hashing) for static assets — it eliminates invalidation entirely.'
        }
      ]
    },
    {
      id: 'sd-rate-limiting',
      title: 'Rate Limiting & Throttling',
      description: 'Protect systems from abuse and overload using various rate limiting algorithms at different layers of the stack.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Why Rate Limit',
          content: 'Rate limiting protects systems from abuse (DDoS, brute force), prevents resource exhaustion (one client consuming all capacity), ensures fair usage across clients, and controls costs (especially for paid APIs). Apply rate limits at multiple layers: API gateway (global), per-service (local), per-user/IP/API-key. Return HTTP 429 Too Many Requests with a Retry-After header when limits are exceeded.',
          tip: 'Layer your rate limits: global (protect infrastructure) + per-user (ensure fairness) + per-endpoint (protect expensive operations).'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Rate Limiting Algorithms',
          content: 'Token bucket: tokens added at a fixed rate, each request consumes one. Allows bursts up to bucket capacity — most popular algorithm. Leaky bucket: requests processed at a fixed rate, excess queued or dropped — smooths out bursty traffic. Fixed window counter: count requests per time window — simple but allows burst at window boundaries (2x limit). Sliding window log: track timestamps of all requests — accurate but memory-intensive. Sliding window counter: hybrid of fixed window and sliding log — good balance of accuracy and memory.',
          code: `// Token bucket rate limiter
class TokenBucket {
  private tokens: number;
  private lastRefill: number;

  constructor(
    private capacity: number,
    private refillRate: number // tokens per second
  ) {
    this.tokens = capacity;
    this.lastRefill = Date.now();
  }

  tryConsume(tokens: number = 1): boolean {
    this.refill();
    if (this.tokens >= tokens) {
      this.tokens -= tokens;
      return true;
    }
    return false;
  }

  private refill(): void {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(
      this.capacity,
      this.tokens + elapsed * this.refillRate
    );
    this.lastRefill = now;
  }
}

// Usage: 100 requests per minute
const limiter = new TokenBucket(100, 100 / 60);
// limiter.tryConsume() => true/false`,
          language: 'typescript'
        },
        {
          emoji: '🏗️',
          title: 'Step 3: Distributed Rate Limiting',
          content: 'In a multi-server environment, rate limits must be shared. Use Redis with atomic operations: INCR + EXPIRE for fixed window, or Lua scripts for atomic token bucket operations. Redis Lua scripts execute atomically, avoiding race conditions (TOCTOU). For ultra-low latency, use a local in-memory counter with periodic sync to Redis — slightly less accurate but faster. Consider using a sliding window counter in Redis with sorted sets for precise limiting.',
          tip: 'Use Redis Lua scripts for atomic rate limit checks — avoids race conditions between check and increment.'
        },
        {
          emoji: '💡',
          title: 'Step 4: Client-Side Throttling',
          content: 'Client-side rate limiting complements server-side limits. Exponential backoff with jitter prevents thundering herd on retries: wait = min(cap, base * 2^attempt) + random_jitter. Without jitter, all clients retry at the same time after a failure. Adaptive throttling: clients monitor their own error rate and self-throttle when they detect they are being rate-limited. This reduces load on the server and improves overall system stability.'
        }
      ]
    },
    {
      id: 'sd-consistency',
      title: 'Consistency & Consensus',
      description: 'Understand consistency guarantees and consensus algorithms that underpin distributed databases and coordination services.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Consistency Spectrum',
          content: 'Strong consistency (linearizable): every read returns the most recent write. Simplest mental model but highest latency — requires coordination. Sequential consistency: all operations appear in some total order consistent with each process\'s local order. Causal consistency: operations that are causally related appear in order; concurrent operations may appear in any order. Eventual consistency: replicas converge over time — highest availability and lowest latency, but stale reads possible.',
          tip: 'Strong consistency is expensive. Most applications only need it for critical paths (payments, inventory) — use eventual consistency elsewhere.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Consensus Algorithms',
          content: 'Consensus allows distributed nodes to agree on a single value despite failures. Paxos: the foundational consensus algorithm — mathematically proven correct but notoriously difficult to understand and implement. Raft: designed for understandability — uses leader election, log replication, and safety rules. Used in etcd (Kubernetes), CockroachDB, and Consul. Leader election: one node is the leader accepting all writes; followers replicate the log. If the leader fails, a new election occurs.',
          code: `// Vector clock for causal ordering
class VectorClock {
  private clock: Map<string, number> = new Map();

  increment(nodeId: string): void {
    this.clock.set(nodeId, (this.clock.get(nodeId) || 0) + 1);
  }

  merge(other: VectorClock): void {
    for (const [node, time] of other.clock) {
      this.clock.set(node, Math.max(this.clock.get(node) || 0, time));
    }
  }

  happensBefore(other: VectorClock): boolean {
    let atLeastOneLess = false;
    for (const [node, time] of this.clock) {
      const otherTime = other.clock.get(node) || 0;
      if (time > otherTime) return false;
      if (time < otherTime) atLeastOneLess = true;
    }
    for (const [node] of other.clock) {
      if (!this.clock.has(node)) atLeastOneLess = true;
    }
    return atLeastOneLess;
  }

  isConcurrent(other: VectorClock): boolean {
    return !this.happensBefore(other) && !other.happensBefore(this);
  }
}`,
          language: 'typescript'
        },
        {
          emoji: '📐',
          title: 'Step 3: Two-Phase Commit & Distributed Transactions',
          content: 'Two-phase commit (2PC): a coordinator asks all participants to prepare (vote yes/no), then sends commit or abort. Guarantees atomicity across nodes but is blocking — if the coordinator fails after prepare, participants are stuck waiting. Three-phase commit (3PC) adds a pre-commit phase to reduce blocking but is rarely used in practice. Modern systems prefer saga patterns or eventual consistency over 2PC for better availability.',
          tip: 'Avoid distributed transactions when possible. Design your service boundaries so that transactions stay within a single service.'
        },
        {
          emoji: '💡',
          title: 'Step 4: Practical Consistency Patterns',
          content: 'Read-your-writes consistency: a user always sees their own updates — implement via sticky sessions or read-from-leader for the writing user. Quorum reads/writes (W + R > N): tunable consistency in leaderless systems (e.g., Cassandra, DynamoDB). Conflict resolution: last-write-wins (simple but can lose data), vector clocks (detect conflicts), CRDTs (mathematically guaranteed convergence, no conflicts by design).'
        }
      ]
    },
    {
      id: 'sd-security',
      title: 'Security in Distributed Systems',
      description: 'Secure distributed systems with authentication, encryption, secrets management, and DDoS mitigation strategies.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Authentication & Authorization',
          content: 'OAuth 2.0 flows: Authorization Code (web apps), Client Credentials (service-to-service), PKCE (mobile/SPA). OpenID Connect (OIDC) adds an identity layer on top of OAuth2 — provides ID tokens with user claims. API keys are simple for server-to-server auth — rotate regularly, scope tightly, never expose in client code. Authorization patterns: RBAC (role-based), ABAC (attribute-based), or policy engines (OPA/Open Policy Agent).',
          tip: 'Never roll your own auth. Use battle-tested libraries and identity providers (Auth0, Cognito, Keycloak).'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Encryption & Zero Trust',
          content: 'Encryption at rest (AES-256) protects stored data; encryption in transit (TLS 1.3) protects data on the wire. Mutual TLS (mTLS): both client and server present certificates — common in service mesh for zero-trust networking. Zero trust means "never trust, always verify" — every request is authenticated and authorized regardless of network location. This replaces the traditional perimeter security model.',
          code: `// JWT token verification middleware
interface JWTPayload {
  sub: string;
  roles: string[];
  exp: number;
  iat: number;
}

function authMiddleware(requiredRole?: string) {
  return (req: any, res: any, next: any) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing token' });
    }

    try {
      const token = authHeader.slice(7);
      const payload: JWTPayload = verifyJWT(token);

      if (payload.exp * 1000 < Date.now()) {
        return res.status(401).json({ error: 'Token expired' });
      }

      if (requiredRole && !payload.roles.includes(requiredRole)) {
        return res.status(403).json({ error: 'Insufficient permissions' });
      }

      req.user = payload;
      next();
    } catch {
      return res.status(401).json({ error: 'Invalid token' });
    }
  };
}

function verifyJWT(_token: string): JWTPayload {
  // In practice: use jsonwebtoken or jose library
  throw new Error('Implement with real crypto');
}`,
          language: 'typescript'
        },
        {
          emoji: '🏗️',
          title: 'Step 3: Secrets Management & DDoS Protection',
          content: 'Secrets management: use HashiCorp Vault or AWS Secrets Manager for centralized, audited, auto-rotating secrets. Never hardcode secrets in code or config files. DDoS protection layers: rate limiting at API gateway, WAF (Web Application Firewall) for application-layer attacks, CDN absorption for volumetric attacks, IP reputation lists, and challenge pages (CAPTCHAs). Principle of least privilege: services should only have the permissions they need — use IAM roles, not shared keys.',
          tip: 'Store secrets in a vault, not environment variables. Env vars can leak via error pages, logs, or child processes.'
        }
      ]
    },
    {
      id: 'sd-estimation',
      title: 'Back-of-Envelope Estimation',
      description: 'Quickly estimate system requirements for QPS, storage, bandwidth, and compute to inform design decisions.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: QPS Estimation',
          content: 'Convert DAU (Daily Active Users) to QPS: if 10M DAU each make 10 requests/day, average QPS = 10M * 10 / 86,400 ~ 1,157 QPS. Peak is typically 2-3x average. For read-heavy systems (social media), read:write ratio might be 100:1. Always estimate both read and write QPS separately. Quick reference: 1M requests/day ~ 12 QPS, 1B requests/day ~ 12,000 QPS.',
          tip: '1 day = 86,400 seconds. Round to 100,000 for quick mental math. So 1M requests/day ~ 10 QPS.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Storage & Bandwidth',
          content: 'Storage = (records/day) x (record size) x (retention days) x (replication factor). Example: 10M tweets/day x 300 bytes x 365 days x 3 replicas = ~3.3 TB/year. Bandwidth = peak QPS x average response size. Powers of 2 for quick math: 2^10 ~ 1K, 2^20 ~ 1M, 2^30 ~ 1B, 2^40 ~ 1T.',
          code: `// Back-of-envelope estimation calculator
function estimateSystem(params: {
  dailyActiveUsers: number;
  actionsPerUserPerDay: number;
  avgPayloadBytes: number;
  retentionDays: number;
  replicationFactor: number;
  peakMultiplier: number;
}) {
  const {
    dailyActiveUsers, actionsPerUserPerDay,
    avgPayloadBytes, retentionDays,
    replicationFactor, peakMultiplier,
  } = params;

  const avgQPS = (dailyActiveUsers * actionsPerUserPerDay) / 86400;
  const peakQPS = avgQPS * peakMultiplier;
  const dailyStorage = dailyActiveUsers * actionsPerUserPerDay * avgPayloadBytes;
  const totalStorage = dailyStorage * retentionDays * replicationFactor;
  const bandwidthBps = peakQPS * avgPayloadBytes * 8;

  return {
    avgQPS: Math.round(avgQPS),
    peakQPS: Math.round(peakQPS),
    dailyStorageGB: +(dailyStorage / 1e9).toFixed(2),
    totalStorageTB: +(totalStorage / 1e12).toFixed(2),
    peakBandwidthMbps: +(bandwidthBps / 1e6).toFixed(2),
  };
}

// Example: Twitter-scale
// 300M DAU, 5 tweets/day, 500B avg, 365 days, 3x replication`,
          language: 'typescript'
        },
        {
          emoji: '📐',
          title: 'Step 3: Key Numbers to Memorize',
          content: 'Latency: L1 cache ~1ns, RAM ~100ns, SSD read ~100us, HDD seek ~10ms, same-DC RTT ~0.5ms, cross-continent ~150ms. Throughput: single MySQL ~5K-10K QPS, Redis ~100K QPS, Kafka ~1M msg/sec/broker, Nginx ~10K-100K req/sec. Storage: 1 char = 1 byte, avg tweet ~300 bytes, avg web page ~2MB, 1 min HD video ~150MB, 1 compressed photo ~200KB. Rule of thumb: 1 server handles ~1K-10K concurrent connections depending on workload.',
          tip: 'Interviewers don\'t expect exact numbers. Show your reasoning process — that matters more than precision.'
        },
        {
          emoji: '🚀',
          title: 'Step 4: Estimation Framework',
          content: 'Follow this order in interviews: (1) Clarify the feature scope — what are we estimating for? (2) Estimate DAU/MAU and actions per user. (3) Calculate QPS (average and peak). (4) Estimate storage per record and total storage. (5) Calculate bandwidth needs. (6) Determine number of servers needed (peak QPS / QPS-per-server). Always state your assumptions clearly and round aggressively — the goal is order-of-magnitude correctness, not precision.'
        }
      ]
    },
    {
      id: 'sd-practice',
      title: 'Practice Problems',
      description: 'Apply system design skills to real-world interview problems using a structured framework: requirements, estimation, high-level design, deep dive.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: The Interview Framework',
          content: 'Every system design interview follows a framework: (1) Requirements clarification (3-5 min) — functional requirements (what the system does), non-functional requirements (scale, latency, availability). (2) Back-of-envelope estimation (3-5 min) — QPS, storage, bandwidth. (3) High-level design (10-15 min) — draw key components, show data flow for read and write paths. (4) Deep dive (10-15 min) — pick 2-3 components, discuss bottlenecks, trade-offs, and alternatives. (5) Wrap up (3-5 min) — summarize trade-offs, mention monitoring and future improvements.',
          tip: 'Always start by asking clarifying questions. Never assume requirements — interviewers want to see you think before you design.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: URL Shortener Design',
          content: 'Key components: API servers behind a load balancer, Key Generation Service (KGS) using base-62 encoding (62^7 ~ 3.5 trillion unique URLs), database mapping short_code to long_url, Redis cache for hot URLs (80/20 rule). Use 301 redirect for SEO or 302 for analytics. Generation approach: auto-incrementing counter encoded to base-62, or distributed ID generator (Snowflake). Avoid hash-based approaches due to collision handling complexity.',
          code: `// URL shortener — core encoding logic
class URLShortener {
  private static readonly CHARS =
    'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  private urlMap = new Map<string, string>();
  private counter = 1_000_000;

  shorten(longUrl: string): string {
    const id = this.counter++;
    const shortCode = this.encode(id);
    this.urlMap.set(shortCode, longUrl);
    return \`https://short.url/\${shortCode}\`;
  }

  resolve(shortCode: string): string | undefined {
    return this.urlMap.get(shortCode);
  }

  private encode(num: number): string {
    const base = URLShortener.CHARS.length;
    let result = '';
    while (num > 0) {
      result = URLShortener.CHARS[num % base] + result;
      num = Math.floor(num / base);
    }
    return result;
  }
}
// Base-62: 7 chars is sufficient for most URL shortener designs`,
          language: 'typescript'
        },
        {
          emoji: '🏗️',
          title: 'Step 3: Chat System & News Feed',
          content: 'Chat (WhatsApp): WebSocket servers for persistent connections, connection registry in Redis (user_id -> server_id), message queue (Kafka) for reliability, Cassandra for write-heavy message storage, per-user outbox queue for offline users, heartbeat-based presence service. News Feed (Twitter): fan-out on write for normal users (push to followers\' timelines on tweet), fan-out on read for celebrities (pull their tweets at read time to avoid writing to millions of followers). Hybrid approach handles the celebrity problem.',
          tip: 'The "celebrity problem" in fan-out on write is a classic interview talking point. Always mention the hybrid approach.'
        },
        {
          emoji: '🚀',
          title: 'Step 4: Video Streaming & Web Crawler',
          content: 'Video streaming (Netflix): video transcoding pipeline (convert to multiple resolutions/codecs), adaptive bitrate streaming (client switches quality based on bandwidth), CDN strategy (pre-push popular content to edges), recommendation engine (collaborative filtering + content-based). Web crawler: URL frontier (priority queue of URLs to crawl), politeness (respect robots.txt, crawl delay per domain), deduplication (content hashing to avoid re-crawling), distributed coordination (consistent hashing to assign URL ranges to crawler instances).',
        },
        {
          emoji: '💡',
          title: 'Step 5: Always Discuss Trade-offs',
          content: 'There is no perfect design — every choice has trade-offs. SQL vs NoSQL, consistency vs availability, push vs pull, monolith vs microservices. The interviewer wants to see that you understand the implications of your choices. Frame your decisions as: "I chose X over Y because in this scenario, [specific reason]. The trade-off is [what we give up], which is acceptable because [justification]." Mention what you would do differently at 10x or 100x scale.'
        }
      ]
    }
  ],
  videos: [
    { id: 'sd-v1', title: 'System Design Complete Course in Hindi', youtubeId: 'F2FmTdLtb_4', duration: '45:00', channel: 'Concept && Coding' },
    { id: 'sd-v2', title: 'System Design Interview Tips in Hindi', youtubeId: 'ZkqEAfnPELI', duration: '28:30', channel: 'Engineering Digest' },
    { id: 'sd-v3', title: 'High Level Design Concepts in Hindi', youtubeId: 'SqcXvc3ZmRU', duration: '35:15', channel: 'Piyush Garg' },
    { id: 'sd-v4', title: 'System Design for Beginners in Hindi', youtubeId: 'SRGqaBvXBnk', duration: '42:00', channel: 'CodeWithHarry' },
    { id: 'sd-v5', title: 'Low Level vs High Level Design Hindi', youtubeId: 'H7GUoEhELIA', duration: '30:20', channel: 'Concept && Coding' }
  ],
  notes: [
    {
      id: 'sd-n1',
      title: 'System Design Framework',
      category: 'system-design',
      content: `## System Design Interview Framework

### Step 1: Requirements Clarification (3-5 min)
- **Functional requirements**: What does the system do? List core features.
- **Non-functional requirements**: Scale, latency, availability, consistency.
- **Constraints**: Budget, team size, timeline, existing infrastructure.
- Ask clarifying questions — never assume!

### Step 2: Back-of-Envelope Estimation (3-5 min)
- DAU / MAU → QPS (average and peak)
- Storage per record × records/day × retention
- Bandwidth = QPS × payload size
- Number of servers = peak QPS / QPS per server

### Step 3: High-Level Design (10-15 min)
- Draw the key components: clients, load balancers, app servers, databases, caches, queues
- Show data flow for core use cases (read path and write path)
- Identify APIs (endpoints, request/response)

### Step 4: Deep Dive (10-15 min)
- Pick 2-3 components to discuss in depth
- Address bottlenecks, single points of failure, scaling challenges
- Discuss trade-offs and alternatives

### Step 5: Wrap Up (3-5 min)
- Summarize design decisions and trade-offs
- Discuss monitoring, alerting, and operational concerns
- Mention future improvements or extensions`
    },
    {
      id: 'sd-n2',
      title: 'CAP Theorem',
      category: 'system-design',
      content: `## CAP Theorem

In a distributed system, during a **network partition** you can only guarantee two of three:

| Property | Meaning |
|----------|---------|
| **Consistency** | Every read gets the most recent write |
| **Availability** | Every request gets a non-error response |
| **Partition Tolerance** | System operates despite network failures |

### In Practice
- Network partitions **will** happen — so you always need P
- The real choice is between **CP** and **AP**

### CP Systems (Consistency + Partition Tolerance)
- Examples: HBase, MongoDB (with majority read concern), etcd, ZooKeeper
- May return errors or time out during partitions
- Use when correctness is critical (banking, inventory)

### AP Systems (Availability + Partition Tolerance)
- Examples: Cassandra, DynamoDB, CouchDB
- Always respond but may return stale data
- Use when availability matters more (social media, caching)

### PACELC Extension
- If Partition: choose A or C
- Else (no partition): choose Latency or Consistency
- Example: DynamoDB is PA/EL (available during partition, low latency otherwise)`
    },
    {
      id: 'sd-n3',
      title: 'Load Balancing Strategies',
      category: 'system-design',
      content: `## Load Balancing Strategies

### Layer 4 (Transport) vs Layer 7 (Application)
- **L4**: Routes based on IP/TCP — faster, less intelligent
- **L7**: Routes based on HTTP headers, URLs, cookies — more flexible, can do content-based routing

### Algorithms
| Algorithm | Best For | Drawback |
|-----------|----------|----------|
| Round Robin | Homogeneous servers | Ignores load |
| Weighted Round Robin | Mixed-capacity fleet | Static weights |
| Least Connections | Long-lived connections | Overhead tracking |
| IP Hash | Session affinity | Uneven distribution |
| Consistent Hashing | Cache servers | Complex implementation |

### Health Checks
- **Active**: LB periodically pings backends (HTTP, TCP)
- **Passive**: LB monitors response codes and latency from real traffic
- Unhealthy servers removed from pool; re-added after recovery period

### Common Tools
- **Nginx**: High-performance L7, also does L4 via stream module
- **HAProxy**: Battle-tested, excellent for both L4 and L7
- **AWS ALB**: Managed L7 with path-based routing, WAF integration
- **Envoy**: Modern L7 proxy, service mesh sidecar, gRPC-native`
    },
    {
      id: 'sd-n4',
      title: 'Microservices vs Monolith',
      category: 'system-design',
      content: `## Microservices vs Monolith

### Monolith
**Pros:**
- Simple to develop, test, and deploy initially
- Single codebase — easy to navigate and refactor
- No inter-service communication overhead
- ACID transactions are straightforward

**Cons:**
- Scaling is all-or-nothing (can't scale individual components)
- Large codebase becomes hard to maintain over time
- Single point of failure — one bug can crash everything
- Long deployment cycles as codebase grows

### Microservices
**Pros:**
- Independent deployment and scaling per service
- Technology diversity — each service can use best-fit stack
- Fault isolation — one service failure doesn't crash others
- Smaller codebases are easier for individual teams to own

**Cons:**
- Distributed system complexity (network failures, eventual consistency)
- Operational overhead (service discovery, monitoring, tracing)
- Data consistency across services is hard (saga pattern)
- Integration testing is more complex

### When to Choose What
- **Start monolith** when: small team, new product, domain is unclear
- **Move to microservices** when: team grows, deployment bottlenecks, parts need independent scaling
- **Strangler fig pattern**: incrementally extract services from monolith`
    },
    {
      id: 'sd-n5',
      title: 'Numbers Every Engineer Should Know',
      category: 'system-design',
      content: `## Latency Numbers Every Engineer Should Know

### Memory & Storage Access
| Operation | Latency |
|-----------|---------|
| L1 cache reference | ~1 ns |
| L2 cache reference | ~4 ns |
| Main memory (RAM) | ~100 ns |
| SSD random read | ~100 μs |
| HDD seek | ~10 ms |

### Network
| Operation | Latency |
|-----------|---------|
| Same datacenter RTT | ~0.5 ms |
| Cross-region RTT | ~50-150 ms |
| DNS lookup | ~10-50 ms |

### Throughput Benchmarks
| System | Throughput |
|--------|-----------|
| MySQL (single node) | ~5K-10K QPS |
| Redis (single node) | ~100K QPS |
| Kafka (per broker) | ~1M msg/sec |
| Nginx | ~10K-100K req/sec |

### Storage Estimates
- 1 char = 1 byte (ASCII) / 2-4 bytes (UTF-8 extended)
- Average tweet: ~300 bytes
- Average web page: ~2 MB
- 1 minute of HD video: ~150 MB
- 1 photo (compressed): ~200 KB

### Quick Conversions
- 1 day = 86,400 seconds ≈ 10^5 seconds
- 1 million requests/day ≈ 12 QPS
- 1 billion requests/day ≈ 12,000 QPS
- 2^10 ≈ 1 thousand, 2^20 ≈ 1 million, 2^30 ≈ 1 billion`
    }
  ],
  questions: [
    {
      id: 'sd-q1',
      question: 'Design a URL shortener like bit.ly. What are the key components and how would you generate unique short URLs?',
      answer: 'You need an API server to handle requests, a database to store the mapping from short code to long URL, and a cache for popular URLs. Generate unique short codes by converting an auto-incrementing ID to base-62 (letters and digits). When someone visits the short URL, look up the long URL and redirect them.',
      difficulty: 'medium'
    },
    {
      id: 'sd-q2',
      question: 'Explain different database sharding strategies and when you would use each one.',
      answer: 'Sharding splits your database across multiple servers. Hash-based sharding uses a hash function to decide which shard stores each row — it distributes data evenly. Range-based sharding splits by value ranges (e.g., users A-M on shard 1) — good for range queries but can create hotspots. Directory-based sharding uses a lookup table to map keys to shards — flexible but the lookup table can become a bottleneck.',
      difficulty: 'medium'
    },
    {
      id: 'sd-q3',
      question: 'What is the difference between horizontal and vertical scaling? When would you prefer one over the other?',
      answer: 'Vertical scaling means upgrading to a bigger, more powerful machine. It is simple but has hardware limits. Horizontal scaling means adding more machines to share the work. It is harder to set up but can scale much further. Use vertical for simple apps with moderate traffic; use horizontal when you need high availability and more capacity.',
      difficulty: 'easy'
    },
    {
      id: 'sd-q4',
      question: 'Design a distributed rate limiter. How would you handle rate limiting across multiple servers?',
      answer: 'A rate limiter controls how many requests a user can make in a time window. Use a central store like Redis to track request counts so all your servers share the same data. Common algorithms are token bucket (tokens refill over time) and sliding window (count requests in a rolling time frame). When the limit is exceeded, return HTTP 429. Use atomic Redis operations to avoid race conditions.',
      difficulty: 'hard'
    },
    {
      id: 'sd-q5',
      question: 'What is eventual consistency? Give an example and explain how conflicts are resolved.',
      answer: 'Eventual consistency means that after an update, all copies of the data will eventually have the same value, but there may be a short delay. For example, after updating your profile name, some servers might show the old name for a moment. Conflicts can be resolved by keeping the latest write (last-write-wins), using vector clocks to detect conflicts, or letting the application merge the differences.',
      difficulty: 'medium'
    },
    {
      id: 'sd-q6',
      question: 'Design a chat application like WhatsApp. How do you handle real-time messaging, message delivery guarantees, and offline users?',
      answer: 'Use WebSockets for real-time connections between clients and servers. Store messages in a database and use a message queue for reliable delivery between services. Track message states: sent, delivered, and read. For offline users, store their messages in a queue and deliver them when they reconnect. For group chats, copy the message to each member\'s queue.',
      difficulty: 'hard'
    },
    {
      id: 'sd-q7',
      question: 'What is a CDN and how does it improve performance? Explain push vs pull CDN.',
      answer: 'A CDN is a network of servers around the world that cache your content close to users, making websites faster. A push CDN requires you to upload content to edge servers ahead of time. A pull CDN fetches content from your server on the first request and caches it automatically. Pull is simpler; push gives more control.',
      difficulty: 'easy'
    },
    {
      id: 'sd-q8',
      question: 'What is a load balancer?',
      answer: 'A load balancer distributes incoming traffic across multiple servers so no single server gets overwhelmed. It improves reliability because if one server goes down, traffic is sent to the others. Common strategies include round-robin (take turns) and least connections (send to the least busy server).',
      difficulty: 'easy'
    },
    {
      id: 'sd-q9',
      question: 'What is caching and why is it important?',
      answer: 'Caching stores frequently used data in a fast location (like memory) so you do not have to fetch it from a slower source (like a database) every time. It speeds up responses and reduces load on your servers. Examples include Redis for server-side caching and browser caches for static files.',
      difficulty: 'easy'
    },
    {
      id: 'sd-q10',
      question: 'What is a database index?',
      answer: 'A database index is like a book\'s index — it helps the database find rows quickly without scanning the entire table. It speeds up read queries but slows down writes slightly because the index must be updated too. You should add indexes on columns you frequently search or filter by.',
      difficulty: 'easy'
    },
    {
      id: 'sd-q11',
      question: 'What is REST API?',
      answer: 'REST API is a way for applications to communicate over HTTP using standard methods like GET, POST, PUT, and DELETE. Each URL represents a resource (e.g., /users/123). It is stateless, meaning each request contains all the information needed to process it. REST is simple and widely used for web services.',
      difficulty: 'easy'
    },
    {
      id: 'sd-q12',
      question: 'What is a message queue?',
      answer: 'A message queue is a system where one service sends messages and another service processes them later. It decouples services so they do not need to be available at the same time. Popular examples include RabbitMQ and Kafka. It is useful for handling spikes in traffic and ensuring no work is lost.',
      difficulty: 'easy'
    },
    {
      id: 'sd-q13',
      question: 'What is a microservices architecture?',
      answer: 'Microservices architecture splits an application into small, independent services that each handle one specific task (e.g., user service, payment service). Each service can be developed, deployed, and scaled independently. Services communicate through APIs or message queues. It adds complexity but gives teams more flexibility and allows different parts to scale separately.',
      difficulty: 'medium'
    },
    {
      id: 'sd-q14',
      question: 'What is database replication?',
      answer: 'Database replication copies data from one database server (the primary) to one or more replicas. The primary handles writes, and replicas handle reads, which spreads the load. If the primary fails, a replica can take over, improving availability. The trade-off is that replicas may be slightly behind the primary (replication lag).',
      difficulty: 'medium'
    },
    {
      id: 'sd-q15',
      question: 'What is an API gateway?',
      answer: 'An API gateway is a single entry point for all client requests to your backend services. It handles routing, authentication, rate limiting, and logging in one place. Instead of clients calling each microservice directly, they call the gateway, which forwards the request to the right service. It simplifies the client and centralizes cross-cutting concerns.',
      difficulty: 'medium'
    },
    {
      id: 'sd-q16',
      question: 'What is a reverse proxy?',
      answer: 'A reverse proxy sits between clients and your servers. Clients send requests to the proxy, which forwards them to the appropriate backend server. It can handle load balancing, caching, SSL termination, and security. Nginx and HAProxy are common reverse proxies.',
      difficulty: 'easy'
    },
    {
      id: 'sd-q17',
      question: 'What is DNS and how does it work?',
      answer: 'DNS (Domain Name System) translates human-readable domain names like google.com into IP addresses that computers use. When you type a URL, your browser asks a DNS resolver, which checks its cache or queries other DNS servers to find the IP address. It is like the phone book of the internet.',
      difficulty: 'easy'
    },
    {
      id: 'sd-q18',
      question: 'What are WebSockets?',
      answer: 'WebSockets provide a persistent, two-way connection between a client and server. Unlike regular HTTP where the client must ask for data each time, WebSockets let the server push data to the client instantly. They are used for real-time features like chat, live notifications, and multiplayer games. The connection stays open until either side closes it.',
      difficulty: 'medium'
    },
    {
      id: 'sd-q19',
      question: 'What is ACID in databases?',
      answer: 'ACID stands for Atomicity (a transaction either fully completes or fully fails), Consistency (data always follows the defined rules), Isolation (transactions do not interfere with each other), and Durability (once a transaction is committed, it is saved permanently). ACID guarantees make databases reliable for important operations like financial transactions.',
      difficulty: 'medium'
    },
    {
      id: 'sd-q20',
      question: 'What is the difference between SQL and NoSQL databases?',
      answer: 'SQL databases (like PostgreSQL, MySQL) store data in structured tables with rows and columns, and use SQL for queries. NoSQL databases (like MongoDB, DynamoDB) store data in flexible formats like documents or key-value pairs. SQL is great for structured data and complex queries. NoSQL is better for unstructured data and horizontal scaling.',
      difficulty: 'easy'
    }
  ]
};
