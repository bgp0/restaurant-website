# Ember & Olive — Restaurant Website

A responsive seasonal-restaurant website with an interactive tabbed menu, story section and a working table-reservation form — hand-written HTML, CSS and vanilla JavaScript, zero dependencies.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=flat)](https://bgp0.github.io/restaurant-website/) ![No dependencies](https://img.shields.io/badge/dependencies-none-blue?style=flat)

![Ember & Olive homepage screenshot](screenshot.png)

## Live demo

**https://bgp0.github.io/restaurant-website/**

## Overview

Ember & Olive is a fictional wood-fired, seasonal kitchen. The page is built to do the three jobs a restaurant website actually has: make the food look good, show the menu with prices, and take a reservation. A CSS-drawn plated dish carries the hero (no stock photography), the menu is split into starters, mains and desserts behind accessible tabs, and the reservation form validates input and confirms instantly. It suits independent restaurants that need a fast, elegant one-pager, and serves as a portfolio example of ARIA-correct tab interfaces.

## Features

- **Interactive menu** — 18 dishes across Starters, Mains and Desserts with descriptions and prices, switched via JavaScript tabs with full ARIA tab semantics (`tablist` / `tab` / `tabpanel`)
- **Reservation form** — name, date, time, guests, phone and special requests, with client-side validation, past-date prevention (the date picker minimum is set to today) and a personalised confirmation message naming the guest, party size, date and time
- **Hero section** — headline, calls to action, opening hours and a plated dish drawn entirely in CSS
- **Our Story section** — restaurant background with highlight stat cards
- **Visit/footer** — address, hours and contact details
- **Fully responsive** — layouts adapt at 900px and 640px breakpoints, including a collapsible navigation menu
- **Zero external dependencies** — no frameworks, CDNs, web fonts or stock photos; every visual is hand-written CSS gradients/shapes or inline SVG, so the page works completely offline
- **Accessible touches** — semantic landmarks, labelled form fields, visible focus states and ARIA attributes on interactive controls

## Tech stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 (semantic, single page) |
| Styling | CSS3 — custom properties (design tokens), Grid, Flexbox, gradients, media queries |
| Behaviour | Vanilla JavaScript (ES5/ES6, no libraries) |
| Hosting | GitHub Pages (static, `main` branch) |

## How it was built

- **Accessible tabs** — menu categories use proper `role="tablist"` markup; JavaScript toggles `aria-selected`, panel visibility and active styling so screen readers announce the interface correctly
- **Reservation logic** — on submit the form checks required fields, formats the chosen date with `toLocaleDateString`, and renders a confirmation; the date input's `min` attribute is set from JavaScript so past bookings can't be picked
- **Warm editorial palette** — cream, deep green, terracotta and gold design tokens with serif display type from system font stacks

Design tokens (colours, radius, shadows) live as CSS custom properties in `:root` at the top of `css/style.css`, so the whole theme can be re-skinned by editing a handful of variables. Layout is built with CSS Grid for card collections and Flexbox for navigation and rows, collapsing at the breakpoints listed above. All JavaScript is wrapped in an IIFE / module scope in `js/main.js`, queries the DOM once, and attaches event listeners — there is no build step, bundler or transpiler.

## Project structure

```
restaurant-website/
├── index.html        # Page markup, sections and inline SVG/CSS artwork
├── css/
│   └── style.css     # Design tokens, layout, components, responsive breakpoints
├── js/
│   └── main.js       # Menu tabs, mobile nav, reservation-form validation
├── screenshot.png    # Homepage screenshot (1400×900)
└── README.md         # This file
```

## Getting started

No installation or build step is required.

```bash
git clone https://github.com/bgp0/restaurant-website.git
cd restaurant-website

# Option 1: open the file directly
open index.html        # macOS
xdg-open index.html    # Linux

# Option 2: serve it locally (recommended)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Usage

1. Browse the menu and switch between Starters, Mains and Desserts tabs.
2. Scroll to "Book your table", pick a date (today or later), time and party size, and submit to see the confirmation.
3. Check opening hours and location in the Visit section.

## Roadmap

- [ ] Online ordering with a cart and checkout
- [ ] Daily specials managed from a small admin panel / CMS
- [ ] Table-availability calendar with real time slots
- [ ] Guest reviews and photo gallery

## License

Released under the [MIT License](https://opensource.org/licenses/MIT) — free to use, copy and adapt with attribution.

## Disclaimer

Ember & Olive is a **fictional brand** created for portfolio/demo purposes. All names, prices, statistics and contact details are invented, and forms on the page run entirely in the browser — no data is sent to or stored on any server.
