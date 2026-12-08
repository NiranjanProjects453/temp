export const TELEMETRY_SENSORS = [
  {
    key: 'internalTemp',
    label: 'Internal Temperature',
    unit: '°C',
    color: '#ef4444',
    nominalRange: '18°C – 45°C',
    currentDisplay: '87°C (CRITICAL)',
    domain: [15, 100],
    threshold: 55
  },
  {
    key: 'batteryVoltage',
    label: 'Battery Bus Voltage',
    unit: 'V',
    color: '#f97316',
    nominalRange: '27.5V – 28.5V',
    currentDisplay: 'Unstable (24.1V–31.8V)',
    domain: [20, 35],
    threshold: 29.5
  },
  {
    key: 'batteryPercentage',
    label: 'Battery State of Charge',
    unit: '%',
    color: '#22d3ee',
    nominalRange: '80% – 100%',
    currentDisplay: '94%',
    domain: [50, 100],
    threshold: 70
  },
  {
    key: 'solarOutput',
    label: 'Solar Panel Output',
    unit: '%',
    color: '#eab308',
    nominalRange: '90% – 100%',
    currentDisplay: 'Reduced (38%)',
    domain: [0, 105],
    threshold: 75
  },
  {
    key: 'commSignal',
    label: 'Comm Signal Strength',
    unit: 'dBm',
    color: '#3b82f6',
    nominalRange: '-85 to -95 dBm',
    currentDisplay: 'Offline (-142 dBm)',
    domain: [-150, -70],
    threshold: -115
  },
  {
    key: 'fuelPressure',
    label: 'Fuel Tank Pressure',
    unit: 'PSI',
    color: '#10b981',
    nominalRange: '210 – 225 PSI',
    currentDisplay: '218 PSI',
    domain: [180, 240],
    threshold: 230
  }
];

export const TELEMETRY_DATA = {
  'ORION-07': [
    { time: '13:55', window: 'pre', internalTemp: 31, batteryVoltage: 28.1, batteryPercentage: 98, solarOutput: 97, commSignal: -88, fuelPressure: 218, orientationDrift: 0.2 },
    { time: '13:58', window: 'pre', internalTemp: 32, batteryVoltage: 28.0, batteryPercentage: 98, solarOutput: 96, commSignal: -89, fuelPressure: 218, orientationDrift: 0.3 },
    { time: '14:00', window: 'pre', internalTemp: 33, batteryVoltage: 28.1, batteryPercentage: 97, solarOutput: 96, commSignal: -88, fuelPressure: 218, orientationDrift: 0.3 },
    { time: '14:02', window: 'incident', internalTemp: 49, batteryVoltage: 27.9, batteryPercentage: 97, solarOutput: 94, commSignal: -90, fuelPressure: 219, orientationDrift: 1.1 },
    { time: '14:04', window: 'incident', internalTemp: 61, batteryVoltage: 26.8, batteryPercentage: 96, solarOutput: 79, commSignal: -94, fuelPressure: 219, orientationDrift: 3.4 },
    { time: '14:05', window: 'incident', internalTemp: 68, batteryVoltage: 24.4, batteryPercentage: 96, solarOutput: 62, commSignal: -99, fuelPressure: 218, orientationDrift: 5.8 },
    { time: '14:06', window: 'incident', internalTemp: 73, batteryVoltage: 31.6, batteryPercentage: 95, solarOutput: 54, commSignal: -105, fuelPressure: 218, orientationDrift: 8.1 },
    { time: '14:08', window: 'incident', internalTemp: 81, batteryVoltage: 24.9, batteryPercentage: 95, solarOutput: 44, commSignal: -124, fuelPressure: 218, orientationDrift: 11.6 },
    { time: '14:09', window: 'incident', internalTemp: 85, batteryVoltage: 30.9, batteryPercentage: 94, solarOutput: 40, commSignal: -135, fuelPressure: 218, orientationDrift: 13.4 },
    { time: '14:10', window: 'incident', internalTemp: 87, batteryVoltage: 24.1, batteryPercentage: 94, solarOutput: 38, commSignal: -142, fuelPressure: 218, orientationDrift: 14.2 }
  ],
  'VANGUARD-X4': [
    { time: '13:55', window: 'pre', internalTemp: 31, batteryVoltage: 27.8, batteryPercentage: 74, solarOutput: 96, commSignal: -92, fuelPressure: 158, orientationDrift: 0.2 },
    { time: '14:00', window: 'pre', internalTemp: 32, batteryVoltage: 27.6, batteryPercentage: 70, solarOutput: 96, commSignal: -94, fuelPressure: 151, orientationDrift: 0.3 },
    { time: '14:05', window: 'incident', internalTemp: 33, batteryVoltage: 27.5, batteryPercentage: 65, solarOutput: 96, commSignal: -112, fuelPressure: 144, orientationDrift: 0.4 },
    { time: '14:10', window: 'incident', internalTemp: 34, batteryVoltage: 27.4, batteryPercentage: 61, solarOutput: 96, commSignal: -114, fuelPressure: 142, orientationDrift: 0.4 }
  ]
};
