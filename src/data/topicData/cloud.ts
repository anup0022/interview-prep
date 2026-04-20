import { Topic } from '../../types';

export const cloudTopic: Topic = {
  id: 'cloud',
  title: 'Cloud',
  icon: 'CL',
  color: '#0ea5e9',
  accentColor: '#0284c7',
  description: 'AWS, Docker, Kubernetes, CI/CD - deploy and scale with cloud infrastructure.',
  subtopics: [
    {
      id: 'cl-getting-started',
      title: 'Getting Started with Cloud',
      description: 'Cloud vs on-premise, IaaS/PaaS/SaaS service models, major providers, shared responsibility, and free tiers.',
      completed: false,
      steps: [
        {
          emoji: '☁️',
          title: 'Step 1: Understand Cloud Computing (10 minutes)',
          content: 'Cloud computing delivers compute, storage, and networking as on-demand services over the internet. Instead of buying and maintaining physical servers, you rent resources from a cloud provider and pay only for what you use. Key benefits include elasticity, pay-as-you-go pricing, global reach, and managed services that reduce operational burden.',
          tip: 'Think of cloud computing like electricity — you don\'t build a power plant, you plug into the grid and pay for usage.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Learn the Service Models (10 minutes)',
          content: 'IaaS (Infrastructure as a Service) gives you raw infrastructure like EC2, VMs — you manage OS and up. PaaS (Platform as a Service) like Heroku or App Engine manages the runtime — you just deploy code. SaaS (Software as a Service) like Gmail or Slack is fully managed software. The shared responsibility model means the cloud provider secures the infrastructure while you secure your data and configurations.',
          tip: 'IaaS = You manage most. PaaS = You manage app & data. SaaS = Provider manages everything.'
        },
        {
          emoji: '🌐',
          title: 'Step 3: Know the Major Providers (5 minutes)',
          content: 'AWS leads market share (~32%), followed by Azure (~23%) and GCP (~10%). All major providers offer free tiers — AWS Free Tier includes 750 hrs/month of t2.micro EC2. Regions and Availability Zones provide geographic redundancy and low-latency access. Choose a provider based on your team\'s expertise, pricing, and the specific managed services you need.',
          tip: 'Start with AWS Free Tier for learning — it gives you 12 months of free access to core services.'
        },
        {
          emoji: '🔧',
          title: 'Step 4: Set Up AWS CLI & SDK (15 minutes)',
          content: 'Install the AWS CLI and configure credentials to interact with AWS programmatically. The AWS SDK lets you interact with services from your application code.',
          code: `# Install AWS CLI
brew install awscli

# Configure credentials
aws configure
# Enter: Access Key ID, Secret Access Key, Region (us-east-1), Output (json)

# Verify setup
aws sts get-caller-identity

# Basic S3 interaction
aws s3 ls
aws s3 mb s3://my-test-bucket-12345
aws s3 cp myfile.txt s3://my-test-bucket-12345/`,
          language: 'bash',
          tip: 'Never commit AWS credentials to git. Use IAM roles for applications and aws configure for local development.'
        },
        {
          emoji: '🚀',
          title: 'Step 5: Upload to S3 with SDK (10 minutes)',
          content: 'Use the AWS SDK v3 in TypeScript to interact with S3 programmatically. This is the foundation for building cloud-native applications.',
          code: `import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const s3 = new S3Client({ region: 'us-east-1' });

async function uploadFile(bucket: string, key: string, body: Buffer) {
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body: body,
    ContentType: 'application/json',
  });

  const response = await s3.send(command);
  console.log('Upload successful:', response.ETag);
  return response;
}`,
          language: 'typescript'
        }
      ]
    },
    {
      id: 'cl-docker',
      title: 'Docker & Containers',
      description: 'Dockerfiles, images vs containers, multi-stage builds, volumes, networking, and security best practices.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Understand Images vs Containers (10 minutes)',
          content: 'A Docker image is a read-only template containing application code, runtime, libraries, and dependencies. A container is a running instance of that image — an isolated process with its own filesystem, networking, and process space. You can create many containers from the same image. Think of an image as a class and a container as an instance.',
          tip: 'Use "docker images" to list images and "docker ps" to list running containers.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Write a Dockerfile (15 minutes)',
          content: 'Dockerfiles define build steps: FROM sets the base image, COPY adds files, RUN executes commands, CMD sets the default command. Use .dockerignore to exclude node_modules, .git, and other unnecessary files from the build context. Order instructions from least to most frequently changed for optimal layer caching.',
          code: `# Basic Dockerfile for Node.js
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
USER node
EXPOSE 3000
CMD ["node", "dist/index.js"]`,
          language: 'bash',
          tip: 'Always use specific base image tags (node:20-alpine, not node:latest) for reproducible builds.'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Multi-Stage Builds (15 minutes)',
          content: 'Multi-stage builds drastically reduce image size by copying only artifacts from the build stage. The build stage includes npm, TypeScript compiler, and dev dependencies (~1GB+). The production stage only has compiled output and production deps (~100-200MB). Always run containers as a non-root user for security.',
          code: `# Multi-stage Dockerfile for a Node.js app
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
USER appuser
EXPOSE 3000
CMD ["node", "dist/index.js"]`,
          language: 'bash'
        },
        {
          emoji: '💡',
          title: 'Step 4: Volumes & Networking (10 minutes)',
          content: 'Volumes persist data beyond container lifecycle; bind mounts link host directories into containers. Docker networking modes: bridge (default isolation), host (share host network), and custom networks for inter-container communication. Containers on the same custom network can reach each other by container name.',
          code: `# Create and use a volume
docker volume create mydata
docker run -v mydata:/app/data myapp

# Bind mount for development (hot reload)
docker run -v ./src:/app/src myapp

# Create custom network
docker network create mynet
docker run --network mynet --name api myapp
docker run --network mynet --name db postgres`,
          language: 'bash',
          tip: 'Use volumes for database data persistence. Use bind mounts during development for hot-reloading source code.'
        }
      ]
    },
    {
      id: 'cl-docker-compose',
      title: 'Docker Compose',
      description: 'Multi-container orchestration with docker-compose.yml, services, volumes, networks, and development workflows.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Understand Docker Compose Basics (10 minutes)',
          content: 'Docker Compose defines multi-container applications in a single YAML file (docker-compose.yml). Each service maps to a container with its own image, ports, volumes, and environment variables. Use "docker compose up -d" to start all services in detached mode and "docker compose down" to stop and remove them.',
          tip: 'New team members can set up the entire dev environment with a single command: docker compose up'
        },
        {
          emoji: '📦',
          title: 'Step 2: Define Services & Dependencies (15 minutes)',
          content: 'depends_on controls startup order but does NOT wait for a service to be "ready" — use healthchecks for that. Environment variables can be set inline, via env_file, or interpolated from the host shell. Custom networks isolate groups of services; services on the same network can reach each other by service name.',
          code: `# docker-compose.yml for full-stack development
version: '3.9'
services:
  api:
    build: ./api
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgres://user:pass@db:5432/myapp
      - REDIS_URL=redis://cache:6379
    depends_on:
      db:
        condition: service_healthy
    volumes:
      - ./api/src:/app/src
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: myapp
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U user"]
      interval: 5s
      retries: 5
  cache:
    image: redis:7-alpine
    ports:
      - "6379:6379"
volumes:
  pgdata:`,
          language: 'yaml'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Development Workflows (10 minutes)',
          content: 'Use docker compose watch or volume mounts with nodemon for hot-reload in development. Named volumes persist database data across container restarts; anonymous volumes are ephemeral. You can use "docker compose exec" to shell into running containers for debugging.',
          code: `# Useful development commands
docker compose up -d          # Start all services in background
docker compose logs -f api    # Follow logs for api service
docker compose exec api sh    # Shell into running container
docker compose down -v        # Stop and remove volumes
docker compose build --no-cache  # Rebuild images from scratch
docker compose ps             # List running services`,
          language: 'bash',
          tip: 'Use "docker compose down -v" to reset your database when you need a clean slate.'
        }
      ]
    },
    {
      id: 'cl-k8s',
      title: 'Kubernetes Basics',
      description: 'Core Kubernetes objects: Pods, Deployments, Services, ConfigMaps, Secrets, and essential kubectl commands.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Understand Core Concepts (10 minutes)',
          content: 'A Pod is the smallest deployable unit — one or more containers sharing network and storage. Deployments manage ReplicaSets and provide declarative updates, rollbacks, and scaling for Pods. Services expose Pods via stable DNS names and IP addresses — types include ClusterIP, NodePort, and LoadBalancer. Namespaces provide logical isolation within a cluster (e.g., dev, staging, production).',
          tip: 'Pods are ephemeral — never rely on a specific Pod\'s IP address. Always use Services for stable networking.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Write Deployment & Service Manifests (20 minutes)',
          content: 'ConfigMaps store non-sensitive configuration as key-value pairs; Secrets store sensitive data (base64 encoded). Labels are key-value pairs on resources; selectors filter resources by labels for grouping and targeting.',
          code: `# Kubernetes Deployment + Service manifest
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-deployment
  labels:
    app: api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: myapp/api:1.2.0
          ports:
            - containerPort: 3000
          env:
            - name: DB_HOST
              valueFrom:
                configMapKeyRef:
                  name: api-config
                  key: db-host
---
apiVersion: v1
kind: Service
metadata:
  name: api-service
spec:
  selector:
    app: api
  ports:
    - port: 80
      targetPort: 3000
  type: LoadBalancer`,
          language: 'yaml'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Essential kubectl Commands (15 minutes)',
          content: 'kubectl apply -f deploys manifests; kubectl get pods/services lists resources; kubectl describe shows details. Master these commands as they are your primary interface to the cluster.',
          code: `# Apply manifests
kubectl apply -f deployment.yaml

# List resources
kubectl get pods
kubectl get services
kubectl get deployments

# Inspect resources
kubectl describe pod <pod-name>
kubectl logs <pod-name> -f

# Debug
kubectl exec -it <pod-name> -- sh
kubectl port-forward svc/api-service 8080:80`,
          language: 'bash',
          tip: 'Use "kubectl get pods -o wide" to see which node each pod is running on and its IP address.'
        }
      ]
    },
    {
      id: 'cl-k8s-advanced',
      title: 'Kubernetes Advanced',
      description: 'HPA, Ingress controllers, StatefulSets, DaemonSets, Jobs/CronJobs, resource limits, and Helm charts.',
      completed: false,
      steps: [
        {
          emoji: '🚀',
          title: 'Step 1: Auto-Scaling with HPA (15 minutes)',
          content: 'HorizontalPodAutoscaler (HPA) scales Pods based on CPU/memory utilization or custom metrics. Resource requests (guaranteed) and limits (maximum) prevent noisy neighbors and enable fair scheduling. Always define resource requests and limits for production workloads.',
          code: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api-deployment
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70`,
          language: 'yaml',
          tip: 'Set minReplicas to at least 2 for high availability — a single pod is a single point of failure.'
        },
        {
          emoji: '🌐',
          title: 'Step 2: Ingress Controllers & Routing (15 minutes)',
          content: 'Ingress controllers (NGINX, Traefik) route external HTTP/HTTPS traffic to Services with path-based or host-based rules. This gives you a single entry point with SSL termination, virtual hosting, and URL-based routing instead of exposing each service with its own LoadBalancer.',
          code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: api-ingress
  annotations:
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
spec:
  rules:
    - host: api.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: api-service
                port:
                  number: 80`,
          language: 'yaml'
        },
        {
          emoji: '📦',
          title: 'Step 3: StatefulSets, DaemonSets & Jobs (10 minutes)',
          content: 'StatefulSets manage stateful apps (databases) with stable network identities and persistent storage per Pod. DaemonSets ensure a copy of a Pod runs on every node — useful for logging agents and monitoring. Jobs run tasks to completion; CronJobs schedule recurring Jobs using cron syntax.',
          tip: 'Use StatefulSets for databases (Postgres, MongoDB) and DaemonSets for monitoring agents (Datadog, Fluentd).'
        },
        {
          emoji: '🔧',
          title: 'Step 4: Helm Charts (15 minutes)',
          content: 'Helm is the Kubernetes package manager — charts bundle manifests with templated values for reusable deployments. Use Helm to deploy complex applications with a single command and customize them with values files.',
          code: `# Install a Helm chart
helm repo add bitnami https://charts.bitnami.com/bitnami
helm install my-postgres bitnami/postgresql --set auth.postgresPassword=secret

# Create your own chart
helm create my-app
# Edit my-app/values.yaml and my-app/templates/

# Install your chart
helm install my-release ./my-app -f production-values.yaml

# Upgrade and rollback
helm upgrade my-release ./my-app
helm rollback my-release 1`,
          language: 'bash'
        }
      ]
    },
    {
      id: 'cl-aws',
      title: 'AWS Core Services',
      description: 'Essential AWS services: EC2, S3, RDS, Lambda, CloudFront, VPC, IAM, Route 53, SQS, and SNS.',
      completed: false,
      steps: [
        {
          emoji: '☁️',
          title: 'Step 1: Compute & Storage Services (15 minutes)',
          content: 'EC2 provides resizable virtual servers; instance types optimize for compute (C), memory (R), or general purpose (T/M). S3 is object storage with 99.999999999% durability; use lifecycle policies to move data to cheaper storage classes. RDS manages relational databases (Postgres, MySQL, Aurora) with automated backups, Multi-AZ, and read replicas.',
          tip: 'Use T-series instances for dev/staging (burstable) and M/C/R-series for production workloads.'
        },
        {
          emoji: '🌐',
          title: 'Step 2: Networking & Content Delivery (10 minutes)',
          content: 'VPC is your isolated network in AWS; subnets, route tables, and gateways control traffic flow. CloudFront is a global CDN that caches content at edge locations for low-latency delivery. Route 53 handles DNS with various routing policies (weighted, latency, failover).',
          tip: 'Always put your application behind CloudFront — even dynamic content benefits from AWS\'s backbone network.'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Security & Messaging (10 minutes)',
          content: 'IAM controls who can do what — users, roles, policies follow the principle of least privilege. SQS (message queue) decouples services; SNS (pub/sub) fans out notifications to multiple subscribers. Lambda runs code without provisioning servers — pay only for execution time (billed per ms).',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Infrastructure with AWS CDK (20 minutes)',
          content: 'AWS CDK lets you define infrastructure in TypeScript instead of YAML. It synthesizes to CloudFormation and provides type-safe, composable constructs.',
          code: `import * as cdk from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import { Construct } from 'constructs';

export class MyStack extends cdk.Stack {
  constructor(scope: Construct, id: string) {
    super(scope, id);

    const bucket = new s3.Bucket(this, 'DataBucket', {
      versioned: true,
      removalPolicy: cdk.RemovalPolicy.RETAIN,
      encryption: s3.BucketEncryption.S3_MANAGED,
    });

    const fn = new lambda.Function(this, 'Processor', {
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: 'index.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: { BUCKET: bucket.bucketName },
    });

    bucket.grantRead(fn);
  }
}`,
          language: 'typescript'
        }
      ]
    },
    {
      id: 'cl-aws-serverless',
      title: 'AWS Lambda & Serverless',
      description: 'Lambda functions, API Gateway, DynamoDB, Step Functions, cold starts, layers, and deployment frameworks.',
      completed: false,
      steps: [
        {
          emoji: '☁️',
          title: 'Step 1: Understand Serverless Concepts (10 minutes)',
          content: 'Lambda functions are stateless — use DynamoDB, S3, or external stores for persistence. Lambda supports up to 15 minutes execution time, 10 GB memory, and 10 GB ephemeral storage (/tmp). Cold starts occur when a new execution environment is initialized — minimize with provisioned concurrency or smaller bundles.',
          tip: 'Keep Lambda packages small. Use esbuild or webpack to bundle only what you need — smaller bundles = faster cold starts.'
        },
        {
          emoji: '🌐',
          title: 'Step 2: API Gateway + Lambda (15 minutes)',
          content: 'API Gateway creates RESTful or WebSocket APIs that trigger Lambda functions on HTTP requests. DynamoDB is a fully managed NoSQL database with single-digit ms latency at any scale. Together, API Gateway + Lambda + DynamoDB form the classic serverless stack.',
          code: `import { APIGatewayProxyHandler } from 'aws-lambda';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, GetCommand } from '@aws-sdk/lib-dynamodb';

const client = DynamoDBDocumentClient.from(new DynamoDBClient({}));

export const handler: APIGatewayProxyHandler = async (event) => {
  const userId = event.pathParameters?.id;
  if (!userId) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Missing id' }) };
  }

  const result = await client.send(new GetCommand({
    TableName: process.env.USERS_TABLE!,
    Key: { userId },
  }));

  if (!result.Item) {
    return { statusCode: 404, body: JSON.stringify({ error: 'Not found' }) };
  }

  return { statusCode: 200, body: JSON.stringify(result.Item) };
};`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Step Functions & Layers (10 minutes)',
          content: 'Step Functions orchestrate multiple Lambda functions into visual workflows with retries and error handling. Lambda Layers share common code/dependencies across functions without duplicating them in each deployment package. SAM (Serverless Application Model) and the Serverless Framework simplify Lambda deployments with YAML/JSON config.',
          tip: 'Use Step Functions for any workflow longer than a few seconds — they handle retries, timeouts, and parallel execution automatically.'
        }
      ]
    },
    {
      id: 'cl-cicd',
      title: 'CI/CD Pipelines',
      description: 'GitHub Actions workflows, pipeline stages, caching, matrix builds, secrets management, and deployment strategies.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Understand CI/CD Fundamentals (10 minutes)',
          content: 'CI (Continuous Integration) automatically builds and tests code on every push or pull request. CD (Continuous Delivery) automates deployment to staging/production after tests pass. Pipeline stages typically flow: lint → test → build → deploy, with each stage gating the next. Deployment strategies include rolling (gradual replace), blue/green (instant switch), and canary (small % of traffic first).',
          tip: 'A good CI pipeline should give feedback within 10 minutes. If it takes longer, optimize caching and parallelism.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Write a GitHub Actions Workflow (20 minutes)',
          content: 'GitHub Actions workflows are YAML files in .github/workflows/ triggered by events (push, PR, schedule). Caching with actions/cache dramatically speeds up CI by reusing node_modules. Matrix builds test across multiple OS, Node versions, or configurations in parallel.',
          code: `# .github/workflows/ci.yml
name: CI/CD Pipeline
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18, 20]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node-version }}
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --coverage

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: \${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: \${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      - run: npm ci && npm run build
      - run: aws s3 sync dist/ s3://my-bucket --delete`,
          language: 'yaml'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Secrets & Environment Management (10 minutes)',
          content: 'Secrets are stored in GitHub Settings and accessed via secrets.MY_SECRET — never hardcode credentials. Use environment protection rules to require approvals before deploying to production. Store different configs per environment using GitHub Environments.',
          tip: 'Use OIDC (OpenID Connect) instead of long-lived AWS keys in GitHub Actions for better security.'
        }
      ]
    },
    {
      id: 'cl-iac',
      title: 'Infrastructure as Code',
      description: 'Terraform HCL, state management, modules, providers, CloudFormation, Pulumi, and plan/apply workflows.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Understand IaC Principles (10 minutes)',
          content: 'IaC treats infrastructure as version-controlled code — reproducible, reviewable, and automatable. Terraform uses HCL (HashiCorp Configuration Language) with provider/resource/data/variable/output blocks. CloudFormation is AWS-native IaC using JSON/YAML templates. Pulumi lets you write IaC in real programming languages (TypeScript, Python, Go).',
          tip: 'Choose Terraform for multi-cloud, CloudFormation for AWS-only, and Pulumi if your team prefers real programming languages.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Write Terraform Configuration (20 minutes)',
          content: 'terraform plan previews changes; terraform apply executes them; terraform destroy tears everything down. Terraform state tracks the mapping between config and real-world resources — store remotely (S3 + DynamoDB) for teams. Always use remote state with locking to prevent concurrent modifications.',
          code: `# Terraform - provision an S3 bucket + CloudFront CDN
terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
  backend "s3" {
    bucket         = "my-terraform-state"
    key            = "prod/terraform.tfstate"
    region         = "us-east-1"
    dynamodb_table = "terraform-locks"
  }
}

provider "aws" { region = "us-east-1" }

resource "aws_s3_bucket" "frontend" {
  bucket = "my-app-frontend"
  tags   = { Environment = "production" }
}

resource "aws_cloudfront_distribution" "cdn" {
  origin {
    domain_name = aws_s3_bucket.frontend.bucket_regional_domain_name
    origin_id   = "s3-frontend"
  }
  enabled             = true
  default_root_object = "index.html"
  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "s3-frontend"
    viewer_protocol_policy = "redirect-to-https"
    forwarded_values { query_string = false; cookies { forward = "none" } }
  }
  viewer_certificate { cloudfront_default_certificate = true }
  restrictions { geo_restriction { restriction_type = "none" } }
}`,
          language: 'bash'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Modules & Workflow (10 minutes)',
          content: 'Modules encapsulate reusable infrastructure patterns (e.g., a VPC module, an ECS service module). The standard workflow is: write config → terraform init → terraform plan → review → terraform apply. Run plan in CI to preview changes on every PR.',
          code: `# Standard Terraform workflow
terraform init          # Download providers and modules
terraform plan          # Preview changes (dry run)
terraform apply         # Apply changes (creates/updates resources)
terraform destroy       # Tear down all resources

# Use workspaces for environments
terraform workspace new staging
terraform workspace select production`,
          language: 'bash',
          tip: 'Always run "terraform plan" in your CI/CD pipeline and require manual approval before "terraform apply" in production.'
        }
      ]
    },
    {
      id: 'cl-monitoring',
      title: 'Monitoring & Logging',
      description: 'Observability pillars (metrics, logs, traces), Prometheus + Grafana, CloudWatch, structured logging, and alerting.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: The Three Pillars of Observability (10 minutes)',
          content: 'The three pillars are: metrics (numeric measurements like CPU, request count), logs (event records with context), and traces (request paths across microservices). Prometheus scrapes metrics from /metrics endpoints; Grafana visualizes them in dashboards. CloudWatch collects AWS metrics, logs, and alarms natively.',
          tip: 'Start with metrics and structured logging. Add distributed tracing when you have more than 3 microservices.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Structured Logging & Metrics (20 minutes)',
          content: 'Structured logging (JSON) makes logs searchable and parseable — include timestamp, level, requestId, and context. Log levels: DEBUG (development), INFO (normal flow), WARN (recoverable issues), ERROR (failures requiring attention). Set alerts on key metrics: error rate > 1%, p99 latency > 500ms, CPU > 80%.',
          code: `import pino from 'pino';
import promClient from 'prom-client';

const logger = pino({
  level: 'info',
  formatters: { level: (label) => ({ level: label }) }
});

const httpRequestDuration = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.01, 0.05, 0.1, 0.5, 1, 5],
});

const requestCounter = new promClient.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status'],
});

export function metricsMiddleware(req: any, res: any, next: any) {
  const start = Date.now();
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    const labels = {
      method: req.method,
      route: req.route?.path || req.path,
      status: res.statusCode
    };
    httpRequestDuration.observe(labels, duration);
    requestCounter.inc(labels);
    logger.info({ ...labels, duration, requestId: req.id }, 'request completed');
  });
  next();
}`,
          language: 'typescript'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Distributed Tracing & Alerting (10 minutes)',
          content: 'Distributed tracing (OpenTelemetry, X-Ray) follows requests across microservices to identify bottlenecks. Set up alerts for SLO violations — don\'t alert on every error, alert on patterns that affect users. Use dashboards to visualize the overall health of your system at a glance.',
          tip: 'Use the RED method for services (Rate, Errors, Duration) and USE method for infrastructure (Utilization, Saturation, Errors).'
        }
      ]
    },
    {
      id: 'cl-networking',
      title: 'Networking Fundamentals',
      description: 'VPC architecture, subnets, security groups, NACLs, NAT gateways, DNS, load balancers, and bastion hosts.',
      completed: false,
      steps: [
        {
          emoji: '🌐',
          title: 'Step 1: VPC & Subnet Architecture (15 minutes)',
          content: 'A VPC is your isolated virtual network in the cloud — you control IP ranges, subnets, and routing. Public subnets have a route to an Internet Gateway; private subnets route through a NAT Gateway for outbound-only access. NAT Gateways let private subnet resources access the internet without being directly reachable.',
          tip: 'Use a /16 CIDR block for your VPC (65,536 IPs) and /24 for subnets (256 IPs each) to leave room for growth.'
        },
        {
          emoji: '🔧',
          title: 'Step 2: Security Groups & NACLs (10 minutes)',
          content: 'Security groups are stateful firewalls at the instance level — allow rules only, deny by default. NACLs (Network ACLs) are stateless firewalls at the subnet level — support both allow and deny rules. Bastion hosts (jump boxes) provide secure SSH access to private subnet instances.',
          tip: 'Security groups are your primary defense. Use NACLs only as an additional layer for compliance requirements.'
        },
        {
          emoji: '📦',
          title: 'Step 3: DNS & Load Balancers (10 minutes)',
          content: 'Route 53 is AWS DNS — supports A, CNAME, ALIAS records with routing policies (weighted, latency, failover). ALB (Application Load Balancer) routes HTTP/HTTPS at layer 7; NLB (Network Load Balancer) handles TCP/UDP at layer 4.',
        },
        {
          emoji: '🚀',
          title: 'Step 4: Terraform VPC Example (15 minutes)',
          content: 'Define your VPC infrastructure as code using Terraform for reproducibility and version control.',
          code: `resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  tags = { Name = "main-vpc" }
}

resource "aws_subnet" "public" {
  vpc_id                  = aws_vpc.main.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = "us-east-1a"
  map_public_ip_on_launch = true
  tags = { Name = "public-subnet" }
}

resource "aws_subnet" "private" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.2.0/24"
  availability_zone = "us-east-1a"
  tags = { Name = "private-subnet" }
}

resource "aws_security_group" "web" {
  vpc_id = aws_vpc.main.id
  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}`,
          language: 'bash'
        }
      ]
    },
    {
      id: 'cl-security',
      title: 'Security & IAM',
      description: 'IAM users, roles, policies, least privilege, MFA, encryption with KMS, secrets management, and compliance.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: IAM Users, Roles & Policies (15 minutes)',
          content: 'IAM users are for people; IAM roles are for services and applications — prefer roles over long-lived access keys. Policies are JSON documents that define permissions: Effect (Allow/Deny), Action, Resource, Condition. Principle of least privilege: grant only the minimum permissions needed to perform a task. Always enable MFA on the root account and all human IAM users.',
          tip: 'Never use the root account for daily operations. Create an IAM admin user and lock away the root credentials.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Write Least-Privilege Policies (15 minutes)',
          content: 'Each IAM policy should be scoped to specific resources and actions. Avoid wildcard (*) permissions in production. Use conditions to further restrict access (e.g., require MFA, limit by IP, restrict to specific tags).',
          code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadFromSpecificTable",
      "Effect": "Allow",
      "Action": [
        "dynamodb:GetItem",
        "dynamodb:Query"
      ],
      "Resource": "arn:aws:dynamodb:us-east-1:123456789:table/Users"
    },
    {
      "Sid": "WriteToSpecificBucket",
      "Effect": "Allow",
      "Action": [
        "s3:PutObject"
      ],
      "Resource": "arn:aws:s3:::reports-bucket/*"
    },
    {
      "Sid": "DecryptWithSpecificKey",
      "Effect": "Allow",
      "Action": [
        "kms:Decrypt"
      ],
      "Resource": "arn:aws:kms:us-east-1:123456789:key/my-key-id"
    }
  ]
}`,
          language: 'bash'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Encryption & Secrets Management (10 minutes)',
          content: 'KMS (Key Management Service) manages encryption keys; use it for S3, EBS, RDS, and Secrets Manager encryption. Secrets Manager and SSM Parameter Store securely store database passwords, API keys, and credentials. Security groups restrict network access; use VPC endpoints to keep traffic within the AWS network.',
          tip: 'Use Secrets Manager for credentials that need automatic rotation. Use SSM Parameter Store for simple config values.'
        },
        {
          emoji: '💡',
          title: 'Step 4: Compliance & Best Practices (5 minutes)',
          content: 'Compliance frameworks (SOC 2, HIPAA, PCI-DSS) require specific controls — AWS Artifact provides compliance reports. Enable CloudTrail for API audit logging, AWS Config for configuration compliance, and GuardDuty for threat detection. Regularly review IAM policies with IAM Access Analyzer.',
          tip: 'Enable CloudTrail in all regions from day one — it\'s your audit log for every API call made in your AWS account.'
        }
      ]
    },
    {
      id: 'cl-architecture',
      title: 'Cloud Architecture Patterns',
      description: 'Multi-AZ, multi-region, disaster recovery (RPO/RTO), auto-scaling, blue/green deployment, and feature flags.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: High Availability Patterns (10 minutes)',
          content: 'Multi-AZ deployments replicate across availability zones for high availability within a region. Multi-region architectures provide disaster recovery and lower latency for global users. RPO (Recovery Point Objective) is max acceptable data loss; RTO (Recovery Time Objective) is max acceptable downtime. Auto-scaling groups adjust instance count based on demand — define min, max, desired, and scaling policies.',
          tip: 'Start with Multi-AZ. Only go multi-region when you need sub-100ms latency globally or strict DR requirements.'
        },
        {
          emoji: '🚀',
          title: 'Step 2: Deployment Strategies (10 minutes)',
          content: 'Blue/green deployment: run two identical environments, switch traffic from blue (old) to green (new) instantly. Canary deployment: route a small percentage of traffic to the new version, then gradually increase. Design for failure: assume any component can fail, use circuit breakers, retries with backoff, and graceful degradation.',
          tip: 'Blue/green is safest for critical services. Canary is best when you want data-driven confidence before full rollout.'
        },
        {
          emoji: '💡',
          title: 'Step 3: Feature Flags (15 minutes)',
          content: 'Feature flags decouple deployment from release — deploy code but toggle features on/off without redeploying. Use deterministic hashing for consistent user experiences during gradual rollouts.',
          code: `interface FeatureFlags {
  [key: string]: { enabled: boolean; rolloutPercentage: number };
}

