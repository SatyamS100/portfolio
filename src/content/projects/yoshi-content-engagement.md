---
title: "Multimodal Content Engagement Scorer"
subtitle: "Bias-free post and Reels ROI modeling with EfficientNetV2, YOLO, WhisperX & Grad-CAM"
domain: "DL / Multimodal"
role: "Machine Learning Intern"
org: "Yoshi Studio (Digital Media)"
timeframe: "Jul 2025 – Nov 2025"
sortOrder: 3
featured: true
bboxLabel: "r2: reel_roi"
bboxScore: "0.89"
metricPrimary: "0.89"
metricLabel: "R² image engagement score"
secondaryMetric: "mean motion = top ROI driver"
architecture: "EfficientNetV2 + Grad-CAM + YOLO + WhisperX + RF Regressor"
dataset: "Social media posts & short-form video reels"
stack: ["EfficientNetV2", "YOLO", "WhisperX", "Grad-CAM", "Scikit-learn", "PyTorch"]
summary: "Built a multimodal pipeline scoring static posts and short-form video reels. Removed follower-count bias via owner-scaled log normalization, hitting 0.89 R², and surfaced mean motion pace as the top Reels ROI driver."
figure: "yoshi"
highlights:
  - "Engineered multimodal scoring combining EfficientNetV2 (images) with YOLO and WhisperX (video reels & speech)."
  - "Reached 0.89 R² using a log-normalized engagement metric scaled by owner ID to eliminate follower-count bias."
  - "Visualized attention via Grad-CAM so editors could see which regions drove predicted engagement."
  - "Extracted motion pace and cut-rate features, training a Random Forest regressor that pinpointed mean motion as the #1 ROI driver."
---

## Problem

Raw engagement counts mislead creative teams because a large creator's weakest post still beats a smaller creator's breakout hit. Yoshi Studio needed a model that scored **creative quality itself** across both images and short-form video reels.

## Pipeline

1. **Bias-Free Target Metric:** Formulated a log-normalized engagement metric scaled by **owner ID**, isolating content quality from follower-count bias.
2. **Static Image Scorer:** Trained **EfficientNetV2** to reach **0.89 R²**, pairing predictions with **Grad-CAM** overlays so designers could inspect which visual regions actually moved the score.
3. **Video Reels Analysis:** Used **YOLO** for visual event signals and **WhisperX** for speech alignment, extracting pacing features such as **mean motion pace** and **cut rate**.
4. **Actionable ROI Attribution:** Trained a **Random Forest regressor** on the extracted multimodal features, discovering that **mean motion** was the strongest driver of Reels ROI.
