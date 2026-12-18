---
title: "RAID: Retrieval-Augmented Inverse Dynamics"
summary: Proposed and implemented a retrieval-augmented inverse dynamics head for robotic manipulation that achieves 6.5x lower action prediction error than direct MLP baselines with only 25 demonstrations, by combining a frozen world-model encoder with cross-attention over a demonstration memory bank.
tags: [Python, PyTorch, Deep Learning, Robotics, Reinforcement Learning, Transformers]
status: Complete
date: "2026-05"
category: "AI & Machine Learning"
github: https://github.com/ConstantinVictorBeatErtel/RAID
featured: true
image: /images/raid-cover.png
---

## Overview

A world model can imagine where a robot arm should end up, but not which motor command gets it there. RAID fills that gap by looking up similar past demonstrations.

World models have done well in games and locomotion but struggle with manipulation. Inferring the 7-part action (position, rotation and grip) between two visual states is hard: many actions lead to the same place, small changes in grip lead to very different outcomes, and friction can't be seen in an image. As Prof. Ken Goldberg (UC Berkeley AUTOLab) put it: "it's very hard to infer the associated robot commands."

## Process

We built a small add-on to a pretrained, frozen world model (GR-1) that predicts the action from the current state and the model's imagined next state.

It combines two guesses. One is a direct neural-network estimate. The other retrieves the three most similar transitions from a memory bank of training demonstrations and averages their actions. A learned gate decides, for each part of the action, how much to trust each guess; the gripper leans heavily on retrieval. During training, the retrieved guess was randomly dropped or jittered so the model couldn't simply copy it.

We then tested fine-tuning with reinforcement learning, and ran 171 training runs across 53 conditions, comparing encoders (DINOv2, SigLIP, GR-1) and baseline heads on the RoboMimic and LIBERO-Spatial benchmarks with 25 to 200 demonstrations.

## Outcome

With only 25 demonstrations, RAID's action error (mean squared error, lower is better) was 6.5x lower than a direct model's, and it stayed ahead up to 200.

| Demonstrations | 25 | 50 | 100 | 200 |
|---|---|---|---|---|
| Direct model (error) | 0.852 | 0.637 | 0.570 | 0.552 |
| RAID (error) | **0.131** | **0.154** | **0.169** | **0.171** |

The encoder mattered as much as retrieval: with DINOv2 or SigLIP the gain disappeared, because GR-1 is trained to predict the future, which is exactly the signal action inference needs. A short reinforcement-learning probe reached a 25% success rate, showing the approach works with online fine-tuning but needs more compute to be reliable.

The bigger idea: if robots can adapt by adding to a memory bank instead of retraining, new tasks get much cheaper to teach.
