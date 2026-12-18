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

Hermes Multi-Agent Lab is an always-on agent server on a 64 GB Mac mini, built so a PhD friend can research and experiment with machine learning ideas, with AI agents writing the experiment code.

AI-written code can't be trusted unreviewed, so every change is checked by a second, different model before it merges. The setup was built in November 2026 and is now in its experimental phase.

## Process

One model writes the code and a different model reviews it; nothing merges without both the reviewer and the automated checks signing off.

A coder agent implements a written experiment protocol exactly as specified, on its own git branch, with its own tests. The reviewer, a separate model with every tool switched off, checks the work against a checklist (fair baselines, sound numbers, controlled randomness, no data leakage) and only reports what it finds. Code merges only if the reviewer approved that exact commit and it passes linting, type checks, tests and a dry run. Bugs are planted on purpose to test whether the reviewer catches them.

Security came first. Hermes Agent runs under a non-admin account on local Qwen models, adding cloud models only when a task needs them, and is reached through Slack by approved people only. It rolls out in four tested phases: secure foundation, prove the model, add integrations, then allow autonomy.

Built with Hermes Agent, local Qwen models, Slack, Tailscale, git, pytest and Python.

## Outcome

The first supervised run worked end to end: on a small PCA experiment, the coder wrote 186 lines, the checks passed, the reviewer approved, and the code merged.
