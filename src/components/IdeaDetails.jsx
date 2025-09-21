import React, { useState } from 'react';
import { ArrowLeft, BarChart3, Target, Users, DollarSign, Lightbulb, Download } from 'lucide-react';
import { Button } from './ui/Button';

export function IdeaDetails({ idea, onBack, userTier }) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Lightbulb },
    { id: 'validation', label: 'Market Validation', icon: BarChart3 },
    { id: 'canvas', label: 'Business Canvas', icon: Target },
    { id: 'competitors', label: 'Competitors', icon: Users }
  ];

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-50 border-green-200';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="heading mb-4">Idea Description</h3>
              <p className="body text-gray-600">{idea.description}</p>
            </div>
            
            <div>
              <h3 className="heading mb-4">Key Features</h3>
              <ul className="space-y-2">
                {idea.keyFeatures?.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="body text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="heading mb-4">Target Market</h3>
              <p className="body text-gray-600">{idea.targetMarket}</p>
            </div>
          </div>
        );

      case 'validation':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`p-4 rounded-lg border-2 ${getScoreColor(idea.marketScore)}`}>
                <div className="text-center">
                  <div className="text-2xl font-bold mb-1">{idea.marketScore}/100</div>
                  <div className="text-sm">Overall Score</div>
                </div>
              </div>
              <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{idea.searchVolume}</div>
                <div className="text-sm text-blue-600">Monthly Searches</div>
              </div>
              <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">{idea.marketSize}</div>
                <div className="text-sm text-purple-600">Market Size</div>
              </div>
            </div>

            <div>
              <h3 className="heading mb-4">Market Insights</h3>
              <div className="space-y-4">
                {idea.marketInsights?.map((insight, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">{insight.title}</h4>
                    <p className="text-gray-600">{insight.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'canvas':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {idea.businessModelCanvas && Object.entries(idea.businessModelCanvas).map(([key, value]) => (
                <div key={key} className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </h4>
                  <p className="text-gray-600 text-sm">{value}</p>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Canvas Template
              </Button>
            </div>
          </div>
        );

      case 'competitors':
        return (
          <div className="space-y-6">
            {userTier === 'free' ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="heading text-gray-500 mb-2">Competitor Analysis</h3>
                <p className="text-gray-400 mb-4">Upgrade to Pro to access detailed competitor insights</p>
                <Button variant="primary">Upgrade to Pro</Button>
              </div>
            ) : (
              <div className="space-y-4">
                {idea.competitorAnalysis?.map((competitor, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-800">{competitor.name}</h4>
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                        {competitor.stage}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{competitor.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>Funding: {competitor.funding}</span>
                      <span>Founded: {competitor.founded}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="outline" onClick={onBack} className="flex items-center gap-2">
        <ArrowLeft className="w-4 h-4" />
        Back to Ideas
      </Button>

      {/* Header */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-primary-100 text-primary-600 text-sm font-medium rounded">
                {idea.industry}
              </span>
              {idea.marketScore && userTier !== 'free' && (
                <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(idea.marketScore)}`}>
                  Score: {idea.marketScore}/100
                </div>
              )}
            </div>
            <h1 className="display text-text mb-2">{idea.title}</h1>
            <p className="body text-gray-600">{idea.description}</p>
          </div>
          <Button variant="primary" className="flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Save Idea
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-surface rounded-lg shadow-card">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}