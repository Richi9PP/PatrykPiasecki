---
title: Bank Transactions REST API
order: 9
areas: ['eng', 'data']
summary: A tested REST API for bank transactions with validation, an SQL summary report and a separate exchange-rate microservice.
tags: ['FastAPI', 'Docker Compose', 'pytest']
role: 'Personal project'
metric: 'Validated API, cached exchange-rate microservice and automated tests'
repoUrl: 'https://github.com/Richi9PP/transakcje-api'
---

## Problem

Store and query bank transactions behind an interface that rejects bad input, produces a summary report and converts currencies without calling an external service more often than necessary.

## Solution

A **FastAPI** service backed by **SQLite**, with Pydantic validation and an SQL summary report. Exchange rates live in a separate microservice that reads from the NBP (National Bank of Poland) API and caches the results. Everything runs with Docker Compose.

## Stack

Python, FastAPI, SQLite, Pydantic, Docker Compose, pytest.

## Outcome

A small, tested system that also serves as the tool backend for my LLM agent.
