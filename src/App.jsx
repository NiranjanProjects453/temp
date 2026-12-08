import React, { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import SimulationBanner from './components/SimulationBanner.jsx';
import MissionOverview from './pages/MissionOverview.jsx';
import Telemetry from './pages/Telemetry.jsx';
import IncidentInvestigation from './pages/IncidentInvestigation.jsx';
import FailureTimeline from './pages/FailureTimeline.jsx';
import ScenarioSimulator from './pages/ScenarioSimulator.jsx';
import InvestigationReport from './pages/InvestigationReport.jsx';
import {
  getAvailableMissions,
  getMissionById,
  getHypothesesForMission
} from './services/missionService.js';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error('Forensics UI Error:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-red-300 p-8 font-mono text-sm">
          <h2 className="text-lg font-bold text-red-400 mb-2">UI Render Error Caught</h2>
          <pre className="bg-slate-900 border border-red-500/40 p-4 rounded-lg overflow-auto">
            {String(this.state.error)}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const missions = getAvailableMissions();
  const [selectedMissionId, setSelectedMissionId] = useState('ORION-07');
  const [activePage, setActivePage] = useState('overview');
  const [selectedHypothesisByMission, setSelectedHypothesisByMission] = useState({
    'ORION-07': 'HYP-01',
    'VANGUARD-X4': 'HYP-VX-01'
  });

  const currentMission = getMissionById(selectedMissionId);
  const currentHypotheses = getHypothesesForMission(selectedMissionId);
  const activeHypothesisId =
    selectedHypothesisByMission[selectedMissionId] || currentHypotheses[0]?.id;

  const handleSelectHypothesis = (hypothesisId) => {
    setSelectedHypothesisByMission((prev) => ({
      ...prev,
      [selectedMissionId]: hypothesisId
    }));
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-space-950 text-slate-100 flex flex-col lg:flex-row">
        <Sidebar
          activePage={activePage}
          onSelectPage={setActivePage}
          missions={missions}
          selectedMissionId={selectedMissionId}
          onSelectMission={(id) => setSelectedMissionId(id)}
        />

        <div className="flex-1 flex flex-col min-w-0 aerospace-grid">
          <SimulationBanner missionId={currentMission.id} />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {activePage === 'overview' && (
              <MissionOverview
                mission={currentMission}
                onNavigate={(page) => setActivePage(page)}
              />
            )}
            {activePage === 'telemetry' && <Telemetry mission={currentMission} />}
            {activePage === 'investigation' && (
              <IncidentInvestigation
                mission={currentMission}
                selectedHypothesisId={activeHypothesisId}
                onSelectHypothesis={handleSelectHypothesis}
              />
            )}
            {activePage === 'timeline' && <FailureTimeline mission={currentMission} />}
            {activePage === 'simulator' && <ScenarioSimulator mission={currentMission} />}
            {activePage === 'report' && (
              <InvestigationReport
                mission={currentMission}
                selectedHypothesisId={activeHypothesisId}
              />
            )}
          </main>
        </div>
      </div>
    </ErrorBoundary>
  );
}
