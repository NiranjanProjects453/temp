import { MISSIONS } from '../data/missions.js';
import { TELEMETRY_DATA, TELEMETRY_SENSORS } from '../data/telemetry.js';
import { INCIDENT_ANOMALIES, TIMELINE_EVENTS } from '../data/incidents.js';
import { FAILURE_HYPOTHESES } from '../data/hypotheses.js';

export function getAvailableMissions() {
  return Object.values(MISSIONS).map((m) => ({
    id: m.id,
    name: m.name,
    status: m.status,
    orbit: m.orbit
  }));
}

export function getMissionById(missionId) {
  return MISSIONS[missionId] || MISSIONS['ORION-07'];
}

export function getTelemetryForMission(missionId, timeRange = 'all') {
  const series = TELEMETRY_DATA[missionId] || TELEMETRY_DATA['ORION-07'];
  if (timeRange === 'pre') {
    return series.filter((pt) => pt.window === 'pre');
  }
  if (timeRange === 'incident') {
    return series.filter((pt) => pt.window === 'incident');
  }
  return series;
}

export function getTelemetrySensors() {
  return TELEMETRY_SENSORS;
}

export function getAnomaliesForMission(missionId) {
  return INCIDENT_ANOMALIES[missionId] || INCIDENT_ANOMALIES['ORION-07'];
}

export function getTimelineForMission(missionId) {
  return TIMELINE_EVENTS[missionId] || TIMELINE_EVENTS['ORION-07'];
}

export function getHypothesesForMission(missionId) {
  return FAILURE_HYPOTHESES[missionId] || FAILURE_HYPOTHESES['ORION-07'];
}
