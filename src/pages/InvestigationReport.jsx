import React, { useState } from 'react';
import { FileText, Printer, Download, CheckCircle } from 'lucide-react';
import {
  getAnomaliesForMission,
  getTimelineForMission,
  getHypothesesForMission
} from '../services/missionService.js';

export default function InvestigationReport({ mission, selectedHypothesisId }) {
  const anomalies = getAnomaliesForMission(mission.id);
  const timeline = getTimelineForMission(mission.id);
  const hypotheses = getHypothesesForMission(mission.id);

  const primaryHypothesis =
    hypotheses.find((h) => h.id === selectedHypothesisId) || hypotheses[0];

  const [investigatorName, setInvestigatorName] = useState('Flight Dynamics & Forensics Team');
  const [conclusionNote, setConclusionNote] = useState(
    `Based on black-box telemetry recorded between 13:55 UTC and 14:10 UTC, ${mission.id} experienced a rapid internal thermal excursion (reaching 87°C) initiated at 14:02 UTC. While battery state-of-charge remained healthy at 94%, extreme thermal buildup destabilized the main power bus (24.1V–31.8V), reduced solar array output to 38%, and triggered an X-band transmitter thermal shutdown resulting in Loss of Signal at 14:10 UTC.`
  );

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadMarkdown = () => {
    const mdLines = [
      `# SPACECRAFT FORENSICS — INCIDENT INVESTIGATION REPORT`,
      `**DISCLAIMER: SIMULATED FICTIONAL TELEMETRY DATA — FOR TRAINING & PROTOTYPE DEMONSTRATION ONLY**`,
      ``,
      `## 1. Mission Details`,
      `- **Mission ID:** ${mission.id}`,
      `- **Spacecraft:** ${mission.name}`,
      `- **Orbital Regime:** ${mission.orbit}`,
      `- **Mission Duration:** ${mission.missionDuration}`,
      `- **Current Status:** ${mission.status}`,
      `- **Lead Investigator:** ${investigatorName}`,
      ``,
      `## 2. Final Black-Box Telemetry State`,
      `- **Battery Charge:** ${mission.summaryMetrics.batteryPercentage}%`,
      `- **Battery Bus Voltage:** ${mission.summaryMetrics.batteryVoltage}`,
      `- **Internal Temperature:** ${mission.summaryMetrics.internalTemp}°C`,
      `- **Solar Panel Output:** ${mission.summaryMetrics.solarOutput}`,
      `- **Communication Status:** ${mission.summaryMetrics.communication} (${mission.summaryMetrics.commSignal})`,
      ``,
      `## 3. Detected Anomalies`,
      ...anomalies.map(
        (a) => `- **[${a.severity}] ${a.code} (${a.detectedAt}):** ${a.title} — ${a.description}`
      ),
      ``,
      `## 4. Incident Timeline`,
      ...timeline.map((t) => `- **${t.time} UTC — ${t.title}:** ${t.shortDesc}`),
      ``,
      `## 5. Primary Failure Hypothesis`,
      `- **Hypothesis:** ${primaryHypothesis.title} (Illustrative Confidence: ${primaryHypothesis.confidence}%)`,
      `- **Summary:** ${primaryHypothesis.summary}`,
      ``,
      `### Supporting Evidence`,
      ...primaryHypothesis.supportingEvidence.map((e) => `- ${e}`),
      ``,
      `### Contradicting Evidence`,
      ...primaryHypothesis.contradictingEvidence.map((e) => `- ${e}`),
      ``,
      `## 6. Investigation Conclusion`,
      conclusionNote
    ].join('\n');

    const blob = new Blob([mdLines], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${mission.id}-forensic-report.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Action Toolbar */}
      <div className="no-print bg-space-900 border border-slate-800 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
            <FileText className="w-4 h-4" /> Formal Engineering Dossier Generator
          </div>
          <h2 className="text-xl font-bold text-white mt-1">
            Post-Incident Spacecraft Investigation Report
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Customize investigator metadata or conclusion notes, then print or export the report.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            onClick={handleDownloadMarkdown}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 text-xs font-mono font-semibold flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4 text-cyan-400" /> Export Markdown (.md)
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-space-950 text-xs font-mono font-bold flex items-center gap-2 transition-colors"
          >
            <Printer className="w-4 h-4" /> Print Report
          </button>
        </div>
      </div>

      {/* Editable Report Inputs (Hidden on Print) */}
      <div className="no-print bg-space-900 border border-slate-800 rounded-xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1.5">
            Investigator / Unit Name
          </label>
          <input
            type="text"
            value={investigatorName}
            onChange={(e) => setInvestigatorName(e.target.value)}
            className="w-full bg-space-950 border border-slate-700 focus:border-cyan-400 focus:outline-none rounded-lg px-3 py-2 text-xs font-mono text-slate-100"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1.5">
            Editable Investigation Conclusion
          </label>
          <textarea
            rows={2}
            value={conclusionNote}
            onChange={(e) => setConclusionNote(e.target.value)}
            className="w-full bg-space-950 border border-slate-700 focus:border-cyan-400 focus:outline-none rounded-lg px-3 py-2 text-xs text-slate-100"
          />
        </div>
      </div>

      {/* Printable Report Document */}
      <div className="print-only-container bg-space-900 border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
        {/* Document Title Block */}
        <div className="border-b border-slate-700 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 print-text-muted">
              SPACECRAFT FORENSICS — BLACK BOX INVESTIGATION DOSSIER
            </div>
            <h1 className="text-2xl font-bold text-white print-text-dark mt-1">
              Incident Analysis: {mission.name} ({mission.id})
            </h1>
          </div>
          <div className="text-xs font-mono text-amber-400 print-text-muted border border-amber-500/40 px-2.5 py-1 rounded">
            SIMULATED DATASET
          </div>
        </div>

        {/* Section 1: Mission Details */}
        <section>
          <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 print-text-dark font-bold mb-3">
            01. Mission Identification &amp; Last Telemetry Snapshot
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
            <div className="print-card bg-space-950 border border-slate-800 p-3 rounded-lg">
              <div className="text-slate-400 print-text-muted">MISSION ID</div>
              <div className="text-white print-text-dark font-bold mt-1">{mission.id}</div>
            </div>
            <div className="print-card bg-space-950 border border-slate-800 p-3 rounded-lg">
              <div className="text-slate-400 print-text-muted">STATUS</div>
              <div className="text-red-400 print-text-dark font-bold mt-1">{mission.status}</div>
            </div>
            <div className="print-card bg-space-950 border border-slate-800 p-3 rounded-lg">
              <div className="text-slate-400 print-text-muted">INTERNAL TEMP</div>
              <div className="text-red-400 print-text-dark font-bold mt-1">{mission.summaryMetrics.internalTemp}°C</div>
            </div>
            <div className="print-card bg-space-950 border border-slate-800 p-3 rounded-lg">
              <div className="text-slate-400 print-text-muted">BATTERY / BUS</div>
              <div className="text-cyan-300 print-text-dark font-bold mt-1">
                {mission.summaryMetrics.batteryPercentage}% / {mission.summaryMetrics.batteryVoltage}
              </div>
            </div>
          </div>
          <div className="mt-2 text-xs font-mono text-slate-400 print-text-muted">
            Orbit: {mission.orbit} | Duration: {mission.missionDuration} | Solar: {mission.summaryMetrics.solarOutput} | Comm: {mission.summaryMetrics.communication}
          </div>
        </section>

        {/* Section 2: Detected Anomalies */}
        <section>
          <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 print-text-dark font-bold mb-3">
            02. Detected Anomalies
          </h3>
          <div className="space-y-2.5">
            {anomalies.map((anom) => (
              <div key={anom.id} className="print-card bg-space-950 border border-slate-800 p-3.5 rounded-lg text-xs">
                <div className="font-mono font-bold text-white print-text-dark">
                  [{anom.severity}] {anom.code} — {anom.title} ({anom.detectedAt})
                </div>
                <p className="text-slate-300 print-text-muted mt-1">{anom.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Reconstructed Incident Timeline */}
        <section>
          <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 print-text-dark font-bold mb-3">
            03. Chronological Incident Timeline
          </h3>
          <div className="space-y-2 font-mono text-xs">
            {timeline.map((evt) => (
              <div key={evt.id} className="print-card bg-space-950 border border-slate-800 p-3 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-cyan-300 print-text-dark font-bold">{evt.time} UTC</span>
                  <span className="mx-2 text-slate-500">—</span>
                  <span className="font-bold text-white print-text-dark">{evt.title}</span>
                  <p className="text-slate-300 print-text-muted font-sans mt-1">{evt.shortDesc}</p>
                </div>
                <span className="text-[11px] text-slate-400 print-text-muted shrink-0">
                  {evt.subsystem}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Possible Failure Causes & Evidence */}
        <section>
          <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 print-text-dark font-bold mb-3">
            04. Selected Root-Cause Hypothesis &amp; Evidence
          </h3>
          <div className="print-card bg-space-950 border border-slate-800 p-4 rounded-lg space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-sm text-white print-text-dark">
                {primaryHypothesis.title}
              </span>
              <span className="font-mono text-cyan-300 print-text-dark font-bold">
                Illustrative Confidence: {primaryHypothesis.confidence}%
              </span>
            </div>
            <p className="text-slate-300 print-text-muted leading-relaxed">{primaryHypothesis.summary}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div>
                <div className="font-mono font-bold text-emerald-400 print-text-dark mb-1">
                  Supporting Evidence:
                </div>
                <ul className="list-disc pl-4 space-y-1 text-slate-300 print-text-muted">
                  {primaryHypothesis.supportingEvidence.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-mono font-bold text-red-400 print-text-dark mb-1">
                  Contradicting Evidence:
                </div>
                <ul className="list-disc pl-4 space-y-1 text-slate-300 print-text-muted">
                  {primaryHypothesis.contradictingEvidence.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Conclusion */}
        <section>
          <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 print-text-dark font-bold mb-2">
            05. Investigation Conclusion
          </h3>
          <div className="print-card bg-space-950 border border-slate-800 p-4 rounded-lg text-xs text-slate-200 print-text-dark leading-relaxed">
            {conclusionNote}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-400 print-text-muted">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> Prepared by: {investigatorName}
            </span>
            <span>Simulated Aerospace Forensics Prototype — Non-Operational</span>
          </div>
        </section>
      </div>
    </div>
  );
}
