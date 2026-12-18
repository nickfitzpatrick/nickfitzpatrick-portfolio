---
title: "Emily's Sales Log Automation (n8n)"
summary: A monthly n8n workflow that reads photos of handwritten sales logs with Claude, compiles them into a two-tab Google Sheet, and turns the owner-reviewed sheet into per-vendor billing.
tags: [n8n, Claude, Gmail, Google Drive, Google Sheets, JavaScript]
status: Complete
date: "2026-10"
category: "AI & Machine Learning"
image: /images/emilys-sales-log-cover.svg
---

## Overview

Emily's is an antique consignment store where every sale is written by hand on a paper log. This workflow turns a month of photographed logs into sales records and vendor billing.

Each month, 30+ sheets had to become a record of sales by day and by vendor, so Emily could see what each vendor sold and bill them correctly. I built the workflow from July to October 2026.

## Process

A cloud-hosted n8n workflow runs on the 1st of every month and does the reading for her.

It collects the log photos from Gmail, files them in a new Drive folder for the month, and sends each one to Claude to read the handwriting. It checks that each photo is usable, then builds and checks the rows before adding them to a two-tab Google Sheet: sales by day (with daily and monthly totals and a chart) and sales by vendor. Entries with unclear handwriting are highlighted in yellow, with a note on what's unclear.

Emily reviews the sheet and corrects anything flagged, then sends it back, and the workflow turns it into billing for each vendor. Along the way it handles the messiness of real logs: sales that run over more than one line, no handwritten daily total to check against, and photos that show one page or two depending on who took them.

It's built with n8n, Claude (Anthropic API), Gmail, Google Drive, Google Sheets and JavaScript.

## Outcome

Six hours of monthly invoicing became a 5–10 minute review.

It was my first n8n project, and it replaced a real manual task at a real store, with a person checking the AI's work before any vendor is billed.
