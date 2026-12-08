# SPACECRAFT FORENSICS — The Black Box Investigator

> **Disclaimer:** This project is a **frontend-only prototype** built for portfolio demonstration, UI/UX exploration, and aerospace engineering education. All spacecraft telemetry, mission profiles, anomalies, and confidence scores are **fictional simulated mock data** stored locally in JavaScript. It is not connected to real spacecraft hardware or validated diagnostic AI models.

---

## 1. What Is This Project?

**SPACECRAFT FORENSICS — The Black Box Investigator** is an interactive aerospace mission-control investigation platform built with React, Vite, Tailwind CSS, and Recharts. It simulates a post-incident telemetry workstation used by flight engineers to diagnose spacecraft malfunctions after a critical anomaly or Loss of Signal (LOS) event.

Through six integrated investigation views, users inspect spacecraft subsystem health, analyze time-series sensor graphs, evaluate competing root-cause hypotheses, reconstruct chronological failure cascades, test "what-if" parameter adjustments, and export structured engineering investigation reports.

---

## 2. Why Was This Project Developed?

When an uncrewed satellite or deep-space orbiter suffers a sudden malfunction and drops offline, mission control engineers rarely receive a single error message explaining what went wrong. Instead, they must piece together incomplete "black-box" telemetry frames recorded right before communication was lost—such as a rising internal temperature, unstable bus voltage, or reduced solar array output.

This project was developed to translate that high-stakes engineering workflow into an intuitive, visual, and interactive web application without requiring complex backend infrastructure.

---

## 3. When and Where Could It Be Useful?

While this prototype uses fictional mock data, the interface pattern and workflow are directly applicable to:
- **Satellite Communication Failures:** Tracing loss-of-signal events caused by antenna pointing drift or transponder thermal trips.
- **Spacecraft Power-System Anomalies:** Investigating bus voltage ripple, battery state-of-charge discrepancies, and solar array degradation.
- **Thermal-Control Malfunctions:** Diagnosing radiator loop failures and avionics heat accumulation.
- **Post-Incident Mission Reviews:** Organizing anomalies, timelines, and evidence into structured engineering reports.
- **Engineering Education & Training:** Allowing students and operators to run hypothetical "what-if" parameter simulations safely in a browser.

---

## 4. How Does the Application Work?

The application runs 100% client-side using modular JavaScript data modules and React state:
1. **Select a Mission:** Choose an active black-box dossier (defaulting to **`ORION-07`**, featuring 94% battery, 87°C internal temperature, offline communication, unstable battery voltage, and reduced solar output).
2. **Mission Overview:** Inspect overall spacecraft health and click individual modules on the interactive SVG spacecraft schematic (Power, Thermal, Communication, Propulsion, Navigation, and C&DH).
3. **Telemetry Monitor:** Filter time windows and switch between sensor channels (Temperature, Bus Voltage, Battery %, Solar Output, Signal Strength, Fuel Pressure) on interactive Recharts graphs.
4. **Incident Investigation:** Review flagged anomalies and compare failure hypotheses with supporting evidence, contradicting evidence, and illustrative confidence percentages.
5. **Failure Timeline:** Step through the chronological malfunction sequence (`14:02` Temperature Increase → `14:05` Power Instability → `14:08` Communication Degradation → `14:10` Signal Lost) to inspect state snapshots at each timestamp.
6. **Scenario Simulator:** Adjust temperature, voltage, solar output, and signal strength sliders to observe hypothetical spacecraft recovery or failure outcomes, with one-click reset.
7. **Investigation Report:** Automatically compile mission details, anomalies, timeline events, selected hypothesis evidence, and custom conclusions into a printable dossier or downloadable `.md` file.

---

## 5. Features & Technologies Used

### Core Features
- Multi-mission switcher (`ORION-07` primary anomaly case and `VANGUARD-X4` secondary case).
- Interactive SVG spacecraft schematic with clickable subsystems.
- Interactive Recharts area and multi-line correlation charts with hover tooltips and threshold lines.
- Expandable forensic evidence matrix and selectable failure hypotheses.
- Chronological incident timeline with per-event telemetry snapshots.
- Real-time hypothetical scenario simulator with reset and nominal baseline presets.
- Print-ready (`window.print()`) and Markdown-exportable investigation report generator.

### Technology Stack
- **React.js (v18):** Component-based UI architecture using functional components and hooks.
- **Vite (v6):** Fast development server and optimized production bundler.
- **JavaScript (ES6+):** Application logic, simulation heuristics, and local data structures.
- **Tailwind CSS (v3):** Aerospace dark-navy/black mission-control styling and responsive layout.
- **Recharts:** Responsive, interactive SVG telemetry time-series visualizations.
- **Lucide React:** Technical aerospace and telemetry iconography.

