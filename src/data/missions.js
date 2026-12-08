export const MISSIONS = {
  'ORION-07': {
    id: 'ORION-07',
    name: 'ORION-07 Deep-Relay Orbiter',
    orbit: 'HEO — 35,786 km (Inclination 28.5°)',
    missionDuration: '412d 14h 10m',
    status: 'CRITICAL / LOSS OF SIGNAL',
    overallHealth: 42,
    summaryMetrics: {
      batteryPercentage: 94,
      batteryStatus: '94% (High Charge / Bus Ripple)',
      batteryVoltage: 'Unstable (24.1V – 31.8V)',
      internalTemp: 87,
      tempStatus: '87°C (Critical Thermal Overload)',
      communication: 'Offline',
      commSignal: '-142 dBm (LOS @ 14:10 UTC)',
      solarOutput: 'Reduced (38% Nominal)',
      fuelPressure: '218 PSI (Nominal)',
      orientation: 'Pitch +14.2° / Roll -8.7° (Drift)'
    },
    subsystems: [
      {
        id: 'power',
        name: 'Electrical Power System (EPS)',
        status: 'WARNING',
        health: 58,
        primaryReading: 'Battery 94% | Bus: Unstable | Solar: Reduced',
        detail: 'Solar array Wing-B output dropped 62%. Main bus voltage experiencing ±3.8V harmonic ripple due to shunt regulator hunting.',
        sensors: ['EPS-BUS-V', 'BAT-SOC-01', 'SOL-ARR-B']
      },
      {
        id: 'thermal',
        name: 'Active Thermal Control (TCS)',
        status: 'CRITICAL',
        health: 24,
        primaryReading: 'Internal Temp: 87°C (Limit: 55°C)',
        detail: 'Primary ammonia radiator loop-A delta-T collapsed to 0.4°C. Avionics bay heat accumulation accelerating at +4.1°C/min.',
        sensors: ['TCS-CORE-T1', 'RAD-LOOP-A', 'LOUVER-02']
      },
      {
        id: 'communication',
        name: 'S/X-Band Telemetry & Comm',
        status: 'OFFLINE',
        health: 12,
        primaryReading: 'Status: Offline | Last Packet: 14:10 UTC',
        detail: 'High-gain antenna pointing lock lost following thermal shutdown of X-band traveling-wave tube amplifier (TWTA) at 86.5°C.',
        sensors: ['COMM-RSSI', 'TWTA-TEMP', 'HGA-GIMBAL']
      },
      {
        id: 'propulsion',
        name: 'Reaction & Orbit Propulsion',
        status: 'NOMINAL',
        health: 91,
        primaryReading: 'Tank Pressure: 218 PSI | Valves: Locked',
        detail: 'Hydrazine propellant manifold pressure stable. Thruster isolation valves closed per Safe-Mode entry protocol.',
        sensors: ['PROP-TANK-P', 'RCS-MANIFOLD']
      },
      {
        id: 'navigation',
        name: 'Guidance, Nav & Control (GNC)',
        status: 'DEGRADED',
        health: 67,
        primaryReading: 'Attitude Drift: +14.2° Pitch',
        detail: 'Star tracker #1 blinded by thermal stray-light noise; spacecraft operating on coarse sun sensors and inertial gyro #2.',
        sensors: ['GNC-PITCH', 'IMU-GYRO-2', 'STR-TRK-1']
      },
      {
        id: 'computer',
        name: 'Command & Data Handling (C&DH)',
        status: 'WARNING',
        health: 74,
        primaryReading: 'CPU Load: 89% | Black Box: Recorded',
        detail: 'Flight computer switched to redundant radiation-hardened processor B; non-volatile black-box buffer preserved pre-LOS frames.',
        sensors: ['CDH-CPU-B', 'NVM-BUF-STAT']
      }
    ]
  },
  'VANGUARD-X4': {
    id: 'VANGUARD-X4',
    name: 'VANGUARD-X4 Lunar Polar Scout',
    orbit: 'LLO — 100 km Polar Orbit',
    missionDuration: '189d 06h 44m',
    status: 'DEGRADED / SAFE MODE',
    overallHealth: 76,
    summaryMetrics: {
      batteryPercentage: 61,
      batteryStatus: '61% (Discharging)',
      batteryVoltage: '27.4V (Nominal)',
      internalTemp: 34,
      tempStatus: '34°C (Nominal)',
      communication: 'Degraded (Low Rate)',
      commSignal: '-114 dBm (S-Band Backup)',
      solarOutput: 'Nominal (96%)',
      fuelPressure: '142 PSI (Low Margin)',
      orientation: 'Nadir Lock (±0.4°)'
    },
    subsystems: [
      {
        id: 'power',
        name: 'Electrical Power System (EPS)',
        status: 'NOMINAL',
        health: 88,
        primaryReading: 'Battery 61% | Bus: 27.4V Stable',
        detail: 'Eclipse discharge profile within expected tolerances. Solar array tracking nominal.',
        sensors: ['EPS-BUS-V', 'BAT-SOC-01']
      },
      {
        id: 'thermal',
        name: 'Active Thermal Control (TCS)',
        status: 'NOMINAL',
        health: 94,
        primaryReading: 'Internal Temp: 34°C',
        detail: 'Heater zones 1–4 cycling normally during lunar shadow transit.',
        sensors: ['TCS-CORE-T1']
      },
      {
        id: 'communication',
        name: 'S/X-Band Telemetry & Comm',
        status: 'WARNING',
        health: 64,
        primaryReading: 'Status: Degraded | 2 kbps S-Band',
        detail: 'Ka-band downlink transmitter PLL unlock; fallback to omni-directional S-band beacon.',
        sensors: ['COMM-RSSI']
      },
      {
        id: 'propulsion',
        name: 'Reaction & Orbit Propulsion',
        status: 'WARNING',
        health: 68,
        primaryReading: 'Tank Pressure: 142 PSI (Drop)',
        detail: 'Minor helium pressurant regulator creep detected following orbital insertion burn #3.',
        sensors: ['PROP-TANK-P']
      },
      {
        id: 'navigation',
        name: 'Guidance, Nav & Control (GNC)',
        status: 'NOMINAL',
        health: 92,
        primaryReading: 'Nadir Lock (±0.4°)',
        detail: 'Dual star trackers and reaction wheels operating within specification.',
        sensors: ['GNC-PITCH']
      },
      {
        id: 'computer',
        name: 'Command & Data Handling (C&DH)',
        status: 'NOMINAL',
        health: 95,
        primaryReading: 'CPU Load: 41% | Nominal',
        detail: 'All telemetry frames archived cleanly.',
        sensors: ['CDH-CPU-B']
      }
    ]
  }
};
