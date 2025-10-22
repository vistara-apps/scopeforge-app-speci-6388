import React, { useState, useEffect } from 'react';
import { Grid, ArrowRight, CheckCircle } from 'lucide-react';
import { generateMECEBreakdown } from '../services/aiService';

const MECEGrid = ({ problemStatement, onMECEGenerated }) => {
  const [categories, setCategories] = useState([]);
  const [isGenerating, setIsGenerating] = useState(true);
  const [selectedCategories, setSelectedCategories] = useState(new Set());

  useEffect(() => {
    if (problemStatement) {
      generateBreakdown();
    }
  }, [problemStatement]);

  const generateBreakdown = async () => {
    setIsGenerating(true);
    try {
      const breakdown = await generateMECEBreakdown(problemStatement);
      setCategories(breakdown);
    } catch (error) {
      console.error('Error generating MECE breakdown:', error);
      // Fallback data for demo
      setCategories([
        {
          id: 1,
          name: 'User Experience',
          description: 'Pain points related to interface, usability, and user journey',
          painPoints: ['Complex navigation', 'Slow loading times', 'Unclear information hierarchy'],
          priority: 'High'
        },
        {
          id: 2,
          name: 'Value Proposition',
          description: 'Core value delivery and competitive positioning challenges',
          painPoints: ['Unclear benefits', 'Price sensitivity', 'Feature parity with competitors'],
          priority: 'High'
        },
        {
          id: 3,
          name: 'Technical Implementation',
          description: 'Infrastructure, scalability, and technical debt concerns',
          painPoints: ['System reliability', 'Integration complexity', 'Maintenance overhead'],
          priority: 'Medium'
        },
        {
          id: 4,
          name: 'Market Dynamics',
          description: 'External factors affecting adoption and growth',
          painPoints: ['Market saturation', 'Regulatory changes', 'Economic conditions'],
          priority: 'Medium'
        }
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleCategory = (categoryId) => {
    const newSelected = new Set(selectedCategories);
    if (newSelected.has(categoryId)) {
      newSelected.delete(categoryId);
    } else {
      newSelected.add(categoryId);
    }
    setSelectedCategories(newSelected);
  };

  const handleContinue = () => {
    const selectedCategoryData = categories.filter(cat => selectedCategories.has(cat.id));
    onMECEGenerated(selectedCategoryData);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (isGenerating) {
    return (
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
            <Grid className="w-4 h-4" />
            <span>MECE Breakdown Studio</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900">
            Analyzing Problem Space
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="card p-8 text-center space-y-6">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-gray-900">
                Creating MECE Framework
              </h3>
              <p className="text-gray-600">
                Breaking down your problem into mutually exclusive, collectively exhaustive categories...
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
          <Grid className="w-4 h-4" />
          <span>MECE Breakdown Studio</span>
        </div>
        <h2 className="text-4xl font-bold text-gray-900">
          Problem Space Analysis
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Select the problem categories most relevant to your MVP focus.
        </p>
      </div>

      {/* Problem Statement Preview */}
      <div className="max-w-4xl mx-auto">
        <div className="card-glass p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Your Problem Statement:
          </h3>
          <p className="text-gray-700">
            {problemStatement?.description || 'Loading...'}
          </p>
        </div>
      </div>

      {/* MECE Grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category) => {
            const isSelected = selectedCategories.has(category.id);
            
            return (
              <div
                key={category.id}
                onClick={() => toggleCategory(category.id)}
                className={`
                  card p-6 cursor-pointer transition-all duration-150 hover:shadow-lg
                  ${isSelected ? 'ring-2 ring-primary border-primary/20 bg-primary/5' : 'hover:border-gray-300'}
                `}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {category.name}
                      </h3>
                      <span className={`px-2 py-1 text-xs font-medium rounded border ${getPriorityColor(category.priority)}`}>
                        {category.priority}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-4">
                      {category.description}
                    </p>
                  </div>
                  <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                    ${isSelected ? 'bg-primary border-primary' : 'border-gray-300'}
                  `}>
                    {isSelected && <CheckCircle className="w-4 h-4 text-white" />}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-900">Key Pain Points:</h4>
                  <ul className="space-y-1">
                    {category.painPoints.map((point, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start space-x-2">
                        <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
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
          disabled={selectedCategories.size === 0}
          className="btn btn-primary flex items-center space-x-2 px-8 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>Generate MVP Options ({selectedCategories.size} selected)</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default MECEGrid;