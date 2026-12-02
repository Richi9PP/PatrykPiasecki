---
title: LLM Agent · Bank Transaction Analyst
order: 1
featured: true
areas: ['ai', 'eng']
summary: A local-model agent that answers questions in Polish about bank transactions by calling tools on my own REST API, then checks the figures it reports.
tags: ['LangGraph', 'Ollama', 'FastAPI']
role: 'Personal project'
metric: 'Correct tool on 29/30 questions · fully correct on 20/30 after manual review'
repoUrl: 'https://github.com/Richi9PP/Agent-Transakcji'
---

## Problem

An LLM that talks about money is only useful if its numbers are real. I wanted to see how far a model running locally can get when it has to fetch data through real tools, and to measure where it fails.

## Solution

A **LangGraph** agent on a local model served by **Ollama**. It answers questions in Polish by tool calling against my own bank transactions REST API. Output is structured with **Pydantic**, validated and retried when it fails, and the figures in the answer are checked against what the tools returned.

## Stack

Python, LangGraph, Ollama, FastAPI, Pydantic, Docker Compose.

## Outcome

On a 30-question evaluation the agent picked the correct tool **29 times out of 30**, and was **fully correct on 20 of 30** after manual review (95% confidence interval 49–81%). The gap between those two numbers is the interesting part: choosing the right tool is much easier than producing a completely right answer.
