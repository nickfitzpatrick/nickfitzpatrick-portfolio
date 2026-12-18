---
title: "Hermes Multi-Agent Lab"
summary: A Hermes agent on a headless 64 GB Mac mini, run from Slack, that coordinates Claude, ChatGPT, Gemini and a local Qwen model, starting with an ML research pipeline where a second model reviews all AI-written code.
tags: [Hermes Agent, Qwen, Multi-Agent, Slack, Tailscale, Python]
status: In Progress
date: "2026-11"
category: "AI & Machine Learning"
image: /images/hermes-lab-cover.png
---

## Overview

Hermes Multi-Agent Lab is one place to direct a whole team of AI agents. A Hermes agent on a headless 64 GB Mac mini coordinates several Claude subscriptions, ChatGPT, Gemini and a local Qwen model, and we run all of it from Slack.

Instead of working in each tool separately, we hand Hermes the task and it brings in the right agents, with Hermes's own features tying the workflow together. Built in November 2026; now in its experimental phase.

## Process

Hermes sits in the middle, Slack is the front door, and every agent behind it is one message away.

The Mac mini runs headless, so Slack is the whole interface: ask in a thread, and Hermes calls on the cloud models or the local Qwen model and reports back there. Tailscale and SSH keys cover maintenance from anywhere.

The first real use is a research pipeline for a PhD friend to explore machine learning ideas. A coder agent implements each written experiment on its own git branch, with its own tests, and a reviewer on a different model, with every tool switched off, checks the work against a checklist: fair baselines, sound numbers, controlled randomness, no data leakage. Code merges only if the reviewer approved that exact commit and it passes linting, type checks, tests and a dry run. Bugs are planted on purpose to make sure the reviewer catches them.

Security came first: Hermes runs under a non-admin account, only approved people can reach it, and access widens in four tested phases, from a secure foundation to full autonomy.

Built with Hermes Agent, Claude, ChatGPT, Gemini, Qwen (local), Slack, Tailscale and Python.

## Outcome

The research pipeline's first supervised run worked end to end: on a small PCA experiment, the coder wrote 186 lines, the checks passed, the reviewer approved, and the code merged.
