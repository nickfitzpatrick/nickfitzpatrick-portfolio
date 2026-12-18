---
title: "Project Argus: LEO Ground-Station Network Design"
summary: Modeled Starlink ground-station placement as a fixed-charge facility-location MILP, generating cost-coverage Pareto frontiers across demand models and elevation thresholds.
tags: [Python, MILP, Operations Research, PuLP, Skyfield, Optimization]
status: Complete
date: "2026-05"
category: "Optimization, Analysis & Data Engineering"
featured: true
image: /images/argus-cover.png
---

## Overview

Satellite internet needs ground stations, and each one is expensive. Project Argus finds which sites to open so a Starlink-style network covers the most satellite time for the least cost.

Each station has fixed build and running costs, can only reach satellites in its line of sight, and needs a fiber or internet-exchange connection nearby. Because satellites move every few minutes, which station can see which satellite keeps changing.

## Process

We treated it like a supply-chain design problem: candidate sites are the facilities, and each satellite at each moment is a customer to serve.

The pipeline pulled live Starlink orbit data from CelesTrak and tracked 20 satellites over four hours (48 time steps) with Skyfield. It generated 50 and 200 candidate sites, worked out which sites could see which satellites at different minimum elevation angles, and kept only sites near an internet exchange.

A mixed-integer program (PuLP/CBC) then chose which sites to open, minimizing opening costs plus latency under a station budget. We swept the required coverage level to trace the full cost-versus-coverage trade-off, and compared three ways of modeling where demand is: uniform, weighted by 4,215 cities, and weighted by WorldPop population data.

## Outcome

The trade-off curve, not a single answer, turned out to be the useful thing to hand a decision-maker: it shows what each extra point of coverage costs and whether budget or geometry is the limit.

With 20 stations at a 25° elevation angle, coverage ranged from 20.9% (uniform demand) to 51.7% (cities) and 61.4% (population). Across budgets and angles it ran from 7.4% (5 stations, 25°) to 90.9% (30 stations, 0°).

The demand-weighted solutions shared no sites at all with the uniform one. How you model demand isn't a reporting detail; it decides which stations get built.
