---
title: "Multi-Agent Sentiment Platform"
subtitle: "Real-time Reddit & StockTwits ingestion with sarcasm-aware NLP and 50% runtime reduction"
domain: "Agentic / NLP"
role: "Author"
org: "Self Project"
timeframe: "Jun 2026"
sortOrder: 6
featured: true
bboxLabel: "pipe: sentiment"
bboxScore: "0.68"
metricPrimary: "50%"
metricLabel: "runtime cut (66s → 33s)"
secondaryMetric: "~68% lower API volume"
architecture: "Multi-Agent NLP + Transformer Sentiment + ThreadPoolExecutor"
dataset: "Real-time Reddit & StockTwits streams + tabular equity data"
stack: ["Transformers", "Multi-Agent Systems", "ThreadPoolExecutor", "Python", "NLP"]
summary: "Real-time equity sentiment pipeline fusing transformer NLP with tabular market data. Cut API calls by ~68% and halved runtime (66s → 33s) while filtering retail irony with sarcasm-aware detection."
figure: "sentiment"
repoUrl: "https://github.com/SatyamS100/"
highlights:
  - "Fused real-time Reddit & StockTwits transformer sentiment with tabular market data inside a multi-agent NLP pipeline."
  - "Reduced API volume by ~68% and cut end-to-end runtime from 66s to 33s (50%) via ThreadPoolExecutor and strategic routing."
  - "Engineered sarcasm-aware NLP and velocity-spike detection to filter retail irony before feeding dynamic equity risk models."
---

## Problem

Retail finance chatter is fast, noisy, and drenched in irony—naive sentiment classifiers mistake sarcastic crashes for bullish hype, while polling every thread burns API budgets and latency.

## Engineering Highlights

- **Strategic Routing & Parallelism:** Replaced linear agent calls with **ThreadPoolExecutor** fan-out and routing rules that skip low-signal threads, cutting **API volume by ~68%** and halving runtime from **66s to 33s**.
- **Sarcasm-Aware Signals:** Built irony filtering and **velocity-spike detection** to separate genuine market momentum from joke threads before passing signals into dynamic equity risk models.
