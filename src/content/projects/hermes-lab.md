---
title: "Hermes Multi-Agent Lab"
summary: A central Hermes agent on a headless 64 GB Mac mini, run from Slack, that coordinates multiple Claude and ChatGPT subscriptions, Gemini and a local Qwen model, starting with an ML research pipeline where a separate model reviews all AI-written code.
tags: [Hermes Agent, Qwen, Multi-Agent, Slack, Tailscale, Python]
status: In Progress
date: "2026-11"
category: "AI & Machine Learning"
image: /images/hermes-lab-cover.png
---

## Overview

A multi-agent AI environment on a headless 64 GB Mac mini. A central Hermes agent coordinates multiple Claude and ChatGPT subscriptions, Gemini and a locally hosted Qwen model, all through Slack.

Submit a task in a Slack thread, and Hermes hands the work to the right agents and returns their results in the same thread. Instead of working across AI tools one at a time, I wanted a single entry point that could coordinate different models and connect their work into one workflow, using Hermes's built-in scheduling and skills.

## Process

Slack is the only way in, and the system's first job is an ML research pipeline with built-in code review.

Slack access is limited to approved users, and remote maintenance runs through Tailscale and SSH keys. The system runs under a non-admin account, with access and permissions introduced in four tested stages, from a secure baseline toward greater autonomy.

I built the research pipeline to support a friend's PhD machine learning research, with separate agents for implementation and independent code review:

- **Implementation:** a coding agent develops each experiment on its own Git branch, with accompanying tests.
- **Independent review:** a separate model, with no tool access, checks the code against a checklist covering baseline fairness, numerical correctness, controlled randomness and data leakage.
- **Quality gates:** a change merges only if the reviewer approves that specific commit and it passes linting, type checks, automated tests and a dry run.
- **Adversarial testing:** bugs are introduced on purpose to test whether the reviewer catches implementation and methodology problems.

Built with Hermes Agent, Claude, ChatGPT, Gemini, Qwen, Slack, Tailscale, Python and Git.

## Outcome

The first supervised run, a small PCA experiment, completed end to end: the coding agent produced 186 lines, all automated checks passed, the reviewer approved the commit, and the changes merged.

Started November 2026; experimental and actively developing.
