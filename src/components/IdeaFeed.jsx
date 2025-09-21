import React, { useState } from 'react';
import { Search, RefreshCw, Filter, TrendingUp } from 'lucide-react';
import { IdeaCard } from './IdeaCard';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

export function IdeaFeed({ ideas, loading, onIdeaClick, onRefresh, userTier }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');

  const industries = ['all', 'Technology', 'Healthcare', 'Finance', 'Education', 'E-commerce', 'SaaS'];

  const filteredIdeas = ideas.filter(idea => {
    const matchesSearch = idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         idea.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = selectedIndustry === 'all' || idea.industry === selectedIndustry;
    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="display text-text">Discover Your Next Big Idea</h1>
        <p className="body text-gray-600 max-w-2xl mx-auto">
          Explore curated startup concepts backed by market data and validation insights
        </p>
      </div>

      {/* Filters and Search */}
      <div className="bg-surface rounded-lg shadow-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search ideas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={Search}
            />
          </div>
          <div className="flex gap-2">
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {industries.map(industry => (
                <option key={industry} value={industry}>
                  {industry === 'all' ? 'All Industries' : industry}
                </option>
              ))}
            </select>
            <Button
              variant="outline"
              onClick={onRefresh}
              disabled={loading}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Ideas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          // Loading placeholders
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-surface rounded-lg shadow-card p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3 mb-4"></div>
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            </div>
          ))
        ) : filteredIdeas.length > 0 ? (
          filteredIdeas.map((idea) => (
            <IdeaCard
              key={idea.ideaId}
              idea={idea}
              onClick={() => onIdeaClick(idea)}
              showScore={userTier !== 'free'}
              userTier={userTier}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="heading text-gray-500 mb-2">No ideas found</h3>
            <p className="text-gray-400">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Tier Limitation Notice */}
      {userTier === 'free' && (
        <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg p-6 text-center">
          <h3 className="heading text-text mb-2">Want More Ideas?</h3>
          <p className="body text-gray-600 mb-4">
            Upgrade to Pro for enhanced validation metrics and unlimited access
          </p>
          <Button variant="primary">
            Upgrade to Pro - $9/mo
          </Button>
        </div>
      )}
    </div>
  );
}