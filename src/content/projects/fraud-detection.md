---
title: Real-Time Fraud Detection · P2P Payments
order: 10
areas: ['eng', 'ml']
summary: A team project on detecting fraud in peer-to-peer payments with a streaming pipeline, built on synthetic data.
tags: ['Kafka', 'Spark', 'XGBoost']
role: 'Team project · synthetic data'
metric: 'A streaming stack: Kafka, Spark, XGBoost and Grafana in Docker'
repoUrl: 'https://github.com/Richi9PP/Projekt_RTA'
---

## Problem

Fraud in peer-to-peer payments has to be caught while the transaction stream is still moving, not in a report the next day.

## Solution

A team-built pipeline using **Apache Kafka** for the event stream, **Spark** for processing, **XGBoost** for the model, and InfluxDB with Grafana for monitoring. It runs in Docker, on synthetic data.

## Stack

Apache Kafka, Spark, XGBoost, Docker, Grafana, InfluxDB.
