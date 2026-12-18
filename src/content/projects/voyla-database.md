---
title: "Voyla! Database Design: OLTP, OLAP, and Analytics Pipeline"
summary: Designed and implemented a full database stack for an AI travel recommendation startup — PostgreSQL OLTP (3NF), Python ETL pipeline, star-schema OLAP warehouse on Azure, Databricks/Spark analytics, and a Streamlit dashboard — processing 172,644 real user interactions across 53,520 locations.
tags: [Python, PostgreSQL, SQL, ETL, Data Engineering, Streamlit, Databricks, Spark]
status: Complete
date: "2025-12"
category: "Optimization, Analysis & Data Engineering"
github: https://github.com/sanchitram1/215-project-part-2
featured: false
image: /images/data-cover.png
---

## Overview

Voyla is an AI travel app that turns a user's saved Instagram posts, Threads and Google Maps pins into personalized recommendations. For UC Berkeley's INDENG 215, we built its full data stack, from the app database to the analytics.

At the time, the data held 4,322 users, 53,520 locations and 172,644 interactions, concentrated in Taiwan (41%), Japan (24%) and Hong Kong (8%).

## Process

The data moves through four layers: the app database, a pipeline, a warehouse, and the tools that analyze it.

**App database.** A PostgreSQL design with 10 tables: five for things like users, places and tags, and five linking them. It's fully normalized so updates stay consistent, and new place attributes such as cuisine or price can be added without changing the schema.

**Pipeline.** A Python job reloads the warehouse in parallel, driven by a config file, so adding a table is a config change rather than new code.

**Warehouse.** A star schema on Azure PostgreSQL condenses the 10 tables into four dimensions around one interactions table, fast enough for the dashboard to query directly.

**Analytics.** A five-tab Streamlit dashboard covers growth, user segments, geography and retention. In Databricks, Spark analyses predicted which users were losing engagement, found users with similar tastes, and grouped places that tend to be saved together.

## Outcome

The stack surfaced what was happening in the product and where it could go next.

November 2025 brought an 11x jump in activity, confirmed as real growth driven by people saving places. About 41.3% of users came back in their second month, settling at 25–27% by month three. The analysis found 342 pairs of users with closely matching tastes and 127 tight clusters of places, groundwork for recommendations.

It also surfaced a product gap: 73% of locations are in Taiwan, Japan and Hong Kong, so expanding to Southeast Asia or Europe starts almost from zero, a cold-start problem the similarity models could help with as new saves come in.