async function getFeatureFlags(): Promise<FeatureFlags> {
  // In production: fetch from LaunchDarkly, AWS AppConfig, etc.
  const response = await fetch(process.env.FLAGS_URL!);
  return response.json();
}

function isFeatureEnabled(
  flags: FeatureFlags, flag: string, userId: string
): boolean {
  const feature = flags[flag];
  if (!feature || !feature.enabled) return false;
  if (feature.rolloutPercentage >= 100) return true;
  // Deterministic: same user always gets same result
  const hash = userId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return (hash % 100) < feature.rolloutPercentage;
}

// Usage in API route
const flags = await getFeatureFlags();
if (isFeatureEnabled(flags, 'new-checkout', user.id)) {
  return newCheckoutFlow(req, res);
}
return legacyCheckoutFlow(req, res);`,
          language: 'typescript'
        }
      ]
    },
    {
      id: 'cl-project',
      title: 'Mini Project: Deploy Full Stack',
      description: 'Dockerize a React + Node app, orchestrate with docker-compose, set up GitHub Actions CI/CD, deploy to AWS with SSL.',
      completed: false,
      steps: [
        {
          emoji: '🧱',
          title: 'Step 1: Dockerize Frontend & Backend (20 minutes)',
          content: 'Dockerize both frontend (React with NGINX) and backend (Node.js) with optimized multi-stage builds. Use .dockerignore files to keep images lean. The frontend build outputs static files served by NGINX; the backend runs as a Node.js process.',
          tip: 'Use NGINX for the frontend container — it serves static files efficiently and can handle reverse proxy duties.'
        },
        {
          emoji: '📦',
          title: 'Step 2: Orchestrate with Docker Compose (15 minutes)',
          content: 'Use docker-compose to orchestrate API, frontend, database, and cache containers locally. Add healthchecks so services wait for dependencies to be truly ready, not just started.',
          code: `version: '3.9'
