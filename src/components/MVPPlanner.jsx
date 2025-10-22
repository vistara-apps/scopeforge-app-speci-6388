import React, { useState, useEffect } from 'react';
import { Rocket, ArrowRight, Clock, DollarSign, Target, CheckCircle } from 'lucide-react';
import { generateMVPOptions } from '../services/aiService';

const MVPPlanner = ({ problemStatement, meceCategories, onMVPSelected }) => {
  const [mvpOptions, setMvpOptions] = useState([]);
  const [isGenerating, setIsGenerating] = useState(true);
  const [selectedMVP, setSelectedMVP] = useState(null);

  useEffect(() => {
    if (problemStatement && meceCategories.length > 0) {
      generateOptions();
    }
  }, [problemStatement, meceCategories]);

  const generateOptions = async () => {
    setIsGenerating(true);
    try {
      const options = await generateMVPOptions(problemStatement, meceCategories);
      setMvpOptions(options);
    } catch (error) {
      console.error('Error generating MVP options:', error);
      // Fallback data for demo
      setMvpOptions([
        {
          id: 1,
          name: 'Lean Landing Page + Surveys',
          description: 'Validate demand with a high-converting landing page and targeted user surveys',
          timelineDays: 3,
          effort: 'Low',
          revenueModel: 'Pre-orders / Waitlist',
          validationMethod: 'Email signups + survey responses',
          firstRevenueSignal: '$500 in pre-orders or 100+ qualified leads',
          features: ['Landing page', 'Email capture', 'Survey forms', 'Analytics'],
          pros: ['Quick to build', 'Low cost', 'Direct user feedback'],
          cons: ['Limited feature validation', 'Requires marketing effort']
        },
        {
          id: 2,
          name: 'Feature-Focused Prototype',
          description: 'Build a working prototype focusing on your core value proposition',
          timelineDays: 7,
          effort: 'Medium',
          revenueModel: 'Freemium with premium features',
          validationMethod: 'User engagement metrics + conversion rate',
          firstRevenueSignal: '10 paid users or $200 MRR',
          features: ['Core functionality', 'User onboarding', 'Basic analytics', 'Payment integration'],
          pros: ['Real feature validation', 'User behavior data', 'Revenue potential'],
          cons: ['Higher development cost', 'More complex to build']
        },
        {
          id: 3,
          name: 'Service-First MVP',
          description: 'Manually deliver your solution as a service before building the product',
          timelineDays: 1,
          effort: 'Low',
          revenueModel: 'Service fees',
          validationMethod: 'Customer satisfaction + repeat business',
          firstRevenueSignal: '5 paying customers or $1000 revenue',
          features: ['Customer communication', 'Manual processes', 'Basic tracking'],
          pros: ['Immediate revenue', 'Deep customer insights', 'No technical risk'],
          cons: ['Not scalable', 'Time-intensive', 'Limited automation']
        }
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectMVP = (mvp) => {
    setSelectedMVP(mvp);
  };

  const handleContinue = () => {
    if (selectedMVP) {
      onMVPSelected(selectedMVP);
    }
  };

  const getEffortColor = (effort) => {
    switch (effort) {
      case 'Low': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'High': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (isGenerating) {
    return (
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
            <Rocket className="w-4 h-4" />
            <span>MVP Planner</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900">
            Generating MVP Options
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="card p-8 text-center space-y-6">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-gray-900">
                Creating Lean MVP Plans
              </h3>
              <p className="text-gray-600">
                Designing validation-focused options with revenue hooks...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
          <Rocket className="w-4 h-4" />
          <span>MVP Planner</span>
        </div>
        <h2 className="text-4xl font-bold text-gray-900">
          Choose Your MVP Strategy
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Select the approach that best fits your timeline and validation goals.
        </p>
      </div>

      {/* MVP Options */}
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-6">
          {mvpOptions.map((mvp) => {
            const isSelected = selectedMVP?.id === mvp.id;
            
            return (
              <div
                key={mvp.id}
                onClick={() => handleSelectMVP(mvp)}
                className={`
                  card p-6 cursor-pointer transition-all duration-150 hover:shadow-lg
                  ${isSelected ? 'ring-2 ring-primary border-primary/20 bg-primary/5' : 'hover:border-gray-300'}
                `}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {mvp.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {mvp.description}
                    </p>
                  </div>
                  <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                    ${isSelected ? 'bg-primary border-primary' : 'border-gray-300'}
                  `}>
                    {isSelected && <CheckCircle className="w-4 h-4 text-white" />}
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{mvp.timelineDays} days</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getEffortColor(mvp.effort)}`}>
                      {mvp.effort} effort
                    </span>
                  </div>
                </div>

                {/* Revenue Model */}
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-gray-900">Revenue Model</span>
                  </div>
                  <p className="text-sm text-gray-600">{mvp.revenueModel}</p>
                </div>

                {/* Validation Target */}
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Target className="w-4 h-4 text-accent" />
                    <span className="text-sm font-medium text-gray-900">First Revenue Signal</span>
                  </div>
                  <p className="text-sm text-gray-600">{mvp.firstRevenueSignal}</p>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Key Features:</h4>
                  <div className="flex flex-wrap gap-1">
                    {mvp.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pros & Cons */}
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-green-700 mb-1">Pros:</h4>
                    <ul className="space-y-1">
                      {mvp.pros.map((pro, index) => (
                        <li key={index} className="text-xs text-gray-600 flex items-start space-x-2">
                          <span className="w-1 h-1 bg-green-500 rounded-full mt-1.5 flex-shrink-0" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-red-700 mb-1">Cons:</h4>
                    <ul className="space-y-1">
                      {mvp.cons.map((con, index) => (
                        <li key={index} className="text-xs text-gray-600 flex items-start space-x-2">
                          <span className="w-1 h-1 bg-red-500 rounded-full mt-1.5 flex-shrink-0" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Continue Button */}
      <div className="text-center">
        <button
          onClick={handleContinue}
          disabled={!selectedMVP}
          className="btn btn-primary flex items-center space-x-2 px-8 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>Create Launch Blueprint</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default MVPPlanner;