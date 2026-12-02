---
title: Type 2 Diabetes Prediction
order: 6
areas: ['ml']
summary: My bachelor's thesis, a logistic-regression model on roughly 100k BRFSS 2023 survey records with severe class imbalance.
tags: ['scikit-learn', 'imbalanced-learn', 'Thesis']
role: "Bachelor's thesis, SGH"
metric: 'ROC AUC 0.84, precision 0.82, recall 0.75 on the balanced test split'
---

## Problem

Predict type 2 diabetes from health survey data (BRFSS 2023, about 100k records), where positive cases are rare: roughly 7k against 93k.

## Solution

Logistic regression, with the imbalance handled by **NearMiss** undersampling, features selected using correlation, **VIF** and chi-squared tests, and a tuned decision threshold.

## Stack

Python, pandas, scikit-learn, imbalanced-learn.

## Outcome

**ROC AUC 0.84, precision 0.82 and recall 0.75.** These are measured on a balanced test split, so precision on a population with the original class ratio would be lower.
