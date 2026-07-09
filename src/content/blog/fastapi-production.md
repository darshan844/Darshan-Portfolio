---
title: "FastAPI in Production"
description: "Patterns and practices for building production-grade FastAPI services that scale."
date: "2025-10-20"
tags: ["FastAPI", "Python", "Backend"]
---

FastAPI has become my go-to framework for building ML-serving APIs. Its async support, automatic OpenAPI docs, and Pydantic validation make it ideal for AI engineering workloads. Here's what I've learned deploying FastAPI services handling 10K+ requests per day.

## Project Structure That Scales

```
app/
├── api/
│   ├── routes/
│   └── dependencies.py
├── core/
│   ├── config.py
│   └── security.py
├── models/
├── services/
├── schemas/
└── main.py
```

Separating routes from business logic in services keeps your codebase maintainable as complexity grows.

## Async All the Way

When your API calls external services (LLM APIs, vector databases, cloud storage), use async throughout:

```python
@router.post("/query")
async def query_rag(
    request: QueryRequest,
    retriever: Retriever = Depends(get_retriever),
    llm: LLMService = Depends(get_llm),
):
    chunks = await retriever.search(request.query, top_k=5)
    response = await llm.generate(request.query, chunks)
    return QueryResponse(answer=response.text, sources=chunks)
```

Mixing sync and async endpoints in the same app creates thread pool contention under load.

## Dependency Injection for Testability

FastAPI's dependency injection system is underused. Use it for database connections, ML model loading, and authentication:

```python
async def get_model() -> SentenceTransformer:
    return app.state.embedding_model

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.embedding_model = SentenceTransformer("all-MiniLM-L6-v2")
    yield
    del app.state.embedding_model
```

## Health Checks and Graceful Shutdown

Production services need proper health endpoints:

```python
@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "model_loaded": hasattr(app.state, "embedding_model"),
        "uptime": time.time() - app.state.start_time,
    }
```

Configure Cloud Run with startup probes pointing to `/health` and set graceful shutdown timeout to allow in-flight requests to complete.

## Rate Limiting and Request Validation

Use middleware for rate limiting and Pydantic models with field validators for strict input validation. Never trust client input — especially when it becomes LLM prompts susceptible to injection attacks.
