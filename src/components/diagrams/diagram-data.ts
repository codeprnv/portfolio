export type DiagramVariant = "diagram-aegis" | "diagram-zyra" | "diagram-nda";

export interface DiagramNode {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  sublabel?: string;
  highlight?: boolean;
  note: string;
}

export interface DiagramEdge {
  id: string;
  d: string;
  tone?: "accent" | "ok" | "warn";
}

export interface DiagramSpec {
  variant: DiagramVariant;
  ariaLabel: string;
  footerTag: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export const DIAGRAM_SPECS: Record<DiagramVariant, DiagramSpec> = {
  "diagram-aegis": {
    variant: "diagram-aegis",
    ariaLabel:
      "Aegis microservices architecture: Cloudflare Edge to API Gateway, IAM, Audit, and Notification services backed by Neon PostgreSQL and Upstash Redis",
    footerTag: "OCI · AWS EC2",
    nodes: [
      {
        id: "edge",
        x: 10,
        y: 50,
        width: 62,
        height: 40,
        label: "Edge",
        sublabel: "CF DNS",
        note: "Cloudflare DNS and TLS termination fronting origin nodes.",
      },
      {
        id: "gateway",
        x: 106,
        y: 48,
        width: 80,
        height: 44,
        label: "Gateway",
        sublabel: "JWT / Rate",
        highlight: true,
        note: "api-gateway normalizes requests, validates JWTs, and enforces Redis rate limits.",
      },
      {
        id: "iam",
        x: 224,
        y: 12,
        width: 86,
        height: 32,
        label: "IAM Svc",
        note: "iam-service owns credential verification, session rotation, and RBAC.",
      },
      {
        id: "audit",
        x: 224,
        y: 54,
        width: 86,
        height: 32,
        label: "Audit Svc",
        note: "audit-service records immutable authentication and security events.",
      },
      {
        id: "notify",
        x: 224,
        y: 96,
        width: 86,
        height: 32,
        label: "Notify Svc",
        note: "notification-service dispatches verification and alert emails via Resend.",
      },
      {
        id: "postgres",
        x: 342,
        y: 28,
        width: 68,
        height: 34,
        label: "Neon PG",
        note: "Neon serverless PostgreSQL with Prisma ORM for identity & audit state.",
      },
      {
        id: "redis",
        x: 342,
        y: 78,
        width: 68,
        height: 34,
        label: "Redis",
        note: "Upstash Redis for sliding-window rate limits and token revocation lists.",
      },
    ],
    edges: [
      { id: "e-edge-gw", d: "M 72 70 L 106 70", tone: "accent" },
      { id: "e-gw-iam", d: "M 186 64 L 224 28", tone: "accent" },
      { id: "e-gw-audit", d: "M 186 70 L 224 70", tone: "ok" },
      { id: "e-gw-notify", d: "M 186 76 L 224 112", tone: "accent" },
      { id: "e-iam-pg", d: "M 310 28 L 342 45", tone: "warn" },
      { id: "e-audit-redis", d: "M 310 70 L 342 95", tone: "ok" },
      { id: "e-gw-redis", d: "M 186 82 Q 264 134 342 104", tone: "accent" },
    ],
  },
  "diagram-zyra": {
    variant: "diagram-zyra",
    ariaLabel:
      "Zyra event-driven architecture: Order Producer in Nx monorepo publishing to Confluent Kafka for Inventory and Auth/Mail consumers",
    footerTag: "Pub / Sub",
    nodes: [
      {
        id: "producer",
        x: 14,
        y: 46,
        width: 86,
        height: 48,
        label: "Order Svc",
        sublabel: "Nx App",
        note: "Order service validates shared Nx TypeScript DTOs and emits checkout events.",
      },
      {
        id: "kafka",
        x: 146,
        y: 44,
        width: 122,
        height: 52,
        label: "Kafka Bus",
        sublabel: "Confluent Topic",
        highlight: true,
        note: "Confluent Kafka decouples producers from downstream consumers with durable offsets.",
      },
      {
        id: "inventory",
        x: 312,
        y: 20,
        width: 94,
        height: 38,
        label: "Inventory",
        note: "Consumes order-created events asynchronously to reconcile stock state.",
      },
      {
        id: "notify",
        x: 312,
        y: 82,
        width: 94,
        height: 38,
        label: "Auth & Mail",
        note: "Handles email verification tokens, password resets, and order notifications.",
      },
    ],
    edges: [
      { id: "e-ord-kfk", d: "M 100 70 L 146 70", tone: "accent" },
      { id: "e-kfk-inv", d: "M 268 62 L 312 39", tone: "ok" },
      { id: "e-kfk-auth", d: "M 268 78 L 312 101", tone: "accent" },
    ],
  },
  "diagram-nda": {
    variant: "diagram-nda",
    ariaLabel:
      "Redacted enterprise triage workflow: Dynamics 365 and operations intake correlated via Copilot Studio KEDB agent to SAP modules",
    footerTag: "Redacted Blueprint",
    nodes: [
      {
        id: "intake",
        x: 16,
        y: 46,
        width: 94,
        height: 48,
        label: "D365 / Ops",
        sublabel: "Intake",
        note: "Captures L2 incident context across Dynamics 365 CRM and shipping operations.",
      },
      {
        id: "kedb",
        x: 150,
        y: 42,
        width: 118,
        height: 56,
        label: "KEDB Agent",
        sublabel: "Copilot Studio",
        highlight: true,
        note: "Matches incident symptoms against curated Known Error Database runbooks.",
      },
      {
        id: "sap",
        x: 308,
        y: 46,
        width: 96,
        height: 48,
        label: "SAP Route",
        sublabel: "TM/SD/FICO",
        note: "Routes validated diagnostics to the responsible SAP or integration boundary.",
      },
    ],
    edges: [
      { id: "e-intake-kedb", d: "M 110 70 L 150 70", tone: "accent" },
      { id: "e-kedb-sap", d: "M 268 70 L 308 70", tone: "ok" },
    ],
  },
};
