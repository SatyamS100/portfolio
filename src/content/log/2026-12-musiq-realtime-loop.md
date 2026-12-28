---
title: "Shipping MusiQ's 10ms fret & audio loop"
date: 2026-12-20
status: "building"
tag: "MusiQ"
summary: "Refining client-side MediaPipe coordinate checks and keeping spectral audio features tight enough to feel instant on everyday laptops."
---

Focusing on making MusiQ feel effortless in the browser without needing a beefy GPU:

- Validating how well our **YOLOv11 OBB** fret coordinates hold up under uneven room lighting and tilted camera angles.
- Stress-testing the **10ms MFCC/Chroma/Mel** inference path against messy acoustic guitar recordings.
- Documenting the trade-offs we hit dropping **MERT** so the latency story is crystal clear for future demos.

> *Note: Edit or add Markdown files in `src/content/log/` anytime to post a new Lab Log entry.*
