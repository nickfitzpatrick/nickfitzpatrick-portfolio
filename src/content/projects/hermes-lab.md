---
title: "Hermes Multi-Agent Lab"
summary: A cheap, secure, always-on agent server on a 64 GB Mac mini, reached through Slack, where AI-written code only merges after an independent reviewer model approves it and automated checks pass.
tags: [Hermes Agent, Qwen, Multi-Agent, Slack, Tailscale, Python]
status: In Progress
date: "2026-11"
category: "AI & Machine Learning"
image: /images/hermes-lab-cover.png
---

## Overview

AI agents can write code fast, but you can't trust it unreviewed, and running them on cloud services gets expensive. With a group of friends, I set up an always-on agent server on a 64 GB Mac mini that we use through Slack to test business ideas cheaply and safely.

Built in November 2026; now in its experimental phase.

## Process

Security came first. The agent runs on a locked-down account using local models, and only calls cloud models when a task needs more power. Only approved people can reach it, through Slack. We roll it out in four tested phases: secure foundation, prove the model works, add integrations, then allow more autonomy.

The core idea is that one AI checks another. A coder agent writes each experiment on its own branch, with its own tests. A separate reviewer model, with no ability to change anything, checks the work against a checklist (fair comparisons, sound numbers, no data leakage) and reports what it finds. Code merges only if the reviewer approves that exact version and every automated check passes. To test the reviewer, we plant bugs on purpose and see if it catches them.

Built with Hermes Agent, local Qwen models, Slack, Tailscale and Python.

## Outcome

The first supervised run worked end to end: on a small data-analysis experiment, the coder wrote 186 lines, the reviewer approved, all checks passed, and the code merged.
