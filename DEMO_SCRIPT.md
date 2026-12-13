# BusTrack — 2-Minute Hackathon Demo Script

**Total Time:** 2:00  
**Setup before starting:** Open `index.html` in a fresh browser window (or clear `localStorage` so you begin on the Login screen). Ensure system audio is on for the Web Speech announcement in Part 2.

---

### 0:00 – 0:15 | The Problem & Login Screen
- **Action:** Show the Login screen with the two role cards (**Passenger** and **Conductor / Driver**).
- **Click:** Toggle **EN / हिंदी** once and back (or leave in preferred language) to show full bilingual support even on the login screen.
- **Say:** *"Across small towns in India—like the Jalandhar–Phagwara or Nakodar corridors—daily commuters wait at highways without knowing if their bus is 2 minutes away or 30 minutes late. BusTrack solves this with zero extra bus hardware, working 100% offline in a single file."*

---

### 0:15 – 1:05 | Part 1: Passenger Experience (Tracking View Only)
- **Action:** Click **Passenger** -> click **Verify OTP & Continue** (or **Continue as Guest**).
- **Point out:**
  1. **Header:** Shows `Passenger` role badge, name, `Simulated Feed` badge (honest telemetry), and `Logout / Switch Role`.
  2. **Animated SVG Route Map:** Show the bus marker moving live along **Jalandhar – Phagwara** with stop distances and glowing progress.
  3. **Smart Leave-Home Planner:** Point to *"Leave home in X min"* and tap a stop directly on the SVG map (e.g., **Chaheru (LPU Gate)**) to update the boarding stop and countdown.
  4. **Stop-Reached Toast:** Watch for the toast when the bus crosses a stop.
  5. **Traffic Simulation Toggle:** Flip **Traffic Simulation** ON.
- **Say:** *"As a passenger, I don't just see a dot—I see stop-by-stop ETAs and exactly when to leave home based on my walking time. Watch what happens when highway traffic hits: BusTrack immediately drops the speed and recalculates every ETA and my leave-home alert honestly."*
- **Action:** Switch routes briefly (e.g. **Phagwara – Ludhiana**) or switch back to **Jalandhar – Phagwara** and toggle **हिंदी** to show instant Hindi stop names & labels, then switch back to **EN** (or keep Hindi for Conductor!).

---

### 1:05 – 1:50 | Part 2: Switching to Conductor / Driver Console
- **Action:** Click **Logout / Switch Role** in the header -> click the **Conductor / Driver** card -> click **Verify OTP & Continue**.
- **Point out:** The UI switches cleanly to the **Conductor Trip Console** (no passenger clutter).
- **Action:**
  1. Click **Start Trip**. Point out the GPS badge (`GPS: Live Device Sensor` or `GPS: Simulated Fallback`) and live **km/h** speed readout.
  2. Tap **+ / −** on the **Live Passenger Counter** to update onboard seats (`18 / 45` -> `21 / 45`).
  3. Click **Announce Next Stop** (and mention **Auto-announce on stop reach**). Let the browser speak the next stop aloud via the Web Speech API.
- **Say:** *"Now I'm the bus conductor. With one tap on Start Trip, my phone broadcasts live speed and location—falling back cleanly to simulation indoors. I can track seat occupancy with big touch buttons and trigger Hindi or English voice stop announcements right from the browser."*

---

### 1:50 – 2:00 | Closing
- **Say:** *"BusTrack requires zero proprietary GPS boxes, zero external CDNs, and runs offline on any budget Android phone. Thank you!"*