services:
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    depends_on:
      - api

  api:
    build:
      context: ./api
      dockerfile: Dockerfile
    environment:
      - DATABASE_URL=postgres://user:pass@db:5432/app
      - NODE_ENV=production
    depends_on:
      db:
        condition: service_healthy

  db:
    image: postgres:16-alpine
    volumes:
      - pgdata:/var/lib/postgresql/data
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: app
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U user"]
      interval: 5s
      retries: 5

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./certs:/etc/nginx/certs
    depends_on:
      - frontend
      - api

volumes:
  pgdata:`,
          language: 'yaml'
        },
        {
          emoji: '🔧',
          title: 'Step 3: Set Up GitHub Actions CI/CD (15 minutes)',
          content: 'Set up GitHub Actions to lint, test, build Docker images, and push to ECR on every merge to main. Use environment-specific configs: .env.development for local, Parameter Store for staging/production.',
          tip: 'Tag Docker images with the git SHA for traceability — you can always trace a running container back to its exact commit.'
        },
        {
          emoji: '🚀',
          title: 'Step 4: Deploy to AWS with SSL (20 minutes)',
          content: 'Deploy to AWS using ECS Fargate (serverless containers) or EC2 instances behind an ALB. Configure a custom domain with Route 53 and SSL certificate via ACM (AWS Certificate Manager). Use environment-specific configs via SSM Parameter Store for staging and production.',
          tip: 'ACM provides free SSL certificates for domains managed through AWS. Always enforce HTTPS in production.'
        }
      ]
    }
  ],
  videos: [
    { id: 'cl-v1', title: 'Docker Tutorial for Beginners (Hindi)', youtubeId: 'woE44bBTEbA', duration: '1:30:00', channel: 'TrainWithShubham' },
    { id: 'cl-v2', title: 'Kubernetes Complete Course (Hindi)', youtubeId: 'FqfoDUhzyDo', duration: '2:00:00', channel: 'Abhishek Veeramalla' },
    { id: 'cl-v3', title: 'AWS Zero to Hero (Hindi)', youtubeId: 'N7gxfRLl110', duration: '1:45:00', channel: 'Abhishek Veeramalla' },
    { id: 'cl-v4', title: 'GitHub Actions Complete Tutorial (Hindi)', youtubeId: 'GEpGv-gVOCk', duration: '45:00', channel: 'TrainWithShubham' },
    { id: 'cl-v5', title: 'Terraform Complete Course (Hindi)', youtubeId: 'bSrV1Dr8yqo', duration: '1:30:00', channel: 'TechnicalGuftgu' }
  ],
  notes: [
    {
      id: 'cl-n1',
      title: 'Docker Essentials',
      category: 'cloud',
      content: `# Docker Essentials

