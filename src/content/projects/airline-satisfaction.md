---
title: Airline Passenger Satisfaction
order: 5
summary: 'Logistic regression against Random Forest on airline passenger satisfaction (104k train, 26k test), with full validation and business-readable drivers.'
tags: ['scikit-learn', 'SGH', 'Classification']
metric: 'Random Forest test AUC 0.99 · overfitting checked with 5-fold CV and OOB score'
role: 'Academic project, SGH'
year: '2024'
repoUrl: 'https://github.com/Richi9PP/DataMining'
areas: ['ml']
---

## Problem

Given passenger survey records from Kaggle (104k for training, 26k for testing), predict whether a passenger is satisfied and, just as important, explain *what actually drives* satisfaction so the result is useful to an airline, not just accurate.

## Solution

Two models, compared honestly:

- **Logistic Regression**: a transparent baseline that's easy to explain to a stakeholder.
- **Random Forest**: a stronger ensemble that captures the non-linear structure the baseline misses.

The goal was never to chase a leaderboard number. I validated both beyond a single train/test split (cross-validation, out-of-bag error, and learning/validation curves), so the performance I report is stable rather than a lucky split. Feature importance surfaced the drivers of satisfaction, and odds ratios and marginal effects made the interpretable model readable.

## Stack

Python, pandas, scikit-learn, statsmodels, seaborn/matplotlib, Jupyter.

## Outcome

The result an airline can actually act on isn't the accuracy — it's the *why*. Online boarding, in-flight Wi-Fi, type of travel, and customer loyalty came out as the strongest levers on satisfaction. Packaged portfolio-ready: a clear README, a full analytical report, and a slide deck.
