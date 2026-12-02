---
title: Olist E-Commerce Analytics
order: 8
areas: ['data']
summary: SQL analysis of 100k real e-commerce orders in DuckDB, covering retention and RFM segmentation.
tags: ['SQL', 'DuckDB', 'RFM']
role: 'Analytics project'
metric: 'Late deliveries drop the average rating from 4.3 to 1.7 out of 5'
repoUrl: 'https://github.com/Richi9PP/olist-sql-analytics'
---

## Problem

What can raw order data say about whether customers come back, which of them matter most, and what hurts their experience?

## Solution

Analysis written in SQL on **DuckDB**: joins, aggregations, CTEs and window functions over 100k real orders, including retention and **RFM** segmentation.

## Stack

SQL, DuckDB.

## Outcome

The clearest finding: late deliveries drop the average rating from **4.3 to 1.7** out of 5.
