import React from 'react';
import { Target, Grid, Rocket, TrendingUp } from 'lucide-react';

const AppShell = ({ children, currentStep, setCurrentStep }) => {
  const steps = [
    { id: 1, name: 'Problem Framer', icon: Target },
    { id: 2, name: 'MECE Breakdown', icon: Grid },
    { id: 3, name: 'MVP Planner', icon: Rocket },
    { id: 4, name: 'Launch Blueprint', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-white to-surface">
      {/* Header */}
      <header className="glass border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">ScopeForge</h1>
            </div>
            
            <nav className="hidden md:flex items-center space-x-1">
              {steps.map((step) => {
                const Icon = step.icon;
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                
                return (
                  <button
                    key={step.id}
                    onClick={() => setCurrentStep(step.id)}
                    className={`
                      flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-150
                      ${isActive 
                        ? 'bg-primary text-white shadow-md' 
                        : isCompleted
                        ? 'bg-accent/10 text-accent hover:bg-accent/20'
                        : 'text-gray-600 hover:bg-gray-100'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden lg:inline">{step.name}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center space-x-3">
              <button className="btn btn-ghost text-sm">
                Sign In
              </button>
              <button className="btn btn-primary text-sm">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Step Indicator */}
      <div className="md:hidden bg-white border-b border-gray-100 px-6 py-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Step {currentStep} of 4</span>
          <div className="flex space-x-1">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`
                  w-2 h-2 rounded-full transition-colors duration-150
                  ${currentStep >= step.id ? 'bg-primary' : 'bg-gray-200'}
                `}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="animate-fade-in">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-gradient-to-br from-primary to-accent rounded opacity-80">
              </div>
              <span className="text-sm text-gray-600">
                ScopeForge - Turn ideas into testable MVPs
              </span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <a href="#" className="hover:text-gray-700 transition-colors">Privacy</a>
              <a href="#" className="hover:text-gray-700 transition-colors">Terms</a>
              <a href="#" className="hover:text-gray-700 transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;