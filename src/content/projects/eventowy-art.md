---
title: Eventowy Art — Website & Photo Magnets
order: 2
summary: A live photo-magnet pipeline over WebSocket for corporate events, plus a bilingual marketing site, running in production for a Warsaw event company.
tags: ['Flask', 'WebSocket', 'Replicate API']
metric: 'Real-time guest-to-printer photos with no server-side storage · run on site in Amsterdam'
role: 'Web developer & event operations · project-based'
year: '2025–2026'
liveUrl: 'https://eventowyart.pl'
featured: true
areas: ['ai', 'eng']
---

## Problem

Eventowy Art prints photo magnets live at corporate events. Guests take a photo on their own phone and it has to reach the operator's printing computer within seconds: reliably, over shaky venue Wi-Fi, and without storing anyone's photo on a server (GDPR). They also needed a credible bilingual marketing site to win corporate clients.

## Solution

Two Flask applications working as one ecosystem:

- **Website_magnets**: a public, bilingual (PL/EN) marketing site with a dynamic gallery, lead routing through the Resend API and a client portfolio (PGE Narodowy, TVN, UNLEASH World Paris).
- **magnets_server_render**: a guest scans a QR code, opens a camera page, and the photo streams over WebSocket (Flask-SocketIO + eventlet) straight to the printing computer. Nothing is persisted on the server. Images are optimised and delivered to desktop clients at the print station. An optional AI mode transforms photos through the Replicate API before printing.

Transactional email runs through Resend; the whole thing is deployed on Render behind gunicorn.

## Stack

Python, Flask, Flask-SocketIO, eventlet, Pillow, Jinja2, gunicorn, Render, Resend, Replicate API.

## Outcome

In production since 2025 with real corporate clients and full GDPR compliance. Significant improvement in photo delivery efficiency: replaced manual, intermediary-app-based photo transfers with a unified, seamless application. The solution manages photo queues, allowing event organizers to control transfer speed according to their vision. AI-powered photo transformation via Replicate API further engages guests, making them more invested in the experience.

Beyond the code, I delivered a live event in Amsterdam end to end: client communication, equipment setup and on-site operation.
