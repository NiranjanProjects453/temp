import React from 'react';
import { Crosshair } from 'lucide-react';

export default function SpacecraftDiagram({ subsystems, selectedSubsystemId, onSelectSubsystem }) {
  const getSubStatus = (id) => {
    const found = subsystems.find((s) => s.id === id);
    return found ? found.status : 'NOMINAL';
  };

  const getColors = (status, isSelected) => {
    const s = status.toUpperCase();
    if (s === 'CRITICAL' || s === 'OFFLINE') {
      return {
        stroke: isSelected ? '#ffffff' : '#ef4444',
        fill: isSelected ? 'rgba(239, 68, 68, 0.38)' : 'rgba(239, 68, 68, 0.18)',
        badge: '#ef4444'
      };
    }
    if (s === 'WARNING' || s === 'DEGRADED') {
      return {
        stroke: isSelected ? '#ffffff' : '#f97316',
        fill: isSelected ? 'rgba(249, 115, 22, 0.35)' : 'rgba(249, 115, 22, 0.16)',
        badge: '#f97316'
      };
    }
    return {
      stroke: isSelected ? '#ffffff' : '#22d3ee',
      fill: isSelected ? 'rgba(34, 211, 238, 0.32)' : 'rgba(34, 211, 238, 0.12)',
      badge: '#22d3ee'
    };
  };

  const powerStyle = getColors(getSubStatus('power'), selectedSubsystemId === 'power');
  const thermalStyle = getColors(getSubStatus('thermal'), selectedSubsystemId === 'thermal');
  const commStyle = getColors(getSubStatus('communication'), selectedSubsystemId === 'communication');
  const propStyle = getColors(getSubStatus('propulsion'), selectedSubsystemId === 'propulsion');
  const navStyle = getColors(getSubStatus('navigation'), selectedSubsystemId === 'navigation');
  const compStyle = getColors(getSubStatus('computer'), selectedSubsystemId === 'computer');

  return (
    <div className="bg-space-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Crosshair className="w-4 h-4 text-cyan-400" />
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-semibold">
            Interactive Spacecraft Telemetry Schematic
          </h3>
        </div>
        <span className="text-[11px] font-mono text-slate-400">Click module to inspect</span>
      </div>

      <div className="relative w-full flex items-center justify-center py-2">
        <svg
          viewBox="0 0 640 310"
          className="w-full max-w-2xl h-auto select-none"
          role="img"
          aria-label="Interactive spacecraft subsystem schematic"
        >
          {/* Background Radar Rings */}
          <circle cx="320" cy="155" r="135" fill="none" stroke="rgba(34,211,238,0.08)" strokeDasharray="4 4" />
          <circle cx="320" cy="155" r="95" fill="none" stroke="rgba(34,211,238,0.08)" />
          <line x1="20" y1="155" x2="620" y2="155" stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
          <line x1="320" y1="15" x2="320" y2="295" stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />

          {/* Solar Wing Left & Right -> POWER SYSTEM */}
          <g
            onClick={() => onSelectSubsystem('power')}
            className="cursor-pointer transition-opacity hover:opacity-90"
          >
            {/* Left Wing */}
            <rect
              x="28"
              y="112"
              width="175"
              height="86"
              rx="4"
              fill={powerStyle.fill}
              stroke={powerStyle.stroke}
              strokeWidth="2"
            />
            <line x1="86" y1="112" x2="86" y2="198" stroke={powerStyle.stroke} strokeOpacity="0.5" />
            <line x1="144" y1="112" x2="144" y2="198" stroke={powerStyle.stroke} strokeOpacity="0.5" />
            <line x1="28" y1="155" x2="203" y2="155" stroke={powerStyle.stroke} strokeOpacity="0.5" />
            <line x1="203" y1="155" x2="245" y2="155" stroke={powerStyle.stroke} strokeWidth="3" />

            {/* Right Wing */}
            <rect
              x="437"
              y="112"
              width="175"
              height="86"
              rx="4"
              fill={powerStyle.fill}
              stroke={powerStyle.stroke}
              strokeWidth="2"
            />
            <line x1="495" y1="112" x2="495" y2="198" stroke={powerStyle.stroke} strokeOpacity="0.5" />
            <line x1="553" y1="112" x2="553" y2="198" stroke={powerStyle.stroke} strokeOpacity="0.5" />
            <line x1="437" y1="155" x2="612" y2="155" stroke={powerStyle.stroke} strokeOpacity="0.5" />
            <line x1="395" y1="155" x2="437" y2="155" stroke={powerStyle.stroke} strokeWidth="3" />

            <text x="115" y="102" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
              SOLAR WING-A (EPS)
            </text>
            <text x="525" y="102" textAnchor="middle" fill={powerStyle.badge} fontSize="10" fontFamily="monospace" fontWeight="bold">
              SOLAR WING-B [{getSubStatus('power')}]
            </text>
          </g>

          {/* Main Spacecraft Bus Chassis */}
          <rect
            x="245"
            y="85"
            width="150"
            height="140"
            rx="8"
            fill="#0d1526"
            stroke="#475569"
            strokeWidth="2"
          />

          {/* High-Gain Antenna Dish (Top) -> COMMUNICATION */}
          <g
            onClick={() => onSelectSubsystem('communication')}
            className="cursor-pointer transition-opacity hover:opacity-90"
          >
            <path
              d="M 275 48 Q 320 82 365 48"
              fill={commStyle.fill}
              stroke={commStyle.stroke}
              strokeWidth="2.5"
            />
            <line x1="320" y1="65" x2="320" y2="85" stroke={commStyle.stroke} strokeWidth="3" />
            <line x1="320" y1="36" x2="320" y2="62" stroke={commStyle.stroke} strokeWidth="2" />
            <circle cx="320" cy="34" r="4" fill={commStyle.badge} />
            <text x="320" y="22" textAnchor="middle" fill={commStyle.badge} fontSize="10" fontFamily="monospace" fontWeight="bold">
              HGA / X-BAND [{getSubStatus('communication')}]
            </text>
          </g>

          {/* Thermal Radiator & Core Bay (Upper Bus) -> THERMAL */}
          <g
            onClick={() => onSelectSubsystem('thermal')}
            className="cursor-pointer transition-opacity hover:opacity-90"
          >
            <rect
              x="257"
              y="96"
              width="126"
              height="38"
              rx="4"
              fill={thermalStyle.fill}
              stroke={thermalStyle.stroke}
              strokeWidth="2"
            />
            <text x="320" y="113" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">
              THERMAL LOOP-A
            </text>
            <text x="320" y="126" textAnchor="middle" fill={thermalStyle.badge} fontSize="9" fontFamily="monospace">
              [{getSubStatus('thermal')}]
            </text>
          </g>

          {/* C&DH Avionics Core (Middle Left) -> COMPUTER */}
          <g
            onClick={() => onSelectSubsystem('computer')}
            className="cursor-pointer transition-opacity hover:opacity-90"
          >
            <rect
              x="257"
              y="142"
              width="60"
              height="36"
              rx="4"
              fill={compStyle.fill}
              stroke={compStyle.stroke}
              strokeWidth="1.8"
            />
            <text x="287" y="158" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">
              C&amp;DH
            </text>
            <text x="287" y="170" textAnchor="middle" fill={compStyle.badge} fontSize="8" fontFamily="monospace">
              CPU-B
            </text>
          </g>

          {/* GNC Star Tracker & IMU (Middle Right) -> NAVIGATION */}
          <g
            onClick={() => onSelectSubsystem('navigation')}
            className="cursor-pointer transition-opacity hover:opacity-90"
          >
            <rect
              x="323"
              y="142"
              width="60"
              height="36"
              rx="4"
              fill={navStyle.fill}
              stroke={navStyle.stroke}
              strokeWidth="1.8"
            />
            <text x="353" y="158" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">
              GNC
            </text>
            <text x="353" y="170" textAnchor="middle" fill={navStyle.badge} fontSize="8" fontFamily="monospace">
              STAR-TRK
            </text>
          </g>

          {/* Propulsion Tank & Main Thruster (Bottom) -> PROPULSION */}
          <g
            onClick={() => onSelectSubsystem('propulsion')}
            className="cursor-pointer transition-opacity hover:opacity-90"
          >
            <rect
              x="257"
              y="185"
              width="126"
              height="30"
              rx="4"
              fill={propStyle.fill}
              stroke={propStyle.stroke}
              strokeWidth="1.8"
            />
            <polygon
              points="304,225 336,225 344,248 296,248"
              fill={propStyle.fill}
              stroke={propStyle.stroke}
              strokeWidth="2"
            />
            <text x="320" y="204" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">
              PROPULSION [{getSubStatus('propulsion')}]
            </text>
            <text x="320" y="264" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
              MAIN RCS THRUSTER NOZZLE
            </text>
          </g>
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2 border-t border-slate-800/80 text-[11px] font-mono">
        <span className="flex items-center gap-1.5 text-cyan-300">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> NOMINAL
        </span>
        <span className="flex items-center gap-1.5 text-orange-400">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> WARNING / DEGRADED
        </span>
        <span className="flex items-center gap-1.5 text-red-400">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> CRITICAL / OFFLINE
        </span>
      </div>
    </div>
  );
}
