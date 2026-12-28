---
title: "MusiQ — Real-Time AI Guitar Tutor"
subtitle: "Proprietary audiovisual guitar perception pipeline running at 10ms inference latency"
domain: "CV"
role: "Co-Founder & ML Engineer"
org: "MusiQ × ACFA, IIT KGP"
timeframe: "Oct 2025 – Present"
sortOrder: 1
featured: true
bboxLabel: "obb: fret_board"
bboxScore: "0.99"
metricPrimary: "200×"
metricLabel: "latency cut (2s → 10ms)"
secondaryMetric: "0.99 mAP@0.5 · 0.914 mAP@0.5:0.95"
architecture: "YOLOv11 (OBB) + MediaPipe + FastAPI + MFCC/Chroma/Mel"
dataset: "Proprietary audiovisual dataset (ACFA, IIT KGP)"
stack: ["YOLOv11 OBB", "MediaPipe", "FastAPI", "MFCC/Chroma/Mel", "JavaScript", "PyTorch"]
summary: "Spearheaded a 5-person team building a real-time AI guitar tutor. Trained YOLOv11 on a custom oriented bounding-box dataset for fret detection and traded heavy audio embeddings for lean spectral features to cut end-to-end latency from 2s to 10ms."
figure: "musiq"
repoUrl: "https://github.com/SatyamS100/"
highlights:
  - "Reached 0.99 mAP@0.5 and 0.914 mAP@0.5:0.95 over 150 epochs with YOLOv11 on a custom OBB fret-number dataset."
  - "Deployed a FastAPI backend streaming target coordinates with client-side MediaPipe inference and JS validation."
  - "Benchmarked MERT vs. MFCC/Chroma/Mel features, slashing latency from 2s to 10ms (200×) via deliberate accuracy-latency trade-offs."
  - "Ranked 1st & 3rd in RMSOEE startup competitions and 3rd in the AI Department competition at IIT KGP."
---

## Problem

Learning guitar requires simultaneous feedback on **where fingers sit on a tilted fretboard** and **which chord or note is actually ringing**. Standard axis-aligned object detectors lose precision the moment a player tilts the neck, and heavy foundation audio models stall interactive feedback far past what feels real-time.

## Architecture & Engineering Decisions

1. **Oriented Bounding Boxes (YOLOv11 OBB):** Built a custom dataset in partnership with **ACFA, IIT Kharagpur** and trained YOLOv11 with rotated boxes for fret-number localization. Over 150 epochs, the detector reached **0.99 mAP@0.5** and **0.914 mAP@0.5:0.95**.
2. **Split-Compute Real-Time Loop:** Rather than pushing every video frame to a server GPU, the **FastAPI** backend streams target coordinate geometry while **MediaPipe** hand tracking and coordinate validation execute client-side in JavaScript.
3. **200× Latency Reduction:** Benchmarked large pretrained audio embeddings (**MERT**) against compact spectral representations (**MFCC, Chroma, Mel**). Switching to lean spectral features preserved playable accuracy while cutting system latency from **2s down to 10ms**.

## Recognition

- **Rank 1 & 3** — Startup competitions hosted by RMSOEE, IIT Kharagpur
- **Rank 3** — AI Department competition, IIT Kharagpur
- Leading a **5-person interdisciplinary team** across ML, data capture, and product engineering
