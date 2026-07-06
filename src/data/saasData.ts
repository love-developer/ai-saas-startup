import { 
  FeatureItem, 
  WorkflowStep, 
  AutomationCard, 
  TestimonialItem, 
  PricingTier, 
  FAQItem, 
  BlogPost, 
  JobOpening 
} from "../types";

export const COMPANIES = [
  { name: "Stripe", logo: "⚡" },
  { name: "Linear", logo: "⧉" },
  { name: "Vercel", logo: "▲" },
  { name: "Retool", logo: "⚿" },
  { name: "Figma", logo: "❖" },
  { name: "Supabase", logo: "⚡" }
];

export const FEATURES: FeatureItem[] = [
  {
    id: "orchestrator",
    title: "Multi-Agent Orchestrator",
    description: "Coordinate a matrix of autonomous agents. Dispatch sub-tasks, synchronize state, and aggregate real-time intelligence dynamically.",
    icon: "Cpu",
    category: "Core Engine",
    metric: "12,000+",
    metricLabel: "Tasks/sec"
  },
  {
    id: "memory",
    title: "Persistent Context Vector",
    description: "Unify long-term episodic storage with dynamic vector indexes. Enable agents to recall historic states and adapt to evolving user intentions.",
    icon: "Database",
    category: "Memory",
    metric: "0.4ms",
    metricLabel: "Retrieval Latency"
  },
  {
    id: "pipelines",
    title: "Self-Healing AI Pipelines",
    description: "Run mission-critical automation with auto-retry mechanisms, model fallback paths, and runtime schema verification.",
    icon: "Layers",
    category: "Security & Operations",
    metric: "99.99%",
    metricLabel: "Operational Uptime"
  },
  {
    id: "integrations",
    title: "Bespoke System Integrations",
    description: "Plug straight into database systems, email channels, Slack, cloud containers, and standard web APIs through secure proxy gateways.",
    icon: "Network",
    category: "Integrations",
    metric: "200+",
    metricLabel: "SDK Connectors"
  },
  {
    id: "multimodal",
    title: "Multimodal Perception",
    description: "Process live audio streams, PDF documents, high-fidelity images, and real-time videos with absolute semantic depth.",
    icon: "Eye",
    category: "Perception",
    metric: "94.8%",
    metricLabel: "Accuracy Threshold"
  },
  {
    id: "developer",
    title: "Developer Playground",
    description: "Build, prototype, and inspect agent calls with visual graphs, step-by-step telemetry, and immediate production-ready export.",
    icon: "Code2",
    category: "Developer Experience",
    metric: "1-Click",
    metricLabel: "Cloud Deploy"
  }
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 1,
    title: "Ingress & Parsing",
    phase: "Phase 1: Ingest",
    description: "Multi-format data flows into Aether. Standardizes PDFs, raw audio, and database tables into unified semantic schemas.",
    status: "completed",
    delay: 0.1
  },
  {
    id: 2,
    title: "Agentic Decomposition",
    phase: "Phase 2: Plan",
    description: "The core orchestrator evaluates the system state, splits the user goal into multi-agent subtasks, and assigns executors.",
    status: "active",
    delay: 0.2
  },
  {
    id: 3,
    title: "Parallel Synthesis",
    phase: "Phase 3: Execute",
    description: "Agents work concurrently inside secure runtimes, using code sandboxes to solve technical, math, or data challenges.",
    status: "upcoming",
    delay: 0.3
  },
  {
    id: 4,
    title: "Consensus & Delivery",
    phase: "Phase 4: Output",
    description: "Aggregates, compiles, and verifies outputs against the schema, then delivers fully polished final solutions.",
    status: "upcoming",
    delay: 0.4
  }
];

