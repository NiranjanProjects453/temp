import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine
} from 'recharts';
import { Activity, Filter, Layers } from 'lucide-react';
import { getTelemetryForMission, getTelemetrySensors } from '../services/missionService.js';

export default function Telemetry({ mission }) {
  const sensors = getTelemetrySensors();
  const [selectedSensorKey, setSelectedSensorKey] = useState('internalTemp');
  const [timeRange, setTimeRange] = useState('all');

  const chartData = getTelemetryForMission(mission.id, timeRange);
  const activeSensor = sensors.find((s) => s.key === selectedSensorKey) || sensors[0];

  return (
    <div className="space-y-6">
      {/* Header & Time Filter Controls */}
      <div className="bg-space-900 border border-slate-800 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <Activity className="w-4 h-4" /> Black-Box Telemetry Stream — {mission.id}
          </div>
          <h2 className="text-xl font-bold text-white mt-1">
            Sensor Time-Series &amp; Anomaly Waveform Analysis
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Hover over any timestamp to inspect exact decoded packet values prior to Loss of Signal.
          </p>
        </div>

        {/* Time-Range Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5 text-cyan-400" /> Window:
          </span>
          {[
            { id: 'all', label: 'Full Replay (13:55–14:10)' },
            { id: 'pre', label: 'Pre-Anomaly (13:55–14:00)' },
            { id: 'incident', label: 'Incident Cascade (14:02–14:10)' }
          ].map((range) => (
            <button
              key={range.id}
              onClick={() => setTimeRange(range.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                timeRange === range.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-semibold'
                  : 'bg-space-950 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sensor Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {sensors.map((sensor) => {
          const isSelected = sensor.key === selectedSensorKey;
          return (
            <button
              key={sensor.key}
              onClick={() => setSelectedSensorKey(sensor.key)}
              className={`text-left p-4 rounded-xl border transition-all bg-space-900 ${
                isSelected
                  ? 'border-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.14)]'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">{sensor.label}</span>
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: sensor.color }}
                />
              </div>
              <div className="text-base font-mono font-bold text-white mt-1.5">
                {mission.id === 'ORION-07'
                  ? sensor.currentDisplay
                  : `${chartData[chartData.length - 1]?.[sensor.key]} ${sensor.unit}`}
              </div>
              <div className="text-[11px] font-mono text-slate-500 mt-1">
                Nominal Envelope: {sensor.nominalRange}
              </div>
            </button>
          );
        })}
      </div>

      {/* Primary Interactive Sensor Chart */}
      <div className="bg-space-900 border border-slate-800 rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-white font-semibold">
              {activeSensor.label} ({activeSensor.unit}) — Time Series
            </h3>
            <p className="text-xs font-mono text-slate-400">
              Nominal Range: {activeSensor.nominalRange} | Alert Threshold: {activeSensor.threshold} {activeSensor.unit}
            </p>
          </div>
          <span className="px-2.5 py-1 rounded bg-space-950 border border-slate-800 text-xs font-mono text-cyan-300">
            Sampling: 1 Frame / Telemetry Interval
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="sensorFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={activeSensor.color} stopOpacity={0.35} />
                  <stop offset="95%" stopColor={activeSensor.color} stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis
                dataKey="time"
                stroke="#94a3b8"
                tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'monospace' }}
              />
              <YAxis
                domain={activeSensor.domain}
                stroke="#94a3b8"
                tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'monospace' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#080e1a',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  fontFamily: 'monospace',
                  fontSize: '12px'
                }}
                formatter={(value) => [`${value} ${activeSensor.unit}`, activeSensor.label]}
                labelFormatter={(label) => `Timestamp: ${label} UTC`}
              />
              <ReferenceLine
                y={activeSensor.threshold}
                stroke="#f97316"
                strokeDasharray="5 5"
                label={{
                  value: `Threshold (${activeSensor.threshold}${activeSensor.unit})`,
                  fill: '#fb923c',
                  fontSize: 11,
                  position: 'insideTopLeft'
                }}
              />
              <Area
                type="monotone"
                dataKey={activeSensor.key}
                stroke={activeSensor.color}
                strokeWidth={2.5}
                fill="url(#sensorFill)"
                activeDot={{ r: 6, stroke: '#ffffff', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Multi-Channel Correlation Chart (Thermal vs Voltage vs Solar) */}
      <div className="bg-space-900 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-mono uppercase tracking-wider text-white font-semibold">
            Multi-Channel Cascade Correlation (Temperature vs. Solar Output vs. Battery %)
          </h3>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis
                dataKey="time"
                stroke="#94a3b8"
                tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'monospace' }}
              />
              <YAxis
                stroke="#94a3b8"
                tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'monospace' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#080e1a',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  fontFamily: 'monospace',
                  fontSize: '12px'
                }}
              />
              <Line
                type="monotone"
                dataKey="internalTemp"
                name="Internal Temp (°C)"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="solarOutput"
                name="Solar Output (%)"
                stroke="#eab308"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="batteryPercentage"
                name="Battery Charge (%)"
                stroke="#22d3ee"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Decoded Telemetry Frame Table */}
      <div className="bg-space-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-semibold">
            Raw Decoded Black-Box Telemetry Frames
          </h3>
          <span className="text-[11px] font-mono text-slate-400">
            Showing {chartData.length} archived frames
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-xs">
            <thead>
              <tr className="bg-space-950 text-slate-400 border-b border-slate-800">
                <th className="py-2.5 px-4">UTC TIME</th>
                <th className="py-2.5 px-4">TEMP (°C)</th>
                <th className="py-2.5 px-4">BUS VOLT (V)</th>
                <th className="py-2.5 px-4">BATTERY (%)</th>
                <th className="py-2.5 px-4">SOLAR (%)</th>
                <th className="py-2.5 px-4">SIGNAL (dBm)</th>
                <th className="py-2.5 px-4">FUEL (PSI)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {chartData.map((row) => (
                <tr key={row.time} className="hover:bg-space-850/60">
                  <td className="py-2.5 px-4 text-cyan-300 font-semibold">{row.time}</td>
                  <td className={`py-2.5 px-4 ${row.internalTemp > 55 ? 'text-red-400 font-bold' : 'text-slate-200'}`}>
                    {row.internalTemp}°C
                  </td>
                  <td className={`py-2.5 px-4 ${Math.abs(row.batteryVoltage - 28) > 1.5 ? 'text-orange-400 font-bold' : 'text-slate-200'}`}>
                    {row.batteryVoltage}V
                  </td>
                  <td className="py-2.5 px-4 text-slate-200">{row.batteryPercentage}%</td>
                  <td className={`py-2.5 px-4 ${row.solarOutput < 75 ? 'text-amber-400' : 'text-slate-200'}`}>
                    {row.solarOutput}%
                  </td>
                  <td className={`py-2.5 px-4 ${row.commSignal < -115 ? 'text-red-400 font-bold' : 'text-slate-200'}`}>
                    {row.commSignal} dBm
                  </td>
                  <td className="py-2.5 px-4 text-slate-300">{row.fuelPressure} PSI</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
