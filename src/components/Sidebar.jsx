import React from 'react';
import {
  LayoutDashboard,
  Activity,
  FileSearch,
  Clock,
  Sliders,
  FileText,
  Satellite,
  ShieldAlert
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Mission Overview', sub: 'Spacecraft & Subsystems', icon: LayoutDashboard },
  { id: 'telemetry', label: 'Telemetry Monitor', sub: 'Sensor Time-Series', icon: Activity },
  { id: 'investigation', label: 'Incident Investigation', sub: 'Anomalies & Hypotheses', icon: FileSearch },
  { id: 'timeline', label: 'Failure Timeline', sub: '14:02 – 14:10 Sequence', icon: Clock },
  { id: 'simulator', label: 'Scenario Simulator', sub: 'What-If Modeling', icon: Sliders },
  { id: 'report', label: 'Investigation Report', sub: 'Dossier & Print Export', icon: FileText }
];

export default function Sidebar({ activePage, onSelectPage, missions, selectedMissionId, onSelectMission }) {
  return (
    <aside className="no-print w-full lg:w-72 bg-space-900 border-b lg:border-b-0 lg:border-r border-slate-800/90 flex flex-col shrink-0">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800/90">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.15)]">
            <Satellite className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider text-white uppercase font-mono">
              SPACECRAFT FORENSICS
            </h1>
            <p className="text-[11px] text-cyan-400 font-mono tracking-wide">
              THE BLACK BOX INVESTIGATOR
            </p>
          </div>
        </div>

        {/* Mission Selector */}
        <div className="mt-4">
          <label htmlFor="mission-select" className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1.5">
            Active Black-Box Dossier
          </label>
          <select
            id="mission-select"
            value={selectedMissionId}
            onChange={(e) => onSelectMission(e.target.value)}
            className="w-full bg-space-950 border border-slate-700 hover:border-cyan-500/60 focus:border-cyan-400 focus:outline-none rounded-md px-3 py-2 text-xs font-mono text-slate-100 transition-colors cursor-pointer"
          >
            {missions.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} — {m.status.split('/')[0].trim()}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-3 flex-1 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectPage(item.id)}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-all flex items-center gap-3 ${
                isActive
                  ? 'bg-cyan-500/15 border-cyan-400/50 text-white shadow-[inset_0_0_12px_rgba(34,211,238,0.12)]'
                  : 'bg-transparent border-transparent text-slate-400 hover:bg-space-850 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">{item.label}</div>
                <div className="text-[10px] font-mono text-slate-500 truncate hidden sm:block">
                  {item.sub}
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Footer Disclaimer */}
      <div className="hidden lg:block p-4 m-3 rounded-lg bg-space-950/90 border border-slate-800 text-[11px] text-slate-400">
        <div className="flex items-center gap-1.5 text-orange-400 font-mono font-semibold mb-1">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>PROTOTYPE NOTICE</span>
        </div>
        <p className="leading-relaxed text-slate-400">
          All sensor values, anomalies, and confidence scores are simulated locally for aerospace engineering training.
        </p>
      </div>
    </aside>
  );
}