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

Hermes Multi-Agent Lab is a cheap, secure agent server that runs all the time on a 64 GB Mac mini. A group of us reach it through Slack and use it to test business ideas.

Each experiment tracks what it costs, how long it takes to review, and what actually came of it. The setup was built in November 2026 and is now in its experimental phase.

## Process

Security came first, and AI-written code only gets merged after a second model and automated checks sign off.

**Setup.** Hermes Agent runs under a non-admin account on local Qwen models, with cloud models (DeepSeek, Kimi, Fable) added only when a task needs them. Access is through Tailscale, SSH keys and Screen Sharing, with Slack as the chat channel behind an allowlist. It rolls out in four tested phases: secure foundation, prove the model, add integrations, then allow autonomy.

**Research pipeline.** A coder agent implements a written experiment exactly as specified, on its own git branch, with its own tests. A separate reviewer model, with every tool switched off, checks the work against a checklist (fair baselines, sound numbers, controlled randomness, no data leakage) and returns findings only. Code merges only if the reviewer approved that exact commit and it passes linting, type checks, tests and a dry run. The merge script refuses any change to the scripts, protocols or checks. Bugs are planted on purpose to test whether the reviewer catches them.

It's built with Hermes Agent, local Qwen models, Slack, Tailscale, git, uv, ruff, pyright, pytest, Python and Bash.

## Outcome

The first supervised run worked end to end: on a small PCA experiment, the coder wrote 186 lines, the checks passed, the reviewer approved, and the code merged.

The result is a multi-agent system where AI-written code reaches the main branch only after an independent model and automated checks agree, with security built in from the start.
