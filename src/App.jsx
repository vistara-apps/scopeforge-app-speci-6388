import React, { useState } from 'react';
import AppShell from './components/AppShell';
import ProblemComposer from './components/ProblemComposer';
import MECEGrid from './components/MECEGrid';
import MVPPlanner from './components/MVPPlanner';
import LaunchPanel from './components/LaunchPanel';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [problemStatement, setProblemStatement] = useState(null);
  const [meceCategories, setMeceCategories] = useState([]);
  const [selectedMVP, setSelectedMVP] = useState(null);

  const handleProblemGenerated = (problem) => {
    setProblemStatement(problem);
    setCurrentStep(2);
  };

  const handleMECEGenerated = (categories) => {
    setMeceCategories(categories);
    setCurrentStep(3);
  };

  const handleMVPSelected = (mvp) => {
    setSelectedMVP(mvp);
    setCurrentStep(4);
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <ProblemComposer onProblemGenerated={handleProblemGenerated} />;
      case 2:
        return (
          <MECEGrid 
            problemStatement={problemStatement}
            onMECEGenerated={handleMECEGenerated} 
          />
        );
      case 3:
        return (
          <MVPPlanner 
            problemStatement={problemStatement}
            meceCategories={meceCategories}
            onMVPSelected={handleMVPSelected} 
          />
        );
      case 4:
        return (
          <LaunchPanel 
            problemStatement={problemStatement}
            selectedMVP={selectedMVP}
          />
        );
      default:
        return <ProblemComposer onProblemGenerated={handleProblemGenerated} />;
    }
  };

  return (
    <AppShell currentStep={currentStep} setCurrentStep={setCurrentStep}>
      {renderCurrentStep()}
    </AppShell>
  );
}

export default App;