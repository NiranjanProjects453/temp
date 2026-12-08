import React, { useState } from 'react';
import { Sliders, RotateCcw, FlaskConical, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { evaluateSimulatedScenario, getStatusBadgeStyle, getHealthBarColor } from '../utils/formatters.js';

const DEFAULT_ORION_FAILURE_PARAMS = {
  temperature: 87,
  batteryVoltage: 24.1,
  powerOutput: 38,
  commStrength: -142
};

export default function ScenarioSimulator({ mission }) {
  const [params, setParams] = useState(DEFAULT_ORION_FAILURE_PARAMS);

  const handleReset = () => {
    setParams(DEFAULT_ORION_FAILURE_PARAMS);
  };

  const applyNominalPreset = () => {
    setParams({
      temperature: 32,
      batteryVoltage: 28.0,
      powerOutput: 96,
      commStrength: -88
    });
  };

  const result = evaluateSimulatedScenario(params);

  return (
    <div className="space-y-6">
      {/* Hypothetical Warning Header */}
      <div className="bg-amber-950/25 border border-amber-500/40 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">
            <FlaskConical className="w-4 h-4" /> HYPOTHETICAL SCENARIO SANDBOX — SIMULATED MODELING ONLY
          </div>
          <h2 className="text-xl font-bold text-white mt-1">
            Interactive Spacecraft Parameter &amp; Recovery Simulator ({mission.id})
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Adjust thermal, electrical, and RF variables below to observe how hypothetical interventions affect spacecraft survivability. Outputs are illustrative rule-based projections.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            onClick={applyNominalPreset}
            className="px-3.5 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/50 text-cyan-300 text-xs font-mono font-semibold transition-colors"
          >
            Load Nominal Baseline
          </button>
          <button
            onClick={handleReset}
            className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset to ORION-07 Fault
          </button>
        </div>
      </div>

      {/* Controls + Hypothetical Outcome */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Sliders */}
        <div className="lg:col-span-6 bg-space-900 border border-slate-800 rounded-xl p-5 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold pb-2 border-b border-slate-800">
            <Sliders className="w-4 h-4" /> Hypothetical Control Inputs
          </div>

          {/* Temperature Slider */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-300">Internal Avionics Temperature</span>
              <span className="text-red-400 font-bold">{params.temperature}°C</span>
            </div>
            <input
              type="range"
              min="0"
              max="105"
              step="1"
              value={params.temperature}
              onChange={(e) => setParams({ ...params, temperature: Number(e.target.value) })}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
              <span>0°C (Cold)</span>
              <span>18–45°C (Nominal)</span>
              <span>105°C (Overload)</span>
            </div>
          </div>

          {/* Battery Voltage Slider */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-300">Main Bus Battery Voltage</span>
              <span className="text-orange-400 font-bold">{params.batteryVoltage.toFixed(1)} V</span>
            </div>
            <input
              type="range"
              min="20.0"
              max="34.0"
              step="0.1"
              value={params.batteryVoltage}
              onChange={(e) => setParams({ ...params, batteryVoltage: Number(e.target.value) })}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
              <span>20.0V (Brownout)</span>
              <span>28.0V (Nominal)</span>
              <span>34.0V (Over-Volt)</span>
            </div>
          </div>

          {/* Power Output Slider */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-300">Solar Array Power Output</span>
              <span className="text-amber-300 font-bold">{params.powerOutput}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={params.powerOutput}
              onChange={(e) => setParams({ ...params, powerOutput: Number(e.target.value) })}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
              <span>0% (Eclipse/Stall)</span>
              <span>50% (Degraded)</span>
              <span>100% (Full Sun)</span>
            </div>
          </div>

          {/* Communication Signal Strength Slider */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-300">Downlink Signal Strength (RSSI)</span>
              <span className="text-cyan-300 font-bold">{params.commStrength} dBm</span>
            </div>
            <input
              type="range"
              min="-150"
              max="-75"
              step="1"
              value={params.commStrength}
              onChange={(e) => setParams({ ...params, commStrength: Number(e.target.value) })}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
              <span>-150 dBm (LOS)</span>
              <span>-110 dBm (Weak)</span>
              <span>-75 dBm (Strong)</span>
            </div>
          </div>
        </div>

        {/* Right: Simulated Spacecraft Response */}
        <div className="lg:col-span-6 bg-space-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                HYPOTHETICAL SIMULATION OUTPUT
              </span>
              <span className={`px-2.5 py-0.5 rounded border text-[11px] font-mono font-bold ${getStatusBadgeStyle(result.overallCondition)}`}>
                {result.overallCondition}
              </span>
            </div>

            {/* Projected Health & Comm State */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="p-4 rounded-lg bg-space-950 border border-slate-800">
                <div className="text-[11px] font-mono text-slate-400">PROJECTED HEALTH SCORE</div>
                <div className="text-3xl font-mono font-bold text-white mt-1">
                  {result.healthScore}%
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-2">
                  <div
                    className={`h-full transition-all ${getHealthBarColor(result.healthScore)}`}
                    style={{ width: `${result.healthScore}%` }}
                  />
                </div>
              </div>

              <div className="p-4 rounded-lg bg-space-950 border border-slate-800">
                <div className="text-[11px] font-mono text-slate-400">HYPOTHETICAL COMM LINK</div>
                <div className={`text-sm font-mono font-bold mt-2 ${
                  result.predictedCommState.includes('OFFLINE')
                    ? 'text-red-400'
                    : result.predictedCommState.includes('DEGRADED')
                    ? 'text-orange-400'
                    : 'text-cyan-300'
                }`}>
                  {result.predictedCommState}
                </div>
                <div className="text-[11px] font-mono text-slate-500 mt-2">
                  TWTA Thermal Cutoff: 86°C
                </div>
              </div>
            </div>

            {/* Simulated Subsystem Reactions */}
            <div className="mt-5">
              <div className="text-xs font-mono uppercase text-slate-300 font-semibold mb-2.5">
                Projected Subsystem Behavior (Hypothetical)
              </div>
              <div className="space-y-2.5">
                {result.alerts.map((alert, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border text-xs ${
                      alert.level === 'NOMINAL'
                        ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                        : 'bg-space-950 border-slate-800 text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                      <span className="font-bold flex items-center gap-1.5">
                        {alert.level === 'NOMINAL' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <ShieldAlert className="w-3.5 h-3.5 text-orange-400" />
                        )}
                        {alert.system}
                      </span>
                      <span className={`px-1.5 py-0.5 rounded border text-[10px] ${getStatusBadgeStyle(alert.level)}`}>
                        {alert.level}
                      </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{alert.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800 text-[11px] font-mono text-amber-400/90">
            DISCLAIMER: Hypothetical scenario results are generated by simplified frontend heuristics for training and exploration.
          </div>
        </div>
      </div>
    </div>
  );
}
