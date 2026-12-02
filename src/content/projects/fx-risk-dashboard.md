---
title: FX Risk & Cost Dashboard
order: 4
summary: 'A dashboard on daily ECB reference rates (15 currencies since 2019) with rolling volatility, VaR and Expected Shortfall, a forecast backtest and a conversion-cost simulator.'
tags: ['Python', 'Streamlit', 'Market risk']
role: 'Quant project'
year: '2026'
metric: 'VaR and Expected Shortfall on 15 currencies · forecast backtested against a random walk'
repoUrl: 'https://github.com/Richi9PP/Fx_risk_dashboard'
featured: true
areas: ['data', 'ml']
---

## Problem

Anyone holding or moving money across currencies faces two questions that are easy to hand-wave and hard to actually see: how much could an FX position lose over a given horizon, and how much is a conversion really costing versus the mid-market rate? I wanted a single view that answers both from real data.

## Solution

An interactive Streamlit dashboard built on daily ECB reference rates (pulled from the Frankfurter API). It computes log returns, rolling annualised volatility and a correlation view across currency pairs, then quantifies downside with **Value at Risk**, **Expected Shortfall** (the average loss in the tail *beyond* VaR, which is the number that actually matters when things go wrong), and drawdowns.

On top of the risk view sit two things that make it more than a chart: a **mid-market vs. markup conversion-cost simulator** that shows the true cost of a conversion against the mid rate rather than a provider's headline number, and a **hold-out backtest** of a moving-average forecast against a random walk, because any forecast worth showing has to beat the naïve one first.

## Stack

Python, pandas, NumPy, Streamlit, Plotly; ECB rates via the Frankfurter API; unit tests in pytest.

## Outcome

The result is a tool, not a static report: change the horizon, the pair, or the amount and the risk, the cost, and the benchmark all update with it. It brings the two things a treasury desk (or a careful traveller) actually cares about, tail risk and true conversion cost, into one place, driven by real rates.
