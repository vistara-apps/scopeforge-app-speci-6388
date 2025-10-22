import React, { useState, useEffect } from 'react';
import { TrendingUp, Download, Share2, Users, MessageSquare, BarChart3 } from 'lucide-react';
import { generateLaunchPlan } from '../services/aiService';

const LaunchPanel = ({ problemStatement, selectedMVP }) => {
  const [launchPlan, setLaunchPlan] = useState(null);
  const [isGenerating, setIsGenerating] = useState(true);

  useEffect(() => {
    if (problemStatement && selectedMVP) {
      generatePlan();
    }
  }, [problemStatement, selectedMVP]);

  const generatePlan = async () => {
    setIsGenerating(true);
    try {
      const plan = await generateLaunchPlan(problemStatement, selectedMVP);
      setLaunchPlan(plan);
    } catch (error) {
      console.error('Error generating launch plan:', error);
      // Fallback data for demo
      setLaunchPlan({
        acquisitionChannels: [
          {
            name: 'Content Marketing',
            description: 'Blog posts and SEO targeting your problem keywords',
            timeToImplement: '1-2 weeks',
            cost: 'Low',
            expectedResult: '50-100 qualified leads/month'
          },
          {
            name: 'Social Media Engagement',
            description: 'Targeted posts on LinkedIn and Twitter',
            timeToImplement: '3-5 days',
            cost: 'Free',
            expectedResult: '20-50 engaged users/week'
          },
          {
            name: 'Community Outreach',
            description: 'Engage in relevant online communities and forums',
            timeToImplement: '1 week',
            cost: 'Free',
            expectedResult: '10-30 high-quality prospects'
          }
        ],
        pmfSignals: [
          'Users actively use the product daily',
          'Net Promoter Score > 50',
          'Organic word-of-mouth referrals',
          'Customer acquisition cost < lifetime value',
          'Users express disappointment if they can\'t use the product'
        ],
        timeline: [
          { week: 1, milestone: 'MVP launch', metrics: 'First 10 users' },
          { week: 2, milestone: 'User feedback cycle', metrics: 'Feature usage data' },
          { week: 3, milestone: 'Revenue validation', metrics: 'First paying customer' },
          { week: 4, milestone: 'Scale preparation', metrics: 'PMF signals assessment' }
        ],
        riskMitigation: [
          'Set weekly review checkpoints to assess progress',
          'Define clear pivot triggers if metrics don\'t improve',
          'Maintain direct customer communication channels',
          'Keep feature scope minimal to avoid distraction'
        ]
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExport = () => {
    const exportData = {
      problemStatement,
      selectedMVP,
      launchPlan,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scopeforge-plan-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isGenerating) {
    return (
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
            <TrendingUp className="w-4 h-4" />
            <span>Launch Blueprint</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900">
            Creating Your Launch Plan
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="card p-8 text-center space-y-6">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-gray-900">
                Crafting Go-to-Market Strategy
              </h3>
              <p className="text-gray-600">
                Building acquisition channels and PMF validation framework...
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
          <TrendingUp className="w-4 h-4" />
          <span>Launch Blueprint</span>
        </div>
        <h2 className="text-4xl font-bold text-gray-900">
          Your Go-to-Market Plan
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Everything you need to launch, validate, and prove product-market fit.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="text-center">
        <div className="inline-flex items-center space-x-3">
          <button
            onClick={handleExport}
            className="btn btn-primary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Plan</span>
          </button>
          <button className="btn btn-ghost flex items-center space-x-2">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">
        {/* MVP Summary */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Selected MVP: {selectedMVP.name}
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{selectedMVP.timelineDays}</div>
              <div className="text-sm text-gray-600">Days to Launch</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{selectedMVP.effort}</div>
              <div className="text-sm text-gray-600">Effort Level</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-green-600">Revenue Goal</div>
              <div className="text-sm text-gray-600">{selectedMVP.firstRevenueSignal}</div>
            </div>
          </div>
        </div>

        {/* Acquisition Channels */}
        <div className="card p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Users className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-semibold text-gray-900">Acquisition Channels</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {launchPlan.acquisitionChannels.map((channel, index) => (
              <div key={index} className="border border-gray-200 rounded-md p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{channel.name}</h4>
                <p className="text-sm text-gray-600 mb-3">{channel.description}</p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Timeline:</span>
                    <span className="font-medium">{channel.timeToImplement}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Cost:</span>
                    <span className="font-medium">{channel.cost}</span>
                  </div>
                  <div className="text-green-600 font-medium">{channel.expectedResult}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PMF Signals */}
        <div className="card p-6">
          <div className="flex items-center space-x-2 mb-6">
            <BarChart3 className="w-5 h-5 text-accent" />
            <h3 className="text-xl font-semibold text-gray-900">Product-Market Fit Signals</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {launchPlan.pmfSignals.map((signal, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <span className="text-gray-700">{signal}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="card p-6">
          <div className="flex items-center space-x-2 mb-6">
            <MessageSquare className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-semibold text-gray-900">4-Week Launch Timeline</h3>
          </div>
          <div className="space-y-4">
            {launchPlan.timeline.map((item, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-md">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-semibold">
                  W{item.week}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{item.milestone}</h4>
                  <p className="text-sm text-gray-600">{item.metrics}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Mitigation */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Risk Mitigation & Guardrails</h3>
          <div className="space-y-3">
            {launchPlan.riskMitigation.map((risk, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0" />
                <span className="text-gray-700">{risk}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="card-glass p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Launch! 🚀
          </h3>
          <p className="text-gray-600 mb-6">
            You now have a complete roadmap from problem to product-market fit. 
            Start with your MVP and track the metrics that matter.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button className="btn btn-primary">
              Start Building MVP
            </button>
            <button className="btn btn-accent">
              Join ScopeForge Community
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LaunchPanel;