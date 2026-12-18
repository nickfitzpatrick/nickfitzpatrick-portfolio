---
title: "Powering Mars Colonies: Solar, Fission, and Fusion"
summary: Compared five power architectures across colony scales from 6 to 2,000 people using McKelvey feasibility classification, LCOE modeling, and 1,000-run Monte Carlo reliability simulation under real Mars dust storm data.
tags: [Python, Monte Carlo, Energy Systems, Data Analysis, Policy]
status: Complete
date: "2026-05"
category: "Optimization, Analysis & Data Engineering"
github: https://github.com/vineet-reddy/MarsColonyNuclearFusion
featured: false
image: /images/mars.png
---

## Overview

A Mars colony can't survive a power gap: life support, heat, oxygen and water all depend on it. This study compares five power options as a colony grows from 6 people to 2,000.

Mars makes power hard. Sunlight is 43% of Earth's, dust storms can cut solar output to 4.8% for weeks, and there is no oil, running water or reliable geothermal. We compared solar panels, Kilopower-class fission reactors, and three fusion concepts: CFS SPARC, Princeton FRC and Avalanche Orbitron.

## Process

We looked at each option three ways: how ready it is, what its power costs, and whether it keeps the lights on.

**Readiness.** We adapted the McKelvey chart, used in oil and gas to classify reserves, to rate each technology as proved, prospective or contingent based on technology readiness and Mars operating penalties.

**Cost.** We calculated the lifetime cost per kWh from build cost, launch cost (tested at $1,000–$2,000/kg), operating cost, lifespan and capacity factor.

**Reliability.** We simulated 1,000 Mars years per scenario, sol by sol, using real dust-storm records from the Mars Dust Activity Database. Colony demand was built up from habitat needs, from 13.6 kW for 6 people to 3,701.9 kW for 2,000, with battery charge tracked throughout.

## Outcome

Solar alone never works, and fission alone stops scaling, which points to a staged plan.

| Colony | Solar only | Solar + fission |
|---|---|---|
| 6 people | 13.8% | 100.0% |
| 100 people | 21.2% | 99.6% |
| 2,000 people | 20.7% | 99.6% |

<p class="muted">Mean reliability over 1,000 simulated years.</p>

Solar-only systems never passed 29% reliability, however many panels were added; dust and night set the ceiling. Adding fission kept reliability above 99.5% across every storm level and battery size tested. But fission gets heavy fast: 8 reactors ($258M) cover 100 people, while 2,000 people need 160 ($5.16B).

Fission is the only option that is both proven and commercially viable today. SPARC fusion projects the lowest cost, at $0.64/kWh, and barely changes with launch cost. The roadmap: fission plus solar for early outposts, more of both as the settlement grows, and fusion as baseload once the reactor count becomes unmanageable, somewhere between 100 and 2,000 people.
