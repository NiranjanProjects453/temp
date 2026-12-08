export const INCIDENT_ANOMALIES = {
  'ORION-07': [
    {
      id: 'ANOM-01',
      code: 'TCS-OVERTEMP-87C',
      title: 'Runaway Avionics Bay Thermal Spike',
      severity: 'CRITICAL',
      detectedAt: '14:02 UTC',
      reading: '87°C (Nominal: 18°C–45°C)',
      component: 'Active Thermal Control / Radiator Loop-A',
      description: 'Internal core temperature rose +54°C in 8 minutes after primary radiator heat-rejection delta-T dropped to near zero.'
    },
    {
      id: 'ANOM-02',
      code: 'EPS-BUS-RIPPLE',
      title: 'Severe Main Bus Voltage Instability & Solar Drop',
      severity: 'HIGH',
      detectedAt: '14:05 UTC',
      reading: '24.1V – 31.8V Oscillation | Solar: 38%',
      component: 'EPS Shunt Regulator & Solar Wing-B Drive',
      description: 'Battery remained at 94% SOC while bus voltage oscillated violently and solar panel Wing-B output fell from 96% to 38%.'
    },
    {
      id: 'ANOM-03',
      code: 'COMM-TWTA-LOS',
      title: 'X-Band Downlink Degradation & Total Loss of Signal',
      severity: 'CRITICAL',
      detectedAt: '14:08 UTC → 14:10 UTC',
      reading: '-142 dBm (Offline)',
      component: 'X-Band TWTA & High-Gain Antenna Gimbal',
      description: 'Signal degraded rapidly at 14:08 UTC as attitude drifted +14.2° and TWTA thermal cutoff tripped at 14:10 UTC.'
    }
  ],
  'VANGUARD-X4': [
    {
      id: 'ANOM-VX-01',
      code: 'COMM-KA-UNLOCK',
      title: 'Ka-Band Transponder Phase-Lock Loss',
      severity: 'MEDIUM',
      detectedAt: '14:04 UTC',
      reading: '-114 dBm (S-Band Fallback)',
      component: 'Ka-Band High-Rate Transponder',
      description: 'Primary high-speed downlink lost lock; spacecraft automatically switched to low-rate S-band omni antenna.'
    }
  ]
};

export const TIMELINE_EVENTS = {
  'ORION-07': [
    {
      id: 'EVT-1',
      time: '14:02',
      utc: '14:02:14 UTC',
      title: 'Unexpected Temperature Increase',
      severity: 'WARNING',
      subsystem: 'Thermal Control (TCS)',
      shortDesc: 'Internal avionics temperature surged from 33°C to 49°C (+16°C in 120 seconds).',
      technicalDetail: 'Telemetry frame #88412 indicates radiator Loop-A fluid flow rate dropped by 84%, causing immediate heat retention inside the main equipment bay. Passive thermal louvers commanded 100% open.',
      telemetrySnapshot: {
        temp: '49°C',
        voltage: '27.9V',
        battery: '97%',
        solar: '94%',
        comm: '-90 dBm (Online)'
      }
    },
    {
      id: 'EVT-2',
      time: '14:05',
      utc: '14:05:03 UTC',
      title: 'Power Instability Detected',
      severity: 'HIGH',
      subsystem: 'Electrical Power (EPS)',
      shortDesc: 'Main bus voltage began swinging between 24.4V and 31.6V; solar output fell to 62%.',
      technicalDetail: 'Elevated bay temperature induced thermal drift in the Sequential Shunt Unit (SSU) MOSFET bank. Solar array Wing-B drive stalled off-sun-angle, reducing array power generation while battery state-of-charge remained high at 96%.',
      telemetrySnapshot: {
        temp: '68°C',
        voltage: '24.4V / 31.6V',
        battery: '96%',
        solar: '62%',
        comm: '-99 dBm (Online)'
      }
    },
    {
      id: 'EVT-3',
      time: '14:08',
      utc: '14:08:41 UTC',
      title: 'Communication Signal Degraded',
      severity: 'HIGH',
      subsystem: 'Telemetry & Comm (TT&C)',
      shortDesc: 'Downlink RSSI dropped from -99 dBm to -124 dBm with high packet bit-error rate.',
      technicalDetail: 'Star tracker #1 experienced thermal dark-current saturation, causing attitude drift to +11.6° pitch. High-gain antenna gimbal could no longer maintain Earth-pointing lock during voltage brownouts.',
      telemetrySnapshot: {
        temp: '81°C',
        voltage: '24.9V (Unstable)',
        battery: '95%',
        solar: '44%',
        comm: '-124 dBm (Degraded)'
      }
    },
    {
      id: 'EVT-4',
      time: '14:10',
      utc: '14:10:00 UTC',
      title: 'Communication Lost',
      severity: 'CRITICAL',
      subsystem: 'Spacecraft-Wide / Black Box Lock',
      shortDesc: 'Complete Loss of Signal (LOS) at 87°C internal temperature; final black-box frame cached.',
      technicalDetail: 'Internal temperature reached 87°C, triggering hardware over-temperature protection on the X-Band TWTA amplifier and placing C&DH into autonomous Safe-Hold mode. Last valid telemetry buffer stored before carrier drop.',
      telemetrySnapshot: {
        temp: '87°C',
        voltage: '24.1V (Unstable)',
        battery: '94%',
        solar: '38%',
        comm: 'Offline (-142 dBm)'
      }
    }
  ],
  'VANGUARD-X4': [
    {
      id: 'EVT-VX-1',
      time: '14:02',
      utc: '14:02:00 UTC',
      title: 'Nominal Orbital Telemetry Check',
      severity: 'NOMINAL',
      subsystem: 'C&DH',
      shortDesc: 'Routine housekeeping packet confirmed 32°C internal temp and 27.6V bus.',
      technicalDetail: 'All systems nominal prior to lunar farside emergence.',
      telemetrySnapshot: {
        temp: '32°C',
        voltage: '27.6V',
        battery: '70%',
        solar: '96%',
        comm: '-94 dBm (Online)'
      }
    },
    {
      id: 'EVT-VX-2',
      time: '14:05',
      utc: '14:05:19 UTC',
      title: 'Ka-Band Downlink Degradation',
      severity: 'WARNING',
      subsystem: 'Communication',
      shortDesc: 'Primary Ka-band lock lost; switched to S-band backup at -112 dBm.',
      technicalDetail: 'Oscillator phase noise exceeded lock threshold; autonomous fallback preserved telemetry continuity.',
      telemetrySnapshot: {
        temp: '33°C',
        voltage: '27.5V',
        battery: '65%',
        solar: '96%',
        comm: '-112 dBm (Degraded)'
      }
    }
  ]
};
