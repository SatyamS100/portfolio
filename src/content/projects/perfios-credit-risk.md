---
title: "IFRS-9 Loan Default & Synthetic Risk Pipeline"
subtitle: "Calibrated gradient boosting with behavioral NLP features over 5,000+ synthetic borrowers"
domain: "ML"
role: "Data Science Intern"
org: "Perfios (Fintech)"
timeframe: "Jan 2026 – Apr 2026"
sortOrder: 2
featured: true
bboxLabel: "roc_auc: default_risk"
bboxScore: "0.997"
metricPrimary: "0.997"
metricLabel: "ROC-AUC (KS-Stat 0.955)"
secondaryMetric: "2.5% baseline FNR"
architecture: "Synthetic Statement Gen + NLP Features + Calibrated LightGBM + SHAP"
dataset: "12-month synthetic bank statements (5k+ borrowers)"
stack: ["LightGBM", "SMOTE-ENN", "SHAP", "NLP", "Scikit-learn", "Python"]
summary: "Simulated a 12-month IFRS-9 aligned loan default pipeline across 5,000+ borrowers, engineered 60+ behavioral NLP features flagging NACH bounces and payday loans, and cut baseline false negative rate to 2.5%."
figure: "perfios"
highlights:
  - "Generated 12-month synthetic bank statements for 5k+ borrowers to model IFRS-9 aligned Expected Credit Loss (ECL) outputs."
  - "Engineered 60+ behavioral NLP features capturing NACH bounces, payday loan activity, and cash-flow distress signals."
  - "Trained a calibrated LightGBM classifier using SMOTE-ENN (ROC-AUC 0.997, KS-Stat 0.955), cutting baseline FNR to 2.5%."
  - "Applied TreeExplainer SHAP to surface interpretable core default risk drivers for auditability."
---

## Problem

Credit risk models cannot be deployed as opaque black boxes—and real delinquent histories are both scarce and heavily imbalanced. During my internship at **Perfios**, the goal was to build a realistic, explainable default-prediction pipeline aligned with **IFRS-9 Expected Credit Loss (ECL)** modeling.

## Approach

- **Synthetic Borrower Simulation:** Built a 12-month synthetic bank statement generator covering **5,000+ borrowers**, producing realistic transaction patterns and repayment stress paths.
- **Behavioral NLP Feature Engineering:** Extracted **60+ domain features** directly from transaction narratives—flagging recurring **NACH bounces**, payday loan sequences, and liquidity compression.
- **Imbalance Handling & Calibration:** Combined **SMOTE-ENN** resampling with calibrated **LightGBM**, prioritizing recall on risky borrowers to drive the baseline false negative rate down to **2.5%**.
- **Explainability:** Used **TreeExplainer SHAP** to translate model predictions into clear, auditable borrower-level risk drivers.

## Key Metrics

| Metric | Result |
| --- | --- |
| ROC-AUC | **0.997** |
| KS-Statistic | **0.955** |
| Baseline False Negative Rate | **2.5%** |
| Behavioral NLP Features | **60+** |
