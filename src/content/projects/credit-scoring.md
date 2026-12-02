---
title: Credit Risk Scorecard · PD Cross-Sell Model
order: 3
featured: true
areas: ['ml']
summary: A binned logistic-regression scorecard for probability of default on a cross-sell product, with disciplined variable selection, stability checks and calibration.
tags: ['Credit risk', 'statsmodels', 'SGH']
role: 'SGH course project · educational data'
year: '2025'
metric: 'Gini 80% on a 40% test split · stability checked by year and risk segment'
---

## Problem

Estimate the probability that a cross-sell customer defaults. A credit model has to do more than score well: it must be interpretable, stable across time and segments, and calibrated so that its probabilities mean something. This was an SGH course project on educational data.

## Solution

A logistic-regression scorecard on binned variables. Selection combined **Gini**, **PSI**, recursive feature elimination, **VIF** and p-values, so each variable had to earn its place on predictive power, stability, independence and significance.

I then checked stability by year and by risk segment, and calibrated the predicted probabilities of default.

## Stack

Python, pandas, statsmodels, scikit-learn.

## Outcome

**Gini of 80% on a 40% test split**, documented in a written report. The report also flags a limitation: the model was chosen using the test set, so that figure is likely somewhat optimistic.
