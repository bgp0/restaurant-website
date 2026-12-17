# Ember & Olive — Restaurant Website

A responsive demo website for **Ember & Olive**, a fictional seasonal, wood-fired restaurant. Built as a portfolio piece to showcase clean layout, interactive menu tabs, and a working reservation form — with no external dependencies, so it runs fully offline.

![Screenshot](screenshot.png)

## Features

- **Hero section** — headline, calls to action, opening hours, and a CSS-drawn plated dish (no images required)
- **Interactive menu** — starters, mains, and desserts with prices, switched via JavaScript tabs (with ARIA tab semantics)
- **Our Story section** — restaurant background with highlight stat cards
- **Reservation form** — name, date, time, guests, phone, and special requests, with client-side validation and an instant confirmation message
- **Responsive layout** — adapts from desktop to mobile, including a collapsible navigation menu
- **Zero dependencies** — no CDNs, web fonts, or external images; everything is hand-written HTML, CSS gradients, and vanilla JavaScript

## Tech

- HTML5 (semantic markup)
- CSS3 (custom properties, Grid, Flexbox, media queries)
- JavaScript (vanilla — tab switching, mobile nav, form handling)

## Live Demo

https://bgp0.github.io/restaurant-website/

## Run Locally

No build step needed. Clone or download the project, then either:

1. Open `index.html` directly in your browser, or
2. Serve it with any static server, for example:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Note

This is a **fictional demo project**. Ember & Olive is not a real restaurant, and the reservation form does not send data anywhere — it only demonstrates front-end validation and confirmation feedback.
