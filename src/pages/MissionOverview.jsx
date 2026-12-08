import React, { useState } from 'react';
import {
  BatteryCharging,
  Thermometer,
  WifiOff,
  Sun,
  Gauge,
  Compass,
  Clock,
  ShieldAlert,
  Cpu
} from 'lucide-react';
import SpacecraftDiagram from '../components/SpacecraftDiagram.jsx';
import { getStatusBadgeStyle, getHealthBarColor } from '../utils/formatters.js';

export default function MissionOverview({ mission, onNavigate }) {
  const [selectedSubId, setSelectedSubId] = useState('thermal');
  const activeSubsystem =
    mission.subsystems.find((s) => s.id === selectedSubId) || mission.subsystems[0];

  const m = mission.summaryMetrics;

  return (
    <div className="space-y-6">
      {/* Top Mission Identity Header */}
      <div className="bg-space-900 border border-slate-800 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-mono text-xs font-bold">
              MISSION ID: {mission.id}
            </span>
            <span className={`px-2.5 py-0.5 rounded border font-mono text-xs font-bold ${getStatusBadgeStyle(mission.status)}`}>
              {mission.status}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-2">{mission.name}</h2>
          <p className="text-xs font-mono text-slate-400 mt-1">
            ORBITAL REGIME: {mission.orbit}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 bg-space-950 border border-slate-800 rounded-lg p-3.5">
          <div>
            <div className="text-[10px] font-mono uppercase text-slate-400 flex items-center gap-1">
              <Clock className="w-3 h-3 text-cyan-400" /> Mission Elapsed Time
            </div>
            <div className="text-sm font-mono font-bold text-slate-100 mt-0.5">
              {mission.missionDuration}
            </div>
          </div>
          <div className="h-8 w-px bg-slate-800"></div>
          <div>
            <div className="text-[10px] font-mono uppercase text-slate-400">Overall Health Index</div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`text-lg font-mono font-bold ${mission.overallHealth < 50 ? 'text-red-400' : 'text-cyan-400'}`}>
                {mission.overallHealth}%
              </span>
              <div className="w-20 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getHealthBarColor(mission.overallHealth)}`}
                  style={{ width: `${mission.overallHealth}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Telemetry KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-space-900 border border-red-500/35 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>INTERNAL TEMPERATURE</span>
            <Thermometer className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-mono font-bold text-red-400 mt-2">
            {m.internalTemp}°C
          </div>
          <div className="text-xs text-red-300/90 mt-1 font-mono">{m.tempStatus}</div>
        </div>

        <div className="bg-space-900 border border-orange-500/35 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>BATTERY &amp; BUS VOLTAGE</span>
            <BatteryCharging className="w-4 h-4 text-orange-400" />
          </div>
          <div className="text-2xl font-mono font-bold text-cyan-300 mt-2">
            {m.batteryPercentage}%
          </div>
          <div className="text-xs text-orange-300 mt-1 font-mono">Voltage: {m.batteryVoltage}</div>
        </div>

        <div className="bg-space-900 border border-red-500/35 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>COMMUNICATION LINK</span>
            <WifiOff className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-mono font-bold text-red-400 mt-2 uppercase">
            {m.communication}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">{m.commSignal}</div>
        </div>

        <div className="bg-space-900 border border-amber-500/30 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>SOLAR PANEL OUTPUT</span>
            <Sun className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-mono font-bold text-amber-300 mt-2">
            {m.solarOutput}
          </div>
          <div className="text-xs text-slate-400 mt-1 font-mono">Fuel: {m.fuelPressure}</div>
        </div>
      </div>

      {/* Interactive Spacecraft Schematic + Inspector Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <SpacecraftDiagram
            subsystems={mission.subsystems}
            selectedSubsystemId={selectedSubId}
            onSelectSubsystem={setSelectedSubId}
          />
        </div>

        {/* Selected Module Diagnostic Card */}
        <div className="bg-space-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                <Cpu className="w-4 h-4" /> Module Inspector
              </span>
              <span className={`px-2 py-0.5 rounded border text-[11px] font-mono font-semibold ${getStatusBadgeStyle(activeSubsystem.status)}`}>
                {activeSubsystem.status}
              </span>
            </div>

            <h3 className="text-base font-bold text-white mt-4">{activeSubsystem.name}</h3>
            <p className="text-xs font-mono text-cyan-300 mt-1">{activeSubsystem.primaryReading}</p>

            <div className="mt-4">
              <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                <span>Subsystem Integrity</span>
                <span>{activeSubsystem.health}%</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${getHealthBarColor(activeSubsystem.health)}`}
                  style={{ width: `${activeSubsystem.health}%` }}
                />
              </div>
            </div>

            <div className="mt-4 p-3.5 rounded-lg bg-space-950 border border-slate-800/90 text-xs text-slate-300 leading-relaxed">
              {activeSubsystem.detail}
            </div>

            <div className="mt-4">
              <div className="text-[11px] font-mono uppercase text-slate-400 mb-2">
                Linked Black-Box Channels
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeSubsystem.sensors.map((sensor) => (
                  <span
                    key={sensor}
                    className="px-2 py-1 rounded bg-slate-800/80 border border-slate-700 text-[11px] font-mono text-cyan-300"
                  >
                    {sensor}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex gap-2">
            <button
              onClick={() => onNavigate('telemetry')}
              className="flex-1 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/50 text-cyan-300 text-xs font-mono font-semibold py-2 px-3 rounded-lg transition-colors"
            >
              Inspect Telemetry →
            </button>
            <button
              onClick={() => onNavigate('investigation')}
              className="flex-1 bg-orange-500/15 hover:bg-orange-500/25 border border-orange-400/50 text-orange-300 text-xs font-mono font-semibold py-2 px-3 rounded-lg transition-colors"
            >
              View Anomalies →
            </button>
          </div>
        </div>
      </div>

      {/* All Subsystems Matrix */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-200 font-semibold flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-cyan-400" /> Spacecraft Subsystem Health Matrix
          </h3>
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-cyan-400" /> Attitude: {m.orientation}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mission.subsystems.map((sub) => {
            const isSelected = sub.id === selectedSubId;
            return (
              <button
                key={sub.id}
                onClick={() => setSelectedSubId(sub.id)}
                className={`text-left bg-space-900 border rounded-xl p-4 transition-all ${
                  isSelected
                    ? 'border-cyan-400/70 shadow-[0_0_15px_rgba(34,211,238,0.12)]'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-100">{sub.name}</span>
                  <span className={`px-2 py-0.5 rounded border text-[10px] font-mono font-semibold ${getStatusBadgeStyle(sub.status)}`}>
                    {sub.status}
                  </span>
                </div>
                <div className="text-xs font-mono text-cyan-300 mt-2">{sub.primaryReading}</div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${getHealthBarColor(sub.health)}`}
                      style={{ width: `${sub.health}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">{sub.health}%</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
