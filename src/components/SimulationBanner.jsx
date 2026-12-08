import React from 'react';
import { Radio, AlertTriangle } from 'lucide-react';

export default function SimulationBanner({ missionId }) {
  return (
    <div className="no-print bg-cyan-950/40 border-b border-cyan-500/25 px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
      <div className="flex items-center gap-2 text-cyan-300">
        <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
        <span className="font-semibold tracking-wider uppercase">SIMULATED TELEMETRY ENVIRONMENT</span>
        <span className="text-slate-400 hidden sm:inline">|</span>
        <span className="text-slate-300 hidden sm:inline">
          Fictional Black-Box Dataset ({missionId}) — Not Live Flight Hardware
        </span>
      </div>
      <div className="flex items-center gap-1.5 text-amber-400">
        <AlertTriangle className="w-3.5 h-3.5" />
        <span>OFFLINE FORENSIC WORKSTATION</span>
      </div>
    </div>
  );
}
