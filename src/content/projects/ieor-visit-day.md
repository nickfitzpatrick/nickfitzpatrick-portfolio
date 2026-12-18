---
title: "IEOR Visit Day Scheduler"
summary: End-to-end scheduling tool for UC Berkeley IEOR's prospective graduate student visit days — collects student preferences and faculty availability via auto-generated Google Forms, then runs a preference-weighted matching optimizer to produce personalized two-day meeting schedules for every student.
tags: [Python, Streamlit, Operations Research, Optimization, Google Forms, Scheduling]
status: In Progress
date: "2026-06"
category: "Optimization, Analysis & Data Engineering"
github: https://github.com/nickfitzpatrick/Summer2026_Project
demo: https://ieor-visitdays-scheduling.streamlit.app/
featured: true
image: /images/ieor-cover.png
---

## Overview

Each year, UC Berkeley's IEOR department hosts prospective graduate students for a two-day visit. Built as a summer project for the department, this tool turns their preferences and faculty availability into a personal meeting schedule for every student.

Done by hand, it takes staff days of emails and calendar cross-checking, and the results are uneven: popular faculty get overbooked, students with niche interests get generic schedules, and every late change has to be rescheduled manually.

## Process

The tool is a Streamlit app that walks the program coordinator through four steps.

**Set up the days.** The coordinator sets meeting length, buffers, start and end times, and fixed events like lunch and tours, and sees the available time slots update live.

**Collect preferences.** From a list of students, the tool generates and sends a Google Form asking each to pick and rank their top eight faculty and choose research interests.

**Collect availability.** A second form shows faculty the exact time slots and asks when they can meet. Responses from both forms flow into Google Sheets.

**Build schedules.** An optimizer (an integer program) assigns meetings to maximize how well students' preferences are met, with higher-ranked choices weighted more. Nobody is double-booked, and meetings only happen when faculty are free.

Every step has a demo-data mode, so the whole pipeline can be tried without Google credentials.

## Outcome

The full demo runs end to end, from setup to downloadable schedules by student or by faculty.

On demo data (25 students, 25 faculty), it scheduled 197 meetings. Every student got their first choice, and every student met all three of their top three. It hasn't run a real visit day yet.

Next steps are connecting live Google Forms (OAuth), handling faculty who haven't responded, and tuning for real edge cases, like faculty who block a whole day.
