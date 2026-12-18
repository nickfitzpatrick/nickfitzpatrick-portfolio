---
title: "Sketchboard: Sketch-to-Mockup iPad App"
summary: A SwiftUI/PencilKit iPad app, co-built in six hours, that turns hand-drawn sketches plus voice dictation into rendered HTML mockups using a multi-step Gemma 4 generation loop.
tags: [Gemma 4, SwiftUI, PencilKit, Multimodal, Hackathon]
status: Complete
date: "2026-09"
category: "AI & Machine Learning"
featured: true
image: /images/sketchboard-cover.svg
award: "3rd Place of 20+ teams | Google DeepMind x Gradient x tokens& Open Models Hackathon"
---

## Overview

Five of us built Sketchboard in six hours at the Google DeepMind x Gradient x tokens& Open Models Hackathon, where it placed 3rd of 20+ teams.

<video controls muted playsinline preload="metadata" poster="/images/sketchboard-demo-poster.jpg">
  <source src="/videos/sketchboard-demo.mp4" type="video/mp4" />
</video>
<p class="muted">Demo: sketching screens on the iPad and generating mockups.</p>

You sketch a screen with the Pencil, describe what you want out loud, and get back a rendered HTML mockup that you can keep refining in conversation.

## Process

I built the generation loop and designed the app.

The loop runs on Gemma 4 26B, chosen for near-flagship quality at small-model speed, with built-in vision. It streams a draft, runs automated checks, critiques and revises it, and returns the approved version or the best of several.

I also designed the interface and its design system, and connected the Lambda GPU inference backend and GitHub sign-in through Nango. It's built with SwiftUI, PencilKit, Gemma 4 26B, Lambda and Nango.

## Team

Ari'El Encarnacion, Sean Hall, Justin Milner, Helen Zeng and Nick Fitzpatrick.
