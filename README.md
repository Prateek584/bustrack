# BusTrack — The Next Generation of Small-Town Mobility

**BusTrack** combines a cinematic, interactive transportation product showcase (`index.html`) with a standalone, offline-ready bus-tracking web application (`app.html`) built for small-town India corridors.

- **Live Website:** https://prateek584.github.io/bustrack/
- **Standalone App:** https://prateek584.github.io/bustrack/app.html

---

## Architecture

```text
bustrack/
├── index.html          # Public BusTrack product showcase (cinematic hero, live route command map, demos)
├── app.html            # Complete standalone offline-ready BusTrack application (zero external dependencies)
├── css/
│   └── landing.css     # Midnight-graphite & electric-lime design system
├── js/
│   └── landing.js      # Interactive demos, SVG telemetry, Web Speech API, GSAP + native observer fallback
├── README.md           # Project overview and usage guide
├── DEMO_SCRIPT.md      # 2-minute live hackathon demo script
└── package.json        # Optional local dev server script (`npm start`)
```

---

## Key Features

### Public Product Website (`index.html`)
- **Cinematic Hero & Custom Vector Coach**: Interactive particle canvas, glowing SVG route spline, and 3D-inspired BusTrack coach illustration.
- **Problem Storytelling (`Every Minute Matters`)**: Interactive 4-chapter visual narrative from highway wait uncertainty to BusTrack visibility.
- **Interactive Live Route Control System**: Switch across all 3 Punjab corridors (`Jalandhar – Phagwara`, `Phagwara – Ludhiana`, `Jalandhar – Nakodar`), click stops on the SVG map, and toggle Traffic Simulation.
- **Passenger Leave-Home Planner Preview**: Adjust boarding stop, walk time slider, and corridor congestion in real time.
- **Conductor Mobility Console Preview**: Start/pause demo trip, SVG speedometer gauge, seat occupancy counter, and Web Speech API next-stop announcements.
- **Zero-Hardware Architecture & Bilingual Showcase**: Animated data-flow diagram and English / Hindi (`EN / हिंदी`) support across the site.

### Standalone Offline Application (`app.html`)
- **100% Self-Contained**: Zero external libraries, fonts, or image dependencies—works offline directly via `file://`.
- **Role-Based Auth (`localStorage`)**: Passenger (with **Continue as Guest**) and Conductor/Driver demo OTP login flows.
- **Passenger View**: Animated SVG route map, stop-wise ETA countdowns, smart leave-home planner, and stop-reached toast alerts.
- **Conductor Mode**: `navigator.geolocation.watchPosition` with automatic simulated fallback, live speed, seat occupancy counter, and Hindi/English voice announcements.

---

## Honest Simulation & Telemetry Disclosure

- BusTrack is a prototype with **no production backend or connected fleet network**.
- Device GPS is read locally via the browser Geolocation API when permitted; when stationary, denied, or in demo mode, simulated telemetry powers movement and traffic calculations and is clearly labelled in the UI.

---

## Running Locally

Open `index.html` (or `app.html` directly for offline mode) in any modern browser, or serve locally:

```bash
npx serve .
```