---

## 6. Folder Structure

```text
spacecraft-forensics/
├── index.html                  # HTML entry point & Google Fonts (Inter + JetBrains Mono)
├── package.json                # Project dependencies and npm scripts
├── vite.config.js              # Vite bundler configuration
├── tailwind.config.js          # Custom dark-space palette and font configuration
├── postcss.config.js           # PostCSS plugin setup
├── .gitignore                  # Git ignore rules
├── README.md                   # Project documentation
└── src/
    ├── main.jsx                # React DOM root mount
    ├── App.jsx                 # Main layout shell, mission state, and page routing
    ├── index.css               # Tailwind directives, custom scrollbars, and print CSS
    ├── components/
    │   ├── Sidebar.jsx         # Navigation sidebar and mission dossier selector
    │   ├── SimulationBanner.jsx# Persistent simulated-data disclosure banner
    │   └── SpacecraftDiagram.jsx # Interactive SVG spacecraft schematic
    ├── pages/
    │   ├── MissionOverview.jsx # Page 1: Mission KPIs, schematic, and subsystem matrix
    │   ├── Telemetry.jsx       # Page 2: Interactive Recharts sensor graphs & frame table
    │   ├── IncidentInvestigation.jsx # Page 3: Anomalies, hypotheses, and evidence
    │   ├── FailureTimeline.jsx # Page 4: Interactive 14:02–14:10 chronological timeline
    │   ├── ScenarioSimulator.jsx # Page 5: Hypothetical parameter sliders & reset
    │   └── InvestigationReport.jsx # Page 6: Printable & downloadable forensic report
    ├── data/
    │   ├── missions.js         # Fictional mission profiles & subsystem statuses
    │   ├── telemetry.js        # Time-series sensor readings and thresholds
    │   ├── incidents.js        # Flagged anomalies and chronological timeline events
    │   └── hypotheses.js       # Failure hypotheses, evidence, and confidence scores
    ├── services/
    │   └── missionService.js   # Clean local data-access layer for mock datasets
    └── utils/
        └── formatters.js       # Status badge styling and hypothetical simulator rules
```

---

## 7. Installation and Execution

### Prerequisites
- **Node.js** (v18 or higher recommended) and **npm** installed on your machine.

### Local Setup Commands
```bash
# 1. Unzip or clone the repository and navigate into the project folder
cd spacecraft-forensics

# 2. Install all required dependencies
npm install

# 3. Start the local Vite development server
npm run dev

# 4. Build for production (outputs to dist/)
npm run build
```
After running `npm run dev`, open the local URL printed in your terminal (typically `http://localhost:5173`).

---

## 8. Data Sources and Limitations

- **Fictional Mock Data:** All mission parameters (`ORION-07`, `VANGUARD-X4`), sensor curves, timestamps, and subsystem descriptions are locally authored JavaScript objects in `src/data/`.
- **Illustrative Confidence Scores:** Root-cause confidence percentages (e.g., `84%`) and Scenario Simulator alerts are deterministic frontend illustrations—not outputs from a machine learning model or flight-certified physics simulator.
- **Frontend-Only Architecture:** No backend server, database, authentication, or external telemetry API is included.

---

## 9. Future Scope

Potential architectural extensions for a full-stack production version include:
- **FastAPI Backend:** REST/WebSocket ingestion service for streaming live CCSDS telemetry packets.
- **Time-Series Database:** Storing historical mission frames in TimescaleDB or InfluxDB.
- **Machine Learning Anomaly Detection:** Unsupervised autoencoders or isolation forests to flag subtle multi-sensor drift automatically.
- **Explainable AI (XAI) Diagnostics:** Probabilistic fault-tree reasoning linked to spacecraft CAD schematics.

---

## 10. Screenshots

> *Add screenshots of your running workstation here before publishing to GitHub:*
> - `![Mission Overview](./docs/screenshots/mission-overview.png)`
> - `![Telemetry Monitor](./docs/screenshots/telemetry-monitor.png)`
> - `![Incident Investigation](./docs/screenshots/incident-investigation.png)`
> - `![Scenario Simulator](./docs/screenshots/scenario-simulator.png)`

---

## 11. Author and License

- **Author:** `[Your Name / GitHub Handle]`
- **License:** Distributed under the **MIT License**. See `LICENSE` for more information.
