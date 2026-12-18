---
title: "Emily's Sales Log Automation (n8n)"
summary: A monthly n8n workflow that reads photos of handwritten sales logs with Claude, flags unclear entries for the owner to review, then splits the confirmed sales into vendor payout sheets and monthly analytics.
tags: [n8n, Claude, Gmail, Google Drive, Google Sheets, JavaScript]
status: Complete
date: "2026-10"
category: "AI & Machine Learning"
image: /images/emilys-sales-log-cover.svg
---

## Overview

Emily's is an antique consignment store where every sale is written by hand on a paper log. Each month, this workflow turns those logs into a checked sales record, a payout sheet for every vendor, and a read on how the month went.

Before, 30+ sheets a month had to be typed up and split by vendor by hand. I built it from July to October 2026; it was my first n8n project.

## Process

Emily emails photos of the month's logs, and the workflow does the rest, pausing once for her review.

On the 1st of the month, a scheduled n8n check looks for that email. When it arrives, the workflow copies the spreadsheet template in Google Drive, names it for the month and year, and moves the photos into their own folder, where they can be referenced and kept on record.

Claude then reads each photo and enters the sales into that month's spreadsheet. Anything it isn't confident about, like messy handwriting, notes in the margins or crossed-out lines, is highlighted in yellow.

The spreadsheet is emailed to Emily, who checks the flagged entries, corrects them and confirms the totals. Once she emails back that it's accurate, the workflow picks up the corrected sheet and splits the sales into a payout spreadsheet for each vendor. Vendors' codes were written inconsistently, so we built a map from every variant to the right vendor.

Last, it produces the month's analytics: which vendors had strong or weak months, which kinds of products sold well or poorly, how sales moved through the month, and how the month compares with previous months and years.

Built with n8n, Claude (Anthropic API), Gmail, Google Drive, Google Sheets and JavaScript.

## Outcome

Six hours of monthly invoicing became a 5–10 minute review.

The AI does the reading and sorting, and a person checks its work before any vendor is paid.
