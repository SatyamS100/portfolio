---
title: "AI Venture Studio — 8-Agent RAG Pipeline"
subtitle: "Concurrent multi-agent orchestration with semantic caching, token-bucket limits & strict JSON schemas"
domain: "Agentic / NLP"
role: "Author"
org: "Self Project"
timeframe: "Dec 2025"
sortOrder: 5
featured: true
bboxLabel: "dag: 8_agents"
bboxScore: "1.1x"
metricPrimary: "51-field"
metricLabel: "enforced JSON schema"
secondaryMetric: "128-doc ChromaDB RAG · 0.25 RPS limiter"
architecture: "8-Agent Fan-Out DAG + Semantic Cache + ChromaDB RAG"
dataset: "128-doc ChromaDB knowledge cache"
stack: ["LangGraph", "ChromaDB", "Python", "Threading", "RAG", "JSON Schema"]
summary: "Engineered an 8-agent research pipeline with fan-out barriers, semantic caching (0.25 threshold / 7-day TTL), token-bucket rate limiting, HTTP 429 retry-then-degrade logic, and 51-field schema enforcement."
figure: "venture"
repoUrl: "https://github.com/SatyamS100/"
highlights:
  - "Orchestrated an 8-agent DAG with fan-out synchronization barriers and semantic caching (0.25 threshold / 7-day TTL) for 1.1× throughput."
  - "Built concurrency control using threading, semaphores, and token-bucket rate limiters (0.25 RPS) with HTTP 429 retry-then-degrade fallbacks."
  - "Enforced 51-field JSON output schemas via regex fallbacks, grounding core outputs in a 128-document ChromaDB RAG cache."
---

## Problem

Most multi-agent demos work once on a clean prompt and collapse under rate limits, flaky formatting, or repeated redundant calls. I built **AI Venture Studio** to treat LLM agents like **reliable distributed backend services**.

## Reliability Engineering

- **Fan-Out Concurrency & Caching:** Coordinated **8 specialized agents** behind synchronization barriers paired with a **semantic cache** (0.25 distance threshold, 7-day TTL), lifting throughput to **1.1×** while skipping redundant synthesis.
- **Rate-Limit Survival:** Managed concurrency with **threading, semaphores, and token-bucket limiters (0.25 RPS)**. Added explicit **HTTP 429 retry-then-degrade** paths so a single throttled provider never kills the run.
- **Deterministic Outputs:** Enforced strict **51-field JSON schemas** across every LLM step with regex fallbacks, grounding generated venture evaluations against a **128-doc ChromaDB RAG cache**.
