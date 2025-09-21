import React from 'react';
import { TrendingUp, Lock, Eye, BarChart3 } from 'lucide-react';
import { Button } from './ui/Button';

export function IdeaCard({ idea, onClick, showScore, userTier }) {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const isPremiumFeature = idea.premium && userTier === 'free';

  return (
    <div 
      className={`bg-surface rounded-lg shadow-card p-6 hover:shadow-lg transition-all duration-base cursor-pointer border-2 hover:border-primary-200 ${isPremiumFeature ? 'relative overflow-hidden' : ''}`}
      onClick={onClick}
    >
      {isPremiumFeature && (
        <div className="absolute top-4 right-4">
          <Lock className="w-5 h-5 text-gray-400" />
        </div>
      )}

      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 bg-primary-100 text-primary-600 text-xs font-medium rounded">
                {idea.industry}
              </span>
              {idea.trending && (
                <TrendingUp className="w-4 h-4 text-accent-500" />
              )}
            </div>
            <h3 className="heading text-text mb-2">{idea.title}</h3>
          </div>
        </div>

        {/* Description */}
        <p className="body text-gray-600 line-clamp-3">
          {idea.description}
        </p>

        {/* Market Score */}
        {showScore && idea.marketScore && (
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Market Validation Score</span>
            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(idea.marketScore)}`}>
              {idea.marketScore}/100
            </div>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {idea.tags?.slice(0, 3).map((tag, index) => (
            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
              {tag}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <Button 
            variant={isPremiumFeature ? "outline" : "primary"} 
            className="w-full flex items-center justify-center gap-2"
          >
            {isPremiumFeature ? (
              <>
                <Lock className="w-4 h-4" />
                Upgrade to View
              </>
            ) : (
              <>
                <Eye className="w-4 h-4" />
                View Details
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}