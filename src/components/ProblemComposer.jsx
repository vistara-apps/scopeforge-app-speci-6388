import React, { useState } from 'react';
import { ArrowRight, Lightbulb, Target, Zap } from 'lucide-react';
import { generateProblemStatement } from '../services/aiService';

const ProblemComposer = ({ onProblemGenerated }) => {
  const [ideaInput, setIdeaInput] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [constraints, setConstraints] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showEnhanced, setShowEnhanced] = useState(false);

  const handleGenerate = async () => {
    if (!ideaInput.trim()) return;
    
    setIsGenerating(true);
    try {
      const problem = await generateProblemStatement({
        idea: ideaInput,
        audience: targetAudience,
        constraints: constraints
      });
      onProblemGenerated(problem);
    } catch (error) {
      console.error('Error generating problem statement:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const exampleIdeas = [
    "A productivity app for remote workers",
    "Sustainable packaging for food delivery",
    "AI-powered personal finance advisor",
    "Community marketplace for local services"
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
          <Lightbulb className="w-4 h-4" />
          <span>Problem Framer</span>
        </div>
        <h2 className="text-4xl font-bold text-gray-900">
          Transform Your Vague Idea
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Turn scattered thoughts into a crystal-clear, testable problem statement with built-in guardrails.
        </p>
      </div>

      {/* Main Form */}
      <div className="max-w-4xl mx-auto">
        <div className="card p-8 space-y-6">
          {/* Primary Input */}
          <div className="space-y-3">
            <label className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
              <Target className="w-5 h-5 text-primary" />
              <span>What's your idea or vision?</span>
            </label>
            <textarea
              value={ideaInput}
              onChange={(e) => setIdeaInput(e.target.value)}
              placeholder="Describe your idea in any way that feels natural. Don't worry about being precise - that's what we're here for!"
              className="w-full h-32 p-4 border border-gray-200 rounded-md resize-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-150"
            />
          </div>

          {/* Enhanced Mode Toggle */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowEnhanced(!showEnhanced)}
              className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              <Zap className="w-4 h-4" />
              <span>Enhanced mode (optional)</span>
            </button>
          </div>

          {/* Enhanced Fields */}
          {showEnhanced && (
            <div className="space-y-4 animate-slide-up">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Target Audience (optional)
                  </label>
                  <input
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    placeholder="e.g., busy professionals, small business owners"
                    className="w-full p-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Constraints (optional)
                  </label>
                  <input
                    type="text"
                    value={constraints}
                    onChange={(e) => setConstraints(e.target.value)}
                    placeholder="e.g., budget limits, time constraints"
                    className="w-full p-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Generate Button */}
          <div className="flex justify-center">
            <button
              onClick={handleGenerate}
              disabled={!ideaInput.trim() || isGenerating}
              className="btn btn-primary flex items-center space-x-2 px-8 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <span>Generate Problem Statement</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Example Ideas */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Need inspiration? Try these examples:
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {exampleIdeas.map((example, index) => (
              <button
                key={index}
                onClick={() => setIdeaInput(example)}
                className="p-4 text-left bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-md transition-colors group"
              >
                <span className="text-gray-700 group-hover:text-gray-900">
                  {example}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemComposer;