---
title: "Google Hackathon: Understanding Customer Churn for 'BizGrow'"
summary: Identified the root cause of a Q3 churn spike for a SaaS client by isolating a high-value customer cohort, tracing their support ticket language to a specific oversold feature, and quantifying $29M in at-risk contract value — delivered as an analytical consulting case in UC Berkeley's Google Hackathon.
tags: [Python, Data Analysis, Product Analytics, Customer Analytics, SQL]
status: Complete
date: "2025-12"
category: "Optimization, Analysis & Data Engineering"
featured: true
image: /images/Google-cover.png
---

## Overview

BizGrow, a B2B software company, saw customers stop renewing in a sharp spike in Q3 2023. As an analytics case in UC Berkeley's Google Hackathon, we found the main cause and what to do about it.

BizGrow sells to companies from 1–10 employees up to 1,000+, and revenue per customer varies enormously by size, so treating every lost customer the same would have hidden the real signal.

## Process

We followed the money first, then the support tickets, then usage.

**Who mattered.** Mid-size and enterprise customers held most of the contract value, and about 80% of the revenue lost traced to customers who signed from July 2023 on. We focused on that group: companies over 50 employees that joined from July 2023.

**What they complained about.** Compared with similar customers who stayed, their tickets mentioned "multi-warehouse" and "bulk upload" far more often. Sales had been pitching multi-warehousing as ready to use when it wasn't yet stable.

**What it did to them.** Their productivity (feature events per minute) started higher, then fell 27% in month four, exactly when bulk-upload complaints peaked, and never recovered before they left.

## Outcome

The churn came from sales promising a feature that didn't work for these customers, not from price or competitors. About $29M in current contracts is at risk.

We recommended two fixes. In the short term, sales should stop leading with multi-warehousing and pitch what the product does today. In the long term, product should make fixing warehouse and bulk-upload reliability a priority, which would stop the drop in productivity behind most of the churn and open the door to larger enterprise customers.
