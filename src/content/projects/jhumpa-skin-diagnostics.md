---
title: "Real-Time Skin Disease & Pimple Diagnostics"
subtitle: "Dual EfficientNetV2 classifiers + YOLOv7 lesion localization served via Flask"
domain: "CV"
role: "Computer Vision Intern"
org: "Jhumpa Cosmetics (BeautyTech)"
timeframe: "Jul 2025 – Aug 2025"
sortOrder: 4
featured: true
bboxLabel: "cls: skin_type"
bboxScore: "0.92"
metricPrimary: "91.89%"
metricLabel: "skin-type test accuracy"
secondaryMetric: "85.0% (10 diseases) · 0.30 mAP@0.5"
architecture: "Dual EfficientNetV2 + YOLOv7 + Flask"
dataset: "10 skin diseases, 3 skin types, 416-image pimple dataset"
stack: ["EfficientNetV2", "YOLOv7", "OpenCV", "Flask", "PyTorch"]
summary: "Architected an end-to-end facial diagnostic web pipeline uniting dual EfficientNetV2 classifiers (85.0% on 10 diseases, 91.89% on 3 skin types) with YOLOv7 bounding-box pimple localization."
figure: "jhumpa"
highlights:
  - "Achieved 85.0% test accuracy across 10 skin disease classes and 91.89% across 3 skin types using dual EfficientNetV2 models."
  - "Trained YOLOv7 on a 416-image dataset for precision pimple localization (0.30 mAP@0.5) outputting bounding boxes for facial analysis."
  - "Built a Flask backend wired to a real-time frontend diagnostic UI serving both classification and detection simultaneously."
---

## Problem

Skin diagnostic apps have to answer two distinct questions from one selfie: **what condition/type** does the skin show globally, and **where specifically** are lesions located?

## System Design

- **Global Classification (Dual EfficientNetV2):** Split the task into two focused heads—one classifying **10 skin diseases (85.0% test accuracy)** and one classifying **3 skin types (91.89% test accuracy)**.
- **Lesion Localization (YOLOv7):** Trained YOLOv7 on a compact **416-image** dataset to generate bounding boxes around pimples (**0.30 mAP@0.5**) for targeted facial feedback.
- **Deployment:** Integrated both classification and detection models inside a **Flask** backend connected to a real-time frontend UI for interactive user diagnostics.

## What I Learned

Working with small, noisy cosmetic datasets (416 detection images) forces careful metric honesty, tight augmentation, and clean separation between global classification confidence and local bounding-box recall.