## Core Concepts
- **Image**: Read-only template with application code and dependencies
- **Container**: Running instance of an image (isolated process)
- **Dockerfile**: Instructions to build an image
- **Registry**: Storage for images (Docker Hub, ECR, GCR)

## Essential Commands
\`\`\`bash
# Build an image
docker build -t myapp:1.0 .

# Run a container
docker run -d -p 3000:3000 --name api myapp:1.0

# List running containers
docker ps

# View logs
docker logs -f api

# Execute command in running container
docker exec -it api sh

# Stop and remove
docker stop api && docker rm api

# Remove unused images/containers/volumes
docker system prune -a
\`\`\`

## Dockerfile Best Practices
\`\`\`dockerfile
# 1. Use specific base image tags (not :latest)
FROM node:20-alpine

# 2. Set working directory
WORKDIR /app

# 3. Copy dependency files first (layer caching)
COPY package*.json ./
RUN npm ci --only=production

# 4. Copy source code
COPY . .

# 5. Run as non-root user
USER node

# 6. Use EXPOSE to document the port
EXPOSE 3000

# 7. Use exec form for CMD
CMD ["node", "dist/index.js"]
\`\`\`

## Multi-Stage Build Pattern
\`\`\`dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
USER node
CMD ["node", "dist/index.js"]
\`\`\`
This reduces the final image size by excluding dev dependencies and source files.`
    },
    {
      id: 'cl-n2',
      title: 'AWS Services Cheatsheet',
      category: 'cloud',
      content: `# AWS Services Cheatsheet

## Compute
| Service | Use Case |
|---------|----------|
| **EC2** | Virtual servers, full control over OS |
| **Lambda** | Serverless functions, event-driven, max 15 min |
| **ECS/Fargate** | Container orchestration (Fargate = serverless) |
| **EKS** | Managed Kubernetes |
| **Elastic Beanstalk** | PaaS - deploy code, AWS manages infra |

## Storage
| Service | Use Case |
|---------|----------|
| **S3** | Object storage (files, images, backups) |
| **EBS** | Block storage for EC2 (like a hard drive) |
| **EFS** | Shared file system across multiple EC2 |
| **Glacier** | Archival storage (cheap, slow retrieval) |

## Database
| Service | Use Case |
|---------|----------|
| **RDS** | Managed relational DB (Postgres, MySQL) |
| **Aurora** | AWS-optimized relational DB (5x faster) |
| **DynamoDB** | NoSQL key-value, single-digit ms latency |
| **ElastiCache** | Managed Redis or Memcached |

## Networking
| Service | Use Case |
|---------|----------|
| **VPC** | Isolated virtual network |
| **CloudFront** | CDN (content delivery) |
| **Route 53** | DNS management |
| **ALB/NLB** | Load balancing (L7 / L4) |
| **API Gateway** | REST/WebSocket API management |

## Messaging
| Service | Use Case |
|---------|----------|
| **SQS** | Message queue (decouple services) |
| **SNS** | Pub/sub notifications |
| **EventBridge** | Event bus for event-driven architectures |

## Security
| Service | Use Case |
|---------|----------|
| **IAM** | Users, roles, permissions |
| **KMS** | Encryption key management |
| **Secrets Manager** | Store and rotate secrets |
| **WAF** | Web application firewall |`
    },
    {
      id: 'cl-n3',
      title: 'Docker Compose for Development',
      category: 'cloud',
      content: `# Docker Compose for Development

## Why Docker Compose?
- Define multi-container apps in one file
- Reproducible development environments
- New team members run one command: \`docker compose up\`

## Full-Stack Example
\`\`\`yaml
version: '3.9'

services:
  api:
    build:
      context: ./api
      target: development  # Use dev stage of multi-stage Dockerfile
    ports:
      - "3000:3000"
      - "9229:9229"  # Node.js debugger
    volumes:
      - ./api/src:/app/src  # Hot reload source code
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgres://dev:dev@db:5432/myapp
    depends_on:
      db:
        condition: service_healthy
    command: npx nodemon --inspect=0.0.0.0:9229 src/index.ts

  web:
    build:
      context: ./web
      target: development
    ports:
      - "5173:5173"
    volumes:
      - ./web/src:/app/src
    environment:
      - VITE_API_URL=http://localhost:3000

  db:
    image: postgres:16-alpine
    ports:
      - "5432:5432"
    environment:
      POSTGRES_USER: dev
      POSTGRES_PASSWORD: dev
      POSTGRES_DB: myapp
    volumes:
      - pgdata:/var/lib/postgresql/data
      - ./db/init.sql:/docker-entrypoint-initdb.d/init.sql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U dev"]
      interval: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  pgdata:
\`\`\`

## Useful Commands
\`\`\`bash
docker compose up -d          # Start all services in background
docker compose logs -f api    # Follow logs for api service
docker compose exec api sh    # Shell into running container
docker compose down -v        # Stop and remove volumes
docker compose build --no-cache  # Rebuild images from scratch
\`\`\``
    },
    {
      id: 'cl-n4',
      title: 'Kubernetes Commands Cheatsheet',
      category: 'cloud',
      content: `# Kubernetes Commands Cheatsheet

## Cluster Info
\`\`\`bash
kubectl cluster-info
kubectl get nodes
kubectl get namespaces
\`\`\`

## Pods
\`\`\`bash
kubectl get pods                          # List pods in default namespace
kubectl get pods -n production            # List pods in specific namespace
kubectl get pods -o wide                  # Show node and IP info
kubectl describe pod my-pod               # Detailed pod info + events
kubectl logs my-pod -f                    # Stream pod logs
kubectl logs my-pod -c my-container       # Logs from specific container
kubectl exec -it my-pod -- sh             # Shell into a pod
kubectl delete pod my-pod                 # Delete a pod
\`\`\`

## Deployments
\`\`\`bash
kubectl apply -f deployment.yaml          # Create/update from file
kubectl get deployments                   # List deployments
kubectl rollout status deploy/my-app      # Watch rollout progress
kubectl rollout history deploy/my-app     # View rollout history
kubectl rollout undo deploy/my-app        # Rollback to previous version
kubectl scale deploy/my-app --replicas=5  # Scale manually
\`\`\`

## Services & Networking
\`\`\`bash
kubectl get svc                           # List services
kubectl get ingress                       # List ingress rules
kubectl port-forward svc/my-svc 8080:80   # Port forward to local
\`\`\`

## Config & Secrets
\`\`\`bash
kubectl create configmap my-config --from-file=config.yaml
kubectl create secret generic my-secret --from-literal=password=s3cret
kubectl get configmaps
kubectl get secrets
\`\`\`

## Debugging
\`\`\`bash
kubectl get events --sort-by='.lastTimestamp'   # Recent events
kubectl top pods                                 # Resource usage
kubectl describe node my-node                    # Node details
kubectl run debug --image=busybox -it --rm -- sh # Temp debug pod
\`\`\``
    },
    {
      id: 'cl-n5',
      title: 'CI/CD Best Practices',
      category: 'cloud',
      content: `# CI/CD Best Practices

## Pipeline Design Principles
1. **Fast feedback**: Lint and unit tests run first (fail fast)
2. **Parallelism**: Run independent jobs concurrently
3. **Caching**: Cache dependencies to avoid repeated downloads
4. **Immutable artifacts**: Build once, deploy the same artifact to all environments
5. **Secrets management**: Never hardcode credentials, use encrypted secrets

## GitHub Actions Example
\`\`\`yaml
name: CI/CD
on:
  push:
    branches: [main]
  pull_request:

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'npm' }
      - run: npm ci
      - run: npm run lint

  test:
    runs-on: ubuntu-latest
    needs: lint
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'npm' }
      - run: npm ci
      - run: npm test -- --coverage
      - uses: actions/upload-artifact@v4
        with:
          name: coverage
          path: coverage/

  deploy:
    if: github.ref == 'refs/heads/main'
    needs: test
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - run: echo "Deploy to production"
\`\`\`

## Deployment Strategies

| Strategy | Downtime | Risk | Rollback |
|----------|----------|------|----------|
| **Rolling** | None | Medium | Slow |
| **Blue/Green** | None | Low | Instant (switch back) |
| **Canary** | None | Lowest | Fast (route away) |
| **Recreate** | Yes | High | Redeploy old version |

## Key Metrics to Track
- **Deployment frequency**: How often you deploy (daily is good)
- **Lead time**: Commit to production (hours, not weeks)
- **MTTR**: Mean time to recover from failure
- **Change failure rate**: % of deployments causing incidents`
    }
  ],
  questions: [
    {
      id: 'cl-q1',
      question: 'What is the difference between a Docker image and a Docker container?',
      answer: 'A Docker image is a read-only template with your app code and dependencies. A container is a running instance of that image. Think of the image as a blueprint and the container as the actual running application. You can create many containers from the same image.',
      difficulty: 'easy'
    },
    {
      id: 'cl-q2',
      question: 'What is Infrastructure as Code (IaC) and why is it important?',
      answer: 'Infrastructure as Code means defining your cloud infrastructure in config files (like Terraform or CloudFormation) instead of clicking through a console manually. This lets you version-control your infrastructure, reproduce environments exactly, and automate provisioning. If something breaks, you can see exactly what changed in git history.',
      difficulty: 'medium'
    },
    {
      id: 'cl-q3',
      question: 'Compare blue/green, canary, and rolling deployment strategies.',
      answer: 'Blue/Green runs two identical environments and switches traffic instantly to the new version — easy rollback but needs double the infrastructure. Canary sends a small percentage of traffic to the new version first, then gradually increases if everything looks good. Rolling gradually replaces old instances with new ones a few at a time. Each trades off between speed, cost, and risk.',
      difficulty: 'hard'
    },
    {
      id: 'cl-q4',
      question: 'What is the difference between a Docker volume and a bind mount?',
      answer: 'A volume is managed by Docker and stored in Docker\'s own storage area. A bind mount maps a specific folder from your host machine into the container. Volumes are better for production (portable, easy to back up). Bind mounts are handy during development for hot-reloading code changes.',
      difficulty: 'easy'
    },
    {
      id: 'cl-q5',
      question: 'Explain the relationship between Kubernetes Pods, Services, and Deployments.',
      answer: 'Pods are the smallest unit — one or more containers running together. Deployments manage Pods by ensuring the right number of replicas are running and handling updates/rollbacks. Services give Pods a stable network address and load balance traffic across them, since individual Pods can be created and destroyed at any time.',
      difficulty: 'medium'
    },
    {
      id: 'cl-q6',
      question: 'How does a container differ from a virtual machine?',
      answer: 'A virtual machine runs a full operating system with its own kernel, taking gigabytes of space and minutes to boot. A container shares the host OS kernel and only packages the app and its dependencies, so it\'s megabytes in size and starts in seconds. Containers are lighter and faster; VMs provide stronger isolation.',
      difficulty: 'easy'
    },
    {
      id: 'cl-q7',
      question: 'What are multi-stage Docker builds and why should you use them?',
      answer: 'Multi-stage builds use multiple FROM statements in one Dockerfile. You build your app in one stage (with all build tools), then copy only the final output to a clean, small production image. This keeps your production image small and secure by excluding build tools, source code, and dev dependencies.',
      difficulty: 'medium'
    },
    {
      id: 'cl-q8',
      question: 'What is cloud computing?',
      answer: 'Cloud computing means renting servers, storage, and other resources from a provider (like AWS, Azure, or GCP) over the internet instead of buying and maintaining your own hardware. You pay for what you use, can scale up or down on demand, and the provider handles the physical infrastructure.',
      difficulty: 'easy'
    },
    {
      id: 'cl-q9',
      question: 'What is the difference between IaaS, PaaS, and SaaS?',
      answer: 'IaaS (Infrastructure as a Service) gives you raw servers and networking — you manage everything above the hardware (e.g., AWS EC2). PaaS (Platform as a Service) handles the server and runtime — you just deploy code (e.g., Heroku, Vercel). SaaS (Software as a Service) is a fully built application you just use (e.g., Gmail, Slack).',
      difficulty: 'easy'
    },
    {
      id: 'cl-q10',
      question: 'What is AWS S3?',
      answer: 'AWS S3 (Simple Storage Service) is cloud-based object storage. You can store any type of file (images, videos, backups, logs) in "buckets." It\'s highly durable, scalable, and cheap. Common uses include hosting static websites, storing user uploads, and keeping application backups.',
      difficulty: 'easy'
    },
    {
      id: 'cl-q11',
      question: 'What is a VPC (Virtual Private Cloud)?',
      answer: 'A VPC is your own private network inside a cloud provider. It isolates your resources (servers, databases) from other customers. You control the IP ranges, subnets, route tables, and security rules. Think of it like having your own private section of the cloud.',
      difficulty: 'easy'
    },
    {
      id: 'cl-q12',
      question: 'What is serverless computing?',
      answer: 'Serverless means you write functions and the cloud provider runs them for you without you managing any servers. Examples include AWS Lambda and Cloudflare Workers. You only pay when your code actually runs, and it scales automatically. You don\'t worry about servers, OS updates, or capacity planning.',
      difficulty: 'easy'
    },
    {
      id: 'cl-q13',
      question: 'What is CI/CD?',
      answer: 'CI (Continuous Integration) automatically builds and tests your code every time you push changes. CD (Continuous Deployment/Delivery) automatically deploys tested code to production. Together, CI/CD pipelines (using tools like GitHub Actions or Jenkins) catch bugs early and ship updates faster.',
      difficulty: 'easy'
    },
    {
      id: 'cl-q14',
      question: 'What is Docker Compose?',
      answer: 'Docker Compose is a tool for defining and running multi-container applications using a single YAML file (docker-compose.yml). Instead of starting each container manually, you define all your services (app, database, cache) in one file and run docker compose up to start everything together.',
      difficulty: 'easy'
    },
    {
      id: 'cl-q15',
      question: 'What are Kubernetes namespaces?',
      answer: 'Namespaces are a way to divide a single Kubernetes cluster into separate virtual clusters. They let different teams or environments (dev, staging, prod) share the same cluster while keeping their resources isolated. You can set resource limits and access controls per namespace to prevent one team from affecting another.',
      difficulty: 'medium'
    },
    {
      id: 'cl-q16',
      question: 'What is a load balancer in cloud?',
      answer: 'A load balancer distributes incoming network traffic across multiple servers so no single server gets overwhelmed. It improves availability (if one server goes down, traffic goes to others) and performance (requests are spread evenly). Cloud providers offer managed load balancers like AWS ALB and GCP Load Balancer.',
      difficulty: 'easy'
    },
    {
      id: 'cl-q17',
      question: 'What is auto-scaling?',
      answer: 'Auto-scaling automatically adds or removes server instances based on demand. When traffic spikes, it spins up more servers; when traffic drops, it scales down to save costs. You define rules like "add a server when CPU usage exceeds 70%." This ensures your app handles traffic spikes without you manually provisioning servers.',
      difficulty: 'medium'
    },
    {
      id: 'cl-q18',
      question: 'What is Terraform?',
      answer: 'Terraform is an open-source Infrastructure as Code tool by HashiCorp. You write .tf files to define cloud resources (servers, databases, DNS) and Terraform creates, updates, or deletes them to match your configuration. It works across multiple cloud providers (AWS, Azure, GCP) and tracks the current state of your infrastructure so it knows what needs to change.',
      difficulty: 'medium'
    },
    {
      id: 'cl-q19',
      question: 'What is a CDN?',
      answer: 'A CDN (Content Delivery Network) is a network of servers spread across the world that caches your content closer to users. When someone in Tokyo requests your website hosted in the US, the CDN serves it from a nearby server in Asia instead. This makes websites load much faster. Examples include Cloudflare and AWS CloudFront.',
      difficulty: 'easy'
    },
    {
      id: 'cl-q20',
      question: 'What are environment variables in Docker?',
      answer: 'Environment variables in Docker let you pass configuration values into containers at runtime without hardcoding them in your image. You set them using the -e flag, in docker-compose.yml, or in a .env file. Common uses include database URLs, API keys, and feature flags.',
      difficulty: 'easy'
    }
  ]
};
