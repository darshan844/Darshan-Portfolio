---
title: "Distributed Systems for ML Engineers"
description: "Essential distributed systems concepts every ML engineer should understand when building production AI."
date: "2025-07-22"
tags: ["Distributed Systems", "Machine Learning", "Cloud"]
---

Machine learning engineers who understand distributed systems build better production AI. Here are the concepts that matter most when your ML pipeline needs to handle real traffic.

## CAP Theorem in Practice

When choosing infrastructure for ML workloads, understand the tradeoffs:

- **Vector databases** (Pinecone, Weaviate): Optimize for availability and partition tolerance — eventual consistency is acceptable for search
- **Feature stores** (Redis, DynamoDB): Need consistency for training/serving parity
- **Model registries** (MLflow, W&B): Strong consistency for version control

Your RAG system's vector store can tolerate stale reads. Your model serving layer cannot.

## Horizontal Scaling for ML Services

ML inference is embarrassingly parallel — each request is independent. Design for horizontal scaling from day one:

```yaml
# Cloud Run autoscaling config
scaling:
  minInstances: 1
  maxInstances: 20
  targetConcurrency: 80
```

Key considerations:
- **Cold starts**: Pre-warm models in memory during container startup
- **GPU sharing**: Use model servers (Triton, TorchServe) for GPU multiplexing
- **Stateless design**: Store session state in Redis, not in memory

## Message Queues for ML Pipelines

Decouple pipeline stages with message queues:

```
Ingestion → [Kafka] → Processing → [Kafka] → Embedding → [Kafka] → Indexing
```

This enables:
- Independent scaling of each stage
- Replay capability for reprocessing
- Backpressure handling during traffic spikes
- Dead letter queues for failed processing

## Consistency in Feature Pipelines

Training-serving skew is a silent killer. Ensure the same transformations run in both paths:

```python
@feature_transform
def normalize_text(text: str) -> str:
    return text.lower().strip()

# Used in both training pipeline and serving API
```

Use feature stores (Feast, Tecton) or shared transformation libraries to guarantee consistency.

## Monitoring Distributed ML Systems

Beyond standard metrics, monitor:

- **Pipeline lag**: Time between data ingestion and index update
- **Model staleness**: Age of the model serving production traffic
- **Data drift**: Distribution shift between training and production data
- **Queue depth**: Backlog in processing pipelines

Set alerts on these metrics before they impact user experience. The best distributed ML systems are boring — they handle failures gracefully and recover automatically.
