# BusTrack — Live Bus Tracking for Small-Town India

**BusTrack** is an offline-ready, zero-hardware, single-file web application designed to solve a real unserved commuter problem across small towns and tier-2/3 corridors in India: **passengers have no live visibility into when inter-city or local buses will arrive.**

Built as a 100% self-contained `index.html` with zero external libraries, fonts, or image dependencies, BusTrack works reliably even on low-connectivity devices or directly from local storage (`file://`).

---

## Key Features

### 1. Role-Based Login & Offline Session
- **Two Role Cards**: **Passenger** and **Conductor / Driver**.
- **Demo OTP Auth + Guest Mode**: Prefilled demo credentials for instant testing, plus **Continue as Guest** for frictionless passenger access.
- **Persistent Local Session**: Stored in `localStorage` with a persistent header badge and **Logout / Switch Role** control.
- **Strict Role Separation**:
  - **Passenger login** opens the live tracking view only.
  - **Conductor login** opens the conductor trip console first.

### 2. Passenger Live Tracking View
- **Animated SVG Route Map**: Interactive curved corridor map with named stops, distance markers, completed vs. upcoming route highlights, and a real-time moving bus marker.
- **Stop-Wise ETA Countdown**: Real-time minute countdown and estimated arrival clock time for every stop.
- **"Leave Home in X Minutes" Smart Planner**: Pick your boarding stop (via dropdown or tapping directly on the map) and your walking time to get actionable guidance (*"Leave home in 8 min"* or *"Leave NOW!"*).
- **Stop-Reached Toasts**: Real-time toast alerts as the bus reaches each stop.

### 3. Conductor / Driver Console
- **One-Tap Start Trip**: Uses `navigator.geolocation.watchPosition` when available, with an automatic **Simulated GPS Fallback** so live demos and stationary testing never stall.
- **Live Speed & Route Progress**: Real-time speed readout (`km/h`) and route completion bar.
- **Live Passenger Counter**: `+` / `−` boarding controls with 45-seat occupancy indicator.
- **Next-Stop Voice Announcements**: Built-in **Web Speech API** (`speechSynthesis`) speaking announcements in **English (`en-IN`)** or **Hindi (`hi-IN`)**, manually or automatically on stop arrival.

### 4. Three Real-World Punjab Corridors
1. **Jalandhar – Phagwara** (`22.0 km`, 6 stops including Rama Mandi, PAP Chowk, Chaheru/LPU Gate, Chiheru Bridge)
2. **Phagwara – Ludhiana** (`38.0 km`, 6 stops including Goraya, Phillaur, Sutlej Toll/Ladhowal, Jalandhar Bypass)
3. **Jalandhar – Nakodar** (`25.0 km`, 6 stops including Nakodar Chowk, Khurla Kingra, Lambra, Kang Sabu)

### 5. Traffic Simulation & Bilingual UI
- **Traffic Simulation Toggle**: Simulates heavy corridor congestion, slowing bus speed realistically and recalculating all stop ETAs and leave-home timings immediately.
- **Hindi / English Toggle (`EN / हिंदी`)**: Translates 100% of labels across the login screen, route/stop names, ETAs, conductor console, toasts, and voice announcements.
- **Accessibility & Polish**: Glassmorphism UI, animated gradient backdrop, mobile-responsive layout, and `prefers-reduced-motion` support.

---

## Running Offline

No build step, server, or internet connection required:

1. Open `index.html` directly in any modern browser (Chrome, Edge, Safari, Firefox).
2. Or serve locally if preferred:
   ```bash
   npx serve .
   ```

---

## Honest Simulation & Telemetry Disclosure

- BusTrack is a hackathon prototype with **no external backend**.
- When device GPS is unavailable, denied, or stationary (e.g., during an indoor demo), bus movement, speed, and traffic delays use a **clearly labelled simulated telemetry feed** (`Simulated Feed` / `GPS: Simulated Fallback`).
- To keep live demonstrations fast and inspectable within 2 minutes, bus progress along the route advances at a demo time scale while stop-wise ETAs are computed directly from remaining distance and current speed (`km / speed`).

---

## Files

- `index.html` — Complete self-contained application (HTML + CSS + SVG + JavaScript)
- `README.md` — Project overview and usage guide
- `DEMO_SCRIPT.md` — 2-minute hackathon live demo script
