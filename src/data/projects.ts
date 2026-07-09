import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "retail-sales-data-warehouse",
    title: "Retail Sales Data Warehouse with OLAP & Pattern Mining",
    tagline: "Turning 1M+ messy transactions into insights people actually use",
    description:
      "A star-schema data warehouse with OLAP cubes and pattern-mining on top, built to help a retail business slice its sales data and understand how customers actually shop.",
    image: "/projects/retail-warehouse.jpg",
    screenshots: [
      "/projects/retail-screenshot-1.jpg",
      "/projects/retail-screenshot-2.jpg",
    ],
    technologies: [
      "Python",
      "SQL",
      "Star Schema",
      "ETL",
      "OLAP",
      "Data Mining",
      "Association Rule Mining",
    ],
    github: "https://github.com/darshan844",
    featured: true,
    problem:
      "The business had over a million transactional records spread across product categories, but no clean way to ask questions of that data. Reporting was slow and ad-hoc, and nobody could easily see trends in what customers were buying together.",
    solution:
      "I designed a star-schema warehouse with proper dimensional modeling, built ETL pipelines to consolidate everything into one place, and layered OLAP cubes and data-mining on top so the team could actually explore sales trends and purchasing behavior.",
    challenges: [
      "Consolidating 1M+ structured and unstructured records into a clean, query-friendly model",
      "Designing dimensions and fact tables that stayed fast as the data grew",
      "Making association rule mining trustworthy enough to influence real inventory and pricing calls",
    ],
    results: [
      "Cut analytical query time by roughly 60% with the star-schema design and SQL-based data management",
      "Reduced ad-hoc BI reporting effort by about 50% through OLAP cubes and aggregation workflows",
      "Surfaced cross-sell patterns across 5+ product categories that fed directly into inventory and pricing strategy",
    ],
    overview:
      "This started as a graduate data-warehousing project and grew into a genuinely useful analytics stack. The idea was simple: take a pile of raw retail transactions and make them answerable. I focused on dimensional modeling done properly, plus a mining layer that goes beyond dashboards to find patterns a human might miss.",
    architecture:
      "Raw transactional data flows through Python and SQL ETL pipelines into a star schema with a central sales fact table and dimensions for products, customers, time, and stores. OLAP cubes sit on top for fast roll-up and drill-down, and a data-mining layer runs association rule mining to surface cross-sell relationships.",
    implementation:
      "I built the ETL in Python with SQL for the heavier transformations, cleaning and conforming 1M+ records before loading. Aggregation workflows precompute the metrics executives ask for most, and the association rule mining runs over transaction baskets across 5+ product categories to find items that sell together.",
    engineeringDecisions: [
      "Chose a star schema over a fully normalized model to keep analytical queries fast and readable",
      "Precomputed OLAP aggregations so common BI questions return instantly instead of scanning raw data",
      "Used association rule mining rather than simple correlation to get patterns that hold up under scrutiny",
    ],
    metrics: [
      { label: "Records Consolidated", value: "1M+" },
      { label: "Query Time Reduced", value: "60%" },
      { label: "BI Reporting Effort", value: "-50%" },
      { label: "Product Categories", value: "5+" },
    ],
    lessonsLearned: [
      "Getting the dimensional model right up front saves you from endless downstream pain",
      "Precomputed aggregations are boring but they're what makes an analytics tool feel fast",
      "A pattern is only useful if a business person trusts it enough to act on it",
    ],
    futureImprovements: [
      "Add a lightweight demand-forecasting model on top of the gold layer",
      "Wire the cubes into an interactive dashboard for self-serve exploration",
      "Automate the ETL on a schedule so the warehouse stays fresh without manual runs",
    ],
  },
  {
    slug: "freightvoice",
    title: "FreightVoice",
    tagline: "A YC hackathon finalist that reads risk in freight, live",
    description:
      "An autonomous AI agent that fuses weather, driver sentiment, and delivery data into live risk analytics for freight operations—built for the Y-Combinator Voice Agents Hackathon, where it made the finals out of 150 teams.",
    image: "/projects/freightvoice.jpg",
    screenshots: [
      "/projects/freight-screenshot-1.jpg",
      "/projects/freight-screenshot-2.jpg",
    ],
    technologies: [
      "Python",
      "LLM Orchestration",
      "RAG",
      "NVIDIA Nemotron-3",
      "vLLM",
      "Real-time Pipelines",
    ],
    github: "https://github.com/darshan844",
    featured: true,
    problem:
      "Freight operations sit on a flood of unstructured signals—weather alerts, driver check-ins, delivery metrics—but by the time anyone stitches them together, the moment to act has passed. We wanted something that watches all of it and tells you where the risk is right now.",
    solution:
      "We built an autonomous agent that pulls those signals together in real time using LLM orchestration and RAG, and generates live risk analytics on a monitoring dashboard—fast enough to actually change an operational decision.",
    challenges: [
      "Fusing very different data sources (NOAA weather, driver sentiment, delivery metrics) into one coherent risk picture",
      "Keeping the whole pipeline under two seconds so insights arrive while they still matter",
      "Making an autonomous agent reliable enough to demo live in front of judges",
    ],
    results: [
      "Reached the finals as one of the top teams out of 150 at the YC Voice Agents Hackathon",
      "Delivered sub-2-second, actionable risk insights on live operational data",
      "Fused NOAA weather, driver sentiment, and delivery metrics into a single real-time view",
    ],
    overview:
      "FreightVoice was a sprint, and one of my favorite things I've built. The goal was an agent that doesn't just answer questions but continuously reasons over live freight data and flags risk before it becomes a problem. Getting it fast and dependable enough to run in front of a live audience was the real test.",
    architecture:
      "Streaming data from NOAA weather, driver sentiment, and delivery metrics feeds a low-latency pipeline. An LLM orchestration layer coordinates the agent's reasoning, with RAG pulling in relevant context, and NVIDIA Nemotron-3 served through vLLM handles inference. The output lands on a live risk-analytics and monitoring dashboard.",
    implementation:
      "I focused on the real-time path—keeping latency low by serving Nemotron-3 with vLLM and being deliberate about what the agent retrieves and when. The orchestration layer decides which signals matter for a given decision, and the dashboard renders risk as it changes rather than on a refresh.",
    engineeringDecisions: [
      "Served NVIDIA Nemotron-3 through vLLM to hit the sub-2s latency the demo needed",
      "Used RAG so the agent reasoned over fresh operational context instead of stale prompts",
      "Designed the pipeline to be observable end-to-end so we could trust it live on stage",
    ],
    metrics: [
      { label: "Teams Competing", value: "150" },
      { label: "Result", value: "Finalist" },
      { label: "Insight Latency", value: "<2s" },
      { label: "Signals Fused", value: "3" },
    ],
    lessonsLearned: [
      "For real-time agents, latency is a feature—everything else is negotiable",
      "Fusing messy, mismatched signals is harder and more valuable than any single model choice",
      "A live demo forces a level of reliability that a slide deck never will",
    ],
    futureImprovements: [
      "Add proactive alerting so operators get pinged before risk crosses a threshold",
      "Broaden the signal set beyond weather, sentiment, and delivery metrics",
      "Fine-tune a smaller model to bring inference cost down for continuous use",
    ],
  },
  {
    slug: "edge-native-security-surveillance",
    title: "On-Device Edge-Native Security Surveillance",
    tagline: "Real-time computer vision that runs where the camera is",
    description:
      "An edge-native surveillance system that detects incidents across 15+ video streams entirely on-device, built with YOLOv8, LSTM, and CNN models for the Google DeepMind & InstaLilly Hackathon.",
    image: "/projects/edge-surveillance.jpg",
    screenshots: [
      "/projects/edge-screenshot-1.jpg",
      "/projects/edge-screenshot-2.jpg",
    ],
    technologies: [
      "Python",
      "C++",
      "YOLOv8",
      "LSTM",
      "CNN",
      "TensorFlow",
      "FastAPI",
      "Docker",
    ],
    github: "https://github.com/darshan844",
    featured: true,
    problem:
      "Sending raw video to the cloud for analysis is expensive, slow, and a privacy headache—especially when you're watching a lot of streams at once. We wanted detection to happen right on the device, even when it's offline.",
    solution:
      "We built an edge-native computer vision system that runs YOLOv8 for detection alongside LSTM and CNN models for understanding activity over time, all optimized to run offline on resource-constrained hardware across 15+ concurrent streams.",
    challenges: [
      "Running detection across 15+ concurrent video streams on limited edge hardware",
      "Squeezing latency down without giving up accuracy",
      "Getting Python and C++ to work together cleanly in one inference pipeline",
    ],
    results: [
      "Detected real-time incidents across 15+ concurrent video streams with offline inference",
      "Cut per-frame inference latency by about 30% with cross-language Python and C++ pipelines",
      "Made deployment a single command across 3+ environments by containerizing everything with Docker",
    ],
    overview:
      "This was a hackathon build with the Google DeepMind & InstaLilly track, and the constraint made it fun: do real computer vision without leaning on the cloud. That meant caring a lot about performance and keeping the models lean enough to run at the edge while still catching what matters.",
    architecture:
      "Each stream runs through a YOLOv8 detector, with LSTM and CNN models adding temporal understanding on top of raw detections. Performance-critical work lives in C++ while orchestration and the API layer stay in Python behind FastAPI. TensorFlow backs the models, and Docker packages the whole thing for consistent deployment.",
    implementation:
      "I built cross-language Python and C++ pipelines so the heavy inference paths run fast while the higher-level logic stays easy to work with. Everything is tuned for resource-constrained edge devices, wrapped in Docker with monitoring hooks, so it deploys with one command and is observable enough to actually debug in production.",
    engineeringDecisions: [
      "Kept inference on-device to sidestep the bandwidth, latency, and privacy costs of cloud streaming",
      "Combined YOLOv8 with LSTM and CNN models to reason about activity over time, not just single frames",
      "Split hot paths into C++ while keeping Python for orchestration to balance speed and developer velocity",
    ],
    metrics: [
      { label: "Concurrent Streams", value: "15+" },
      { label: "Inference Latency", value: "-30%" },
      { label: "Deploy Environments", value: "3+" },
      { label: "Deployment", value: "One command" },
    ],
    lessonsLearned: [
      "Edge ML is as much a systems problem as a modeling one—hardware limits shape every decision",
      "Mixing Python and C++ pays off, but only if the boundary between them is clean",
      "Monitoring hooks you add during a hackathon are the ones you'll thank yourself for later",
    ],
    futureImprovements: [
      "Add on-device model updates so deployed units improve without a full redeploy",
      "Extend temporal models for cross-camera tracking of the same subject",
      "Support a wider range of edge hardware to bring the cost down",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