export const AUTOMATION_CARDS: AutomationCard[] = [
  {
    title: "Enterprise Knowledge Sync",
    description: "Synchronizes knowledge models across Salesforce, Notion, and Jira with real-time semantic synthesis.",
    status: "Synchronizing",
    efficiency: "+87% speed",
    runtime: "Continuous"
  },
  {
    title: "Autonomous Customer Care",
    description: "Handles Tier-1 and Tier-2 support requests with complex billing refunds and order status adjustments.",
    status: "Listening",
    efficiency: "92% deflected",
    runtime: "4.2s latency"
  },
  {
    title: "Financial Anomaly Pipeline",
    description: "Detects transaction discrepancies across multi-currency ledgers using machine learning consensus.",
    status: "Monitoring",
    efficiency: "0% false alarms",
    runtime: "0.2ms/tx"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: "Aether AI transformed how we manage database triggers and event logs. Tasks that took team days are now completed by autonomous agents in milliseconds.",
    author: "Elena Vance",
    role: "VP of Engineering",
    company: "LinearX",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    quote: "The interface alone is a masterclass in UX design. But the underlying multi-agent synchronizer is where the real wizardry lives. Absolute recommendation.",
    author: "Kaelen Mercer",
    role: "Head of Product",
    company: "Synthesia",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    quote: "We replaced our complex script chains with Aether's self-healing pipelines. In the first week, we eliminated all runtime failures and cut API costs by 42%.",
    author: "Sarah Jenkins",
    role: "Director of Infrastructure",
    company: "Vercel-Partner",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Developer",
    priceMonthly: "$0",
    priceAnnually: "$0",
    description: "For builders and researchers building proof-of-concept AI pipelines.",
    features: [
      "Up to 3 concurrent active agents",
      "Standard LLM fallback routing",
      "50,000 monthly operation credits",
      "Community discord support",
      "Access to Developer Playground"
    ],
    ctaText: "Start building free",
    popular: false
  },
  {
    name: "Pro Scale",
    priceMonthly: "$79",
    priceAnnually: "$64",
    description: "For high-performance startups and production-ready applications.",
    features: [
      "Unlimited concurrent agents",
      "High-speed context vector index",
      "1,000,000 monthly operation credits",
      "Self-healing pipeline auto-retries",
      "Priority email and Slack support",
      "Custom system integration proxy"
    ],
    ctaText: "Upgrade to Pro",
    popular: true,
    badge: "Most Popular"
  },
  {
    name: "Enterprise",
    priceMonthly: "Custom",
    priceAnnually: "Custom",
    description: "For enterprise scale requiring dedicated compliance, high SLAs, and custom model fine-tuning.",
    features: [
      "Dedicated secure runtimes",
      "SOC-2 Type II custom environments",
      "Unlimited monthly credits",
      "Custom SLA & private cloud hosting",
      "Dedicated AI Solutions Architect",
      "On-prem agent orchestration"
    ],
    ctaText: "Contact Sales",
    popular: false
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What makes Aether AI different from building with LangChain or AutoGPT?",
    answer: "Aether AI is a fully compiled multi-agent orchestration engine. We provide ultra-low latency state synchronization, custom visual telemetry, and built-in self-healing pipelines. You get a production-ready system out of the box instead of maintaining brittle script pipelines yourself."
  },
  {
    question: "How does the self-healing feature actually work?",
    answer: "When an agentic action fails—such as an external API timeout or an unexpected response schema format—Aether dynamically catches the exception, spins up a correction agent to resolve the schema divergence or routes to alternative model endpoints automatically within milliseconds."
  },
  {
    question: "Can I host Aether agents in my own virtual private cloud (VPC)?",
    answer: "Yes. Enterprise tier users can deploy our secure execution runner onto their own AWS, GCP, or Azure VPC, keeping sensitive enterprise database networks completely insulated from external traffic."
  },
  {
    question: "How are monthly operation credits calculated?",
    answer: "Credits are consumed based on model execution steps, agent decisions, and tool calls. Standard text generations consume 1 credit, visual perception tasks consume 5, and custom sandbox code executions consume 10 credits."
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "How We Optimized Agent State Sync Under 10ms",
    excerpt: "Discover the consensus mechanisms and internal event streams we built to synchronize multi-agent memory pools with zero lag.",
    category: "Engineering",
    date: "June 28, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&h=450&q=80",
    author: {
      name: "Marcus Vance",
      role: "Lead Systems Architect",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80"
    }
  },
  {
    id: "2",
    title: "The Architecture of Self-Healing Enterprise AI Pipelines",
    excerpt: "A deep dive into fallback patterns, recursive corrections, and type assertion loops that prevent production agent failures.",
    category: "Architecture",
    date: "June 14, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&h=450&q=80",
    author: {
      name: "Sophia Ray",
      role: "VP of Product",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&h=100&q=80"
    }
  },
  {
    id: "3",
    title: "Designing for AI: Interactive Telemetry & Agent Control Loops",
    excerpt: "How our design team crafted pixel-perfect visual state graphs that make autonomous operations legible and trustworthy.",
    category: "Design",
    date: "May 29, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&h=450&q=80",
    author: {
      name: "Yuki Tanaka",
      role: "Principal Product Designer",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80"
    }
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "job-1",
    title: "Senior Compiler & Runtimes Engineer",
    department: "Engineering",
    location: "San Francisco, CA / Hybrid",
    type: "Full-Time",
    experience: "5+ years in V8, WASM, or Rust runtimes"
  },
  {
    id: "job-2",
    title: "AI Research Scientist - Multi-Agent Consensus",
    department: "AI Research",
    location: "San Francisco, CA / Remote",
    type: "Full-Time",
    experience: "PhD in CS/ML with publications in NeurIPS/ICML"
  },
  {
    id: "job-3",
    title: "Senior Product Designer - Developer Tooling",
    department: "Product & Design",
    location: "New York, NY / Hybrid",
    type: "Full-Time",
    experience: "4+ years crafting highly complex visual editors or IDEs"
  },
  {
    id: "job-4",
    title: "Developer Advocate - Developer Relations",
    department: "Growth",
    location: "Remote (Global)",
    type: "Full-Time",
    experience: "3+ years technical writing & public speaking experience"
  }
];
