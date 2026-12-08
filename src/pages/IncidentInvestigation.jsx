import React, { useState } from 'react';
import {
  FileSearch,
  CheckCircle2,
  XCircle,
  Cpu,
  AlertOctagon,
  Info
} from 'lucide-react';
import { getAnomaliesForMission, getHypothesesForMission } from '../services/missionService.js';
import { getStatusBadgeStyle } from '../utils/formatters.js';

export default function IncidentInvestigation({ mission, selectedHypothesisId, onSelectHypothesis }) {
  const anomalies = getAnomaliesForMission(mission.id);
  const hypotheses = getHypothesesForMission(mission.id);
  const [expandedEvidence, setExpandedEvidence] = useState(true);

  const activeHypothesis =
    hypotheses.find((h) => h.id === selectedHypothesisId) || hypotheses[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-space-900 border border-slate-800 rounded-xl p-5">
        <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider">
          <FileSearch className="w-4 h-4" /> Root-Cause Forensics — {mission.id}
        </div>
        <h2 className="text-xl font-bold text-white mt-1">
          Detected Anomalies &amp; Failure Hypothesis Evaluation
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Select a failure hypothesis below to examine supporting and contradicting black-box telemetry evidence. Confidence percentages are illustrative engineering estimates.
        </p>
      </div>

      {/* Detected Anomalies Grid */}
      <div>
        <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold mb-3 flex items-center gap-2">
          <AlertOctagon className="w-4 h-4 text-red-400" /> Flagged Telemetry Anomalies ({anomalies.length})
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {anomalies.map((anom) => (
            <div
              key={anom.id}
              className="bg-space-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-cyan-400">{anom.code}</span>
                  <span className={`px-2 py-0.5 rounded border text-[10px] font-mono font-bold ${getStatusBadgeStyle(anom.severity)}`}>
                    {anom.severity}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white mt-2">{anom.title}</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{anom.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-1 text-[11px] font-mono">
                <div className="text-slate-400">
                  <span className="text-slate-500">READING:</span>{' '}
                  <span className="text-orange-300">{anom.reading}</span>
                </div>
                <div className="text-slate-400">
                  <span className="text-slate-500">COMPONENT:</span> {anom.component}
                </div>
                <div className="text-slate-400">
                  <span className="text-slate-500">TIMESTAMP:</span> {anom.detectedAt}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hypotheses Selector + Evidence Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Hypothesis List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
              Candidate Failure Hypotheses
            </h3>
            <span className="text-[11px] font-mono text-slate-500">Illustrative Confidence</span>
          </div>

          {hypotheses.map((hyp) => {
            const isSelected = hyp.id === activeHypothesis.id;
            return (
              <button
                key={hyp.id}
                onClick={() => onSelectHypothesis(hyp.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all bg-space-900 ${
                  isSelected
                    ? 'border-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.14)]'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-cyan-400">{hyp.id}</span>
                  <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-mono text-xs font-bold">
                    {hyp.confidence}% Confidence
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white mt-2">{hyp.title}</h4>

                {/* Confidence Progress Bar */}
                <div className="mt-3 w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    style={{ width: `${hyp.confidence}%` }}
                  />
                </div>
                <div className="mt-2 text-[11px] font-mono text-slate-400">
                  Classification: {hyp.status}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Detailed Evidence Breakdown */}
        <div className="lg:col-span-7 bg-space-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                Hypothesis Dossier: {activeHypothesis.id}
              </span>
              <span className="text-xs font-mono text-amber-400 flex items-center gap-1">
                <Info className="w-3.5 h-3.5" /> Illustrative Estimate ({activeHypothesis.confidence}%)
              </span>
            </div>

            <h3 className="text-lg font-bold text-white mt-3">{activeHypothesis.title}</h3>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed bg-space-950 p-3.5 rounded-lg border border-slate-800">
              {activeHypothesis.summary}
            </p>

            {/* Affected Components */}
            <div className="mt-4">
              <div className="text-[11px] font-mono uppercase text-slate-400 mb-2 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" /> Implicated Hardware Subsystems
              </div>
              <div className="flex flex-wrap gap-2">
                {activeHypothesis.affectedComponents.map((comp) => (
                  <span
                    key={comp}
                    className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>

            {/* Toggle Evidence Details */}
            <div className="mt-5">
              <button
                onClick={() => setExpandedEvidence(!expandedEvidence)}
                className="text-xs font-mono text-cyan-400 hover:text-cyan-300 underline mb-3"
              >
                {expandedEvidence ? 'Collapse Forensic Evidence Matrix' : 'Expand Forensic Evidence Matrix'}
              </button>

              {expandedEvidence && (
                <div className="space-y-4">
                  {/* Supporting Evidence */}
                  <div className="p-4 rounded-lg bg-emerald-950/20 border border-emerald-500/30">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1.5 mb-2">
                      <CheckCircle2 className="w-4 h-4" /> Supporting Telemetry Evidence
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-200 list-disc pl-5">
                      {activeHypothesis.supportingEvidence.map((item, idx) => (
                        <li key={idx} className="leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Contradicting Evidence */}
                  <div className="p-4 rounded-lg bg-red-950/20 border border-red-500/30">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold flex items-center gap-1.5 mb-2">
                      <XCircle className="w-4 h-4" /> Contradicting / Unexplained Evidence
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-200 list-disc pl-5">
                      {activeHypothesis.contradictingEvidence.map((item, idx) => (
                        <li key={idx} className="leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400">
            Selected hypothesis is automatically synchronized with the Investigation Report dossier.
          </div>
        </div>
      </div>
    </div>
  );
}