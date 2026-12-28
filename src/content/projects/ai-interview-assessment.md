---
title: "AI Interview Assessment System"
subtitle: "5-stage multimodal CV-to-verdict pipeline using WhisperX, DeepFace & Docker"
domain: "DL / Multimodal"
role: "Course Project Lead"
org: "IIT Kharagpur"
timeframe: "Nov 2025"
sortOrder: 7
featured: true
bboxLabel: "eval: multimodal"
bboxScore: "0.94"
metricPrimary: "5-stage"
metricLabel: "Dockerized eval pipeline"
secondaryMetric: "10 role-specific Qs per CV"
architecture: "CV Parser + WhisperX + DeepFace + Multimodal LLM Agents + Docker"
dataset: "Candidate CVs & recorded video responses"
stack: ["WhisperX", "DeepFace", "Docker", "LLM Agents", "JSON", "Python"]
summary: "5-stage pipeline parsing candidate CVs to generate 10 role-specific questions, transcribing speech with WhisperX, extracting facial emotions with DeepFace, and serving structured verdicts in a Dockerized dashboard."
figure: "interview"
repoUrl: "https://github.com/SatyamS100/"
highlights:
  - "Parsed CVs to generate 10 tailored role-specific questions and evaluated recorded video responses with multimodal LLM agents."
  - "Paired WhisperX transcripts with DeepFace emotion signals into structured question-answer-emotion JSON tuples."
  - "Containerized the full pipeline in Docker with a manager dashboard supporting per-candidate playback and hire verdicts."
---

## Problem

Reviewing early-round screening videos manually is slow and inconsistent. We designed a structured, reproducible evaluation pipeline that keeps **speech content and non-verbal emotion signals** attached to the exact question asked.

## Pipeline Stages

1. **CV Parsing & Question Generation:** Extracts candidate skills and projects to generate **10 role-specific questions**.
2. **Audio Transcription (WhisperX):** Time-aligned transcripts for each response segment.
3. **Emotion Extraction (DeepFace):** Per-segment emotional distribution synchronized with the transcript.
4. **Structured Serialization:** Saves `(question, answer, emotion)` tuples as clean JSON for deterministic downstream review.
5. **Dockerized Manager Dashboard:** Packages the entire stack in **Docker** with per-candidate video playback and structured multimodal verdicts.
