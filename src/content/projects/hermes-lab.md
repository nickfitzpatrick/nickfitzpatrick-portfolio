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

A multi-agent AI environment running on a headless 64 GB Mac mini. A central coordinator built with Hermes Agent, an open-source agent framework, directs Claude, ChatGPT, Gemini and a locally hosted Qwen model, all through Slack.

You post a task in a Slack thread. Hermes assigns the work to the right agents and posts their results back in the same thread.

I wanted one entry point where different models could work together in a single workflow, instead of switching between AI tools one at a time. Hermes's built-in scheduling and skills handle the coordination.

## Process

Only approved users can reach the system through Slack. I do remote maintenance over Tailscale with SSH keys. The system runs under a non-admin account, and I added access and permissions in tested stages, starting from a locked-down baseline and moving toward more autonomy.

The system's first job is an ML research pipeline I built to support a friend's PhD machine learning research. Separate agents handle implementation and code review:

- **Implementation:** A coding agent builds each experiment on its own Git branch, with tests.
- **Independent review:** A separate model with no tool access, so it can only read and judge the code, checks it against a checklist. The checklist covers baseline fairness, numerical correctness, controlled randomness and data leakage.
- **Quality gates:** A change merges only if the reviewer approves that exact commit and it passes linting, type checks, automated tests and a dry run.
- **Adversarial testing:** I plant bugs on purpose to check whether the reviewer catches both implementation and methodology problems.

Built with Hermes Agent, Claude, ChatGPT, Gemini, Qwen, Slack, Tailscale, Python and Git.

## Outcome

The first human-monitored run, a small PCA experiment, went end to end. The coding agent built the experiment, every automated check passed, the reviewer approved the commit and the change merged. In adversarial testing, the reviewer caught the planted bugs.
