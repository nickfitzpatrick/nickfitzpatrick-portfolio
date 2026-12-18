---
title: "Predicting Water Quality Violations in California"
summary: Built a Random Forest classifier on five years of California drinking water test data to predict which water systems will violate Maximum Contaminant Level standards, achieving 85% recall and 0.94 ROC-AUC on held-out 2025 data — enabling proactive intervention before contamination events occur.
tags: [Python, Machine Learning, Random Forest, Public Health, Data Analysis]
status: Complete
date: "2025-12"
category: "AI & Machine Learning"
featured: false
image: /images/water-cover.png
---

## Overview

About 700,000 Californians lack safe, affordable drinking water, and violations are usually caught only after people have been drinking contaminated water. This model predicts which water systems will break contamination limits next year, so they can be fixed first.

The stakes are real: nitrate at just half the legal limit is linked to a 47% higher risk of preterm birth, and around 220 cancer cases a year in California are attributed to drinking water.

## Process

The model learns from five years (2020–2024) of California water test results and was tested on 2025.

Contaminant levels turned out to be strongly consistent year to year, so a system's history is a real signal. Violations also peak in March and December and concentrate in Los Angeles, Riverside, San Bernardino and Kern counties.

For each system, features summarize its past tests (average and peak levels, variation, number of samples, past violations) alongside its size, county and water source. A tuned Random Forest makes the prediction, adjusted for how rare violations are.

A companion tool lets a user enter a system's numbers and get a 0–100 risk score, a risk level, and recommended next steps, such as more frequent monitoring.

## Outcome

On 2025 data the model caught 85% of violations (2,793 of 3,286), with a 0.94 ROC-AUC.

Recall was the measure that mattered: a missed violation means a community keeps drinking unsafe water, while a false alarm costs an inspection. At 80% precision, four of every five flagged systems really were failing, which keeps inspectors focused.

It could direct state aid and SAFER program grants to high-risk systems before violations happen, and give water districts early warning to test or adjust treatment.
