export function getStatusBadgeStyle(status) {
  const normalized = (status || '').toUpperCase();
  if (normalized.includes('CRITICAL') || normalized.includes('OFFLINE') || normalized.includes('LOSS')) {
    return 'bg-red-500/15 text-red-400 border-red-500/40';
  }
  if (normalized.includes('WARNING') || normalized.includes('HIGH') || normalized.includes('DEGRADED') || normalized.includes('UNSTABLE')) {
    return 'bg-orange-500/15 text-orange-400 border-orange-500/40';
  }
  if (normalized.includes('MEDIUM')) {
    return 'bg-amber-500/15 text-amber-300 border-amber-500/40';
  }
  return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40';
}

export function getHealthBarColor(health) {
  if (health < 40) return 'bg-red-500';
  if (health < 75) return 'bg-orange-500';
  return 'bg-cyan-400';
}

export function evaluateSimulatedScenario({ temperature, batteryVoltage, powerOutput, commStrength }) {
  let healthScore = 100;
  const alerts = [];

  // Temperature impact (nominal 18-45°C, critical > 75°C)
  if (temperature > 80) {
    healthScore -= 38;
    alerts.push({
      level: 'CRITICAL',
      system: 'Thermal & Comm TWTA',
      message: `Core temperature (${temperature}°C) exceeds 85°C TWTA survival threshold — forced transmitter thermal shutdown.`
    });
  } else if (temperature > 55) {
    healthScore -= 18;
    alerts.push({
      level: 'WARNING',
      system: 'Active Thermal Control',
      message: `Elevated chassis temperature (${temperature}°C) induces semiconductor drift in shunt regulators.`
    });
  } else if (temperature < 10) {
    healthScore -= 15;
    alerts.push({
      level: 'WARNING',
      system: 'Propulsion & Battery',
      message: `Low thermal state (${temperature}°C) risks hydrazine line freezing and battery capacity loss.`
    });
  }

  // Voltage instability (nominal 27.5 - 28.5V)
  const voltageDeviation = Math.abs(batteryVoltage - 28.0);
  if (voltageDeviation > 3.0) {
    healthScore -= 24;
    alerts.push({
      level: 'CRITICAL',
      system: 'Electrical Power Bus',
      message: `Bus voltage (${batteryVoltage.toFixed(1)}V) outside 25V–31V avionics tolerance — brownout/over-voltage resets imminent.`
    });
  } else if (voltageDeviation > 1.2) {
    healthScore -= 10;
    alerts.push({
      level: 'WARNING',
      system: 'Electrical Power Bus',
      message: `Minor bus voltage deviation (${batteryVoltage.toFixed(1)}V) causing non-critical sensor ripple.`
    });
  }

  // Solar / Power Output (nominal > 80%)
  if (powerOutput < 45) {
    healthScore -= 20;
    alerts.push({
      level: 'HIGH',
      system: 'Solar Array & Load Shedding',
      message: `Power generation at ${powerOutput}% forces battery discharge and non-essential payload shedding.`
    });
  } else if (powerOutput < 75) {
    healthScore -= 8;
    alerts.push({
      level: 'WARNING',
      system: 'Solar Array',
      message: `Reduced solar margin (${powerOutput}%) limits heater duty cycles.`
    });
  }

  // Communication Signal Strength (nominal > -100 dBm, LOS < -130 dBm)
  let predictedCommState = 'ONLINE (NOMINAL)';
  if (commStrength <= -130 || temperature >= 86) {
    healthScore -= 18;
    predictedCommState = 'OFFLINE (LOSS OF SIGNAL)';
    alerts.push({
      level: 'CRITICAL',
      system: 'Telemetry & Command Link',
      message: `Downlink (${commStrength} dBm / Temp ${temperature}°C) below ground-station lock floor — spacecraft unreachable.`
    });
  } else if (commStrength <= -110) {
    healthScore -= 8;
    predictedCommState = 'DEGRADED (LOW BITRATE)';
    alerts.push({
      level: 'WARNING',
      system: 'Telemetry & Command Link',
      message: `Weak carrier (${commStrength} dBm) restricts telemetry to low-rate engineering frames.`
    });
  }

  const clampedHealth = Math.max(5, Math.min(100, Math.round(healthScore)));

  let overallCondition = 'NOMINAL FLIGHT OPERATIONS';
  if (clampedHealth < 45) {
    overallCondition = 'CRITICAL / SAFE-HOLD & LOS RISK';
  } else if (clampedHealth < 75) {
    overallCondition = 'DEGRADED / CONTINGENCY MODE';
  }

  return {
    healthScore: clampedHealth,
    overallCondition,
    predictedCommState,
    alerts: alerts.length > 0 ? alerts : [
      {
        level: 'NOMINAL',
        system: 'All Subsystems',
        message: 'Simulated parameters fall within nominal flight envelopes. Continuous telemetry link sustained.'
      }
    ]
  };
}
