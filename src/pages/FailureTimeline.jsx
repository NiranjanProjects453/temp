import React, { useState } from 'react';
import { Clock, AlertTriangle, Radio, Cpu, ArrowRight } from 'lucide-react';
import { getTimelineForMission } from '../services/missionService.js';
import { getStatusBadgeStyle } from '../utils/formatters.js';

export default function FailureTimeline({ mission }) {
  const events = getTimelineForMission(mission.id);
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id);

  const activeEvent = events.find((e) => e.id === selectedEventId) || events[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-space-900 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
          <Clock className="w-4 h-4" /> Chronological Sequence Reconstruction — {mission.id}
        </div>
        <h2 className="text-xl font-bold text-white mt-1">
          Interactive Malfunction Cascade Timeline
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Click any timestamp node along the black-box sequence to inspect subsystem state vectors at that exact moment.
        </p>
      </div>

      {/* Horizontal Step Bar */}
      <div className="bg-space-900 border border-slate-800 rounded-xl p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {events.map((evt, index) => {
            const isSelected = evt.id === activeEvent.id;
            return (
              <button
                key={evt.id}
                onClick={() => setSelectedEventId(evt.id)}
                className={`text-left p-4 rounded-xl border transition-all relative ${
                  isSelected
                    ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.15)]'
                    : 'bg-space-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-mono font-bold text-cyan-300">{evt.time}</span>
                  <span className={`px-2 py-0.5 rounded border text-[10px] font-mono font-semibold ${getStatusBadgeStyle(evt.severity)}`}>
                    {evt.severity}
                  </span>
                </div>
                <div className="text-xs font-bold text-white mt-2">{evt.title}</div>
                <div className="text-[11px] font-mono text-slate-400 mt-1">{evt.subsystem}</div>
                {index < events.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-slate-600 absolute -right-2.5 top-1/2 -translate-y-1/2 z-10" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Event Reconstruction Panel */}
      {activeEvent && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-space-900 border border-slate-800 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono text-cyan-400">{activeEvent.utc}</span>
                <h3 className="text-lg font-bold text-white mt-0.5">
                  {activeEvent.time} — {activeEvent.title}
                </h3>
              </div>
              <span className={`px-2.5 py-1 rounded border text-xs font-mono font-bold ${getStatusBadgeStyle(activeEvent.severity)}`}>
                {activeEvent.severity}
              </span>
            </div>

            <div className="p-4 rounded-lg bg-space-950 border border-slate-800">
              <div className="text-xs font-mono uppercase text-amber-400 font-semibold mb-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> Event Summary
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{activeEvent.shortDesc}</p>
            </div>

            <div>
              <div className="text-xs font-mono uppercase text-cyan-400 font-semibold mb-1.5 flex items-center gap-1.5">
                <Cpu className="w-4 h-4" /> Black-Box Engineering Log Analysis
              </div>
              <p className="text-xs text-slate-300 leading-relaxed bg-space-950/70 p-4 rounded-lg border border-slate-800/80">
                {activeEvent.technicalDetail}
              </p>
            </div>
          </div>

          {/* State Vector Snapshot at Selected Timestamp */}
          <div className="bg-space-900 border border-slate-800 rounded-xl p-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold pb-3 border-b border-slate-800">
              <Radio className="w-4 h-4" /> Spacecraft State @ {activeEvent.time}
            </div>

            <div className="mt-4 space-y-3 font-mono text-xs">
              <div className="p-3 rounded-lg bg-space-950 border border-slate-800 flex justify-between">
                <span className="text-slate-400">Internal Temp</span>
                <span className="text-red-400 font-bold">{activeEvent.telemetrySnapshot.temp}</span>
              </div>
              <div className="p-3 rounded-lg bg-space-950 border border-slate-800 flex justify-between">
                <span className="text-slate-400">Bus Voltage</span>
                <span className="text-orange-400 font-bold">{activeEvent.telemetrySnapshot.voltage}</span>
              </div>
              <div className="p-3 rounded-lg bg-space-950 border border-slate-800 flex justify-between">
                <span className="text-slate-400">Battery SOC</span>
                <span className="text-cyan-300 font-bold">{activeEvent.telemetrySnapshot.battery}</span>
              </div>
              <div className="p-3 rounded-lg bg-space-950 border border-slate-800 flex justify-between">
                <span className="text-slate-400">Solar Output</span>
                <span className="text-amber-300 font-bold">{activeEvent.telemetrySnapshot.solar}</span>
              </div>
              <div className="p-3 rounded-lg bg-space-950 border border-slate-800 flex justify-between">
                <span className="text-slate-400">Comm Link</span>
                <span className="text-slate-100 font-bold">{activeEvent.telemetrySnapshot.comm}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
