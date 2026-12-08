export const FAILURE_HYPOTHESES = {
  'ORION-07': [
    {
      id: 'HYP-01',
      title: 'Primary Radiator Loop-A Pump Seizure Cascading into EPS & TWTA Shutdown',
      confidence: 84,
      status: 'PRIMARY CANDIDATE',
      affectedComponents: ['Thermal Radiator Loop-A', 'EPS Shunt Regulator', 'X-Band TWTA'],
      summary: 'A mechanical stall in Coolant Pump-A at 14:01 UTC halted heat rejection, driving internal temperature from 33°C to 87°C. Extreme heat destabilized the EPS voltage regulator and forced an automatic thermal cutoff of the X-band transmitter at 14:10 UTC.',
      supportingEvidence: [
        'Temperature rise at 14:02 UTC (+16°C in 2 min) strictly precedes power instability (14:05 UTC) and LOS (14:10 UTC).',
        'Battery state-of-charge remained healthy at 94%, proving the battery cells did not fail or short-circuit.',
        'X-band TWTA hardware thermal trip threshold is rated at 86.5°C, matching exact LOS at 87°C.'
      ],
      contradictingEvidence: [
        'Solar panel output dropped to 38%, which normally requires either array gimbal stall or shadowing—not purely internal radiator heating.'
      ]
    },
    {
      id: 'HYP-02',
      title: 'EPS Shunt Regulator Short-Circuit Inducing Ohmic Heating',
      confidence: 52,
      status: 'SECONDARY CANDIDATE',
      affectedComponents: ['Sequential Shunt Unit (SSU)', 'Solar Array Wing-B', 'Main Power Bus'],
      summary: 'A partial semiconductor failure in the solar array shunt regulator dumped excess array power as waste heat into the avionics chassis while creating 24.1V–31.8V bus oscillations.',
      supportingEvidence: [
        'Directly accounts for both the 62% drop in usable solar array output and the severe bus voltage ripple.',
        'Shunt dissipation occurs directly on the main equipment panel near temperature sensor TCS-CORE-T1.'
      ],
      contradictingEvidence: [
        'Voltage instability did not appear in telemetry until 14:05 UTC—three minutes after the 14:02 UTC thermal spike began.',
        'Total dissipated solar wattage (~1.1 kW) is insufficient alone to raise chassis temperature by +54°C in 8 minutes without a radiator fault.'
      ]
    },
    {
      id: 'HYP-03',
      title: 'Micrometeoroid Impact on Solar Wing-B & Thermal Louver Assembly',
      confidence: 29,
      status: 'LOW PROBABILITY',
      affectedComponents: ['Solar Array Wing-B', 'External Thermal Louvers', 'Attitude Control'],
      summary: 'High-velocity orbital debris impact severed a Solar Wing-B power string, imparted attitude torque (+14.2° drift), and jammed external thermal louvers closed.',
      supportingEvidence: [
        'Explains simultaneous solar output reduction (38%) and sudden attitude drift beginning after 14:02 UTC.'
      ],
      contradictingEvidence: [
        'No sudden impulse spike was recorded on IMU accelerometer channels at 14:02 UTC.',
        'Propulsion tank pressure remained completely undisturbed at 218 PSI.'
      ]
    }
  ],
  'VANGUARD-X4': [
    {
      id: 'HYP-VX-01',
      title: 'Ka-Band Local Oscillator Thermal Drift',
      confidence: 78,
      status: 'PRIMARY CANDIDATE',
      affectedComponents: ['Ka-Band Transponder', 'S-Band Backup'],
      summary: 'Phase-locked loop (PLL) lost lock during orbital day-night terminator transition.',
      supportingEvidence: [
        'Clean fallback to S-band omni antenna without bus voltage drop or processor reset.'
      ],
      contradictingEvidence: [
        'Internal bay temperature remained stable at 34°C.'
      ]
    }
  ]
};
