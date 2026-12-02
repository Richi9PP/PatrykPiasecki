---
title: Survival Analysis · Heart Failure
order: 11
areas: ['ml']
summary: Time-to-event modelling of heart failure data with censored observations.
tags: ['lifelines', 'Cox', 'Statistics']
role: 'Statistics project'
metric: 'Kaplan-Meier, Cox and AFT models on censored data'
repoUrl: 'https://github.com/Richi9PP/ACT'
---

## Problem

When the question is how long until an event, some patients have not had it by the time the study ends. Dropping them, or treating them as event-free forever, both bias the answer.

## Solution

Time-to-event analysis that handles censoring: **Kaplan-Meier** survival curves, a **Cox** proportional hazards model and accelerated failure time (**AFT**) models.

## Stack

Python, lifelines.
