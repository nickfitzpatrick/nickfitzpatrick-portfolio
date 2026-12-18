---
title: "Emergency Response Allocation: California"
summary: Combined severity-weighted p-median facility location with a LightGBM spatiotemporal risk ranker to optimize Emergency Response Center placement and hourly accident risk deployment across California, delivered as a live two-track decision-support dashboard.
tags: [Python, LightGBM, Operations Research, OSMnx, Geospatial, Optimization]
status: Complete
date: "2026-05"
category: "AI & Machine Learning"
demo: https://erc-dashboard.onrender.com/
featured: true
image: /images/ER-cover.png
---

## Overview

California's emergency planners face two questions: where to build response centers for the long run, and which areas to watch this hour. This project answers both from 1.67 million California accident records (2016–2022).

Most work tackles only one. Common clustering methods group places by distance rather than actual drive time, and risk models often stop at a prediction instead of a list a dispatcher can act on. The intended users are planners at agencies like CHP, Caltrans and EMS dispatch, who need clear decisions, not algorithms.

## Process

The state was split into roughly 11 km grid cells, with data before 2022 used for training and 2022 onward for testing.

Accidents peak at weekday rush hours and cluster along LA and Bay Area highways. The most severe crashes take the longest to clear, so demand was weighted by severity.

**Placing centers.** A p-median model picks center locations to minimize severity-weighted drive time over the real road network (OpenStreetMap via OSMnx), using a greedy start refined by swaps. K-Means clustering on the same data served as the baseline.

**Ranking hourly risk.** A LightGBM model scores every cell for each hour using its accident history, its neighbors' risk, very recent accidents, and time of day, week and year. It is judged by how many real accident cells land in its top-ranked list.

## Outcome

Optimizing for drive time beat clustering on average response time and coverage at every number of centers.

| With 10 centers | P-median | K-Means |
|---|---|---|
| Mean drive time | 26.1 min | 33.4 min |
| Reached within 10 min | 18.3% | 10.1% |

The risk model edged out the historical-rate baseline at every cutoff, catching 53.2% of accident cells in its top 100 (vs 51.4%), and nearly every test hour had at least one true accident cell in its top 100.

Both models live in a [two-track dashboard](https://erc-dashboard.onrender.com/): one track for comparing center placements, one giving dispatchers a ranked hourly deployment list. The natural next step is linking them, to show how much predicted risk falls within reach of an open center.
