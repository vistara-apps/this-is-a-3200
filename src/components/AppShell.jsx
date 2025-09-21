import React from 'react';
import { Lightbulb, User, Crown, Menu } from 'lucide-react';
import { Button } from './ui/Button';

export function AppShell({ children, user, onLogin, onLogout, onUpgrade }) {
  const getTierBadge = (tier) => {
    const badges = {
      free: { label: 'Free', color: 'bg-gray-100 text-gray-600' },
      pro: { label: 'Pro', color: 'bg-primary-100 text-primary-600' },
      premium: { label: 'Premium', color: 'bg-accent-100 text-accent-600' }
    };
    return badges[tier] || badges.free;
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="heading text-text">IdeaSpark</h1>
                <p className="text-sm text-gray-500">Ignite Your Next Big Idea</p>
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTierBadge(user.subscriptionTier).color}`}>
                      {getTierBadge(user.subscriptionTier).label}
                    </span>
                    {user.subscriptionTier === 'free' && (
                      <Button variant="outline" size="sm" onClick={onUpgrade}>
                        <Crown className="w-4 h-4 mr-1" />
                        Upgrade
                      </Button>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-gray-500" />
                    <span className="text-sm font-medium">{user.email}</span>
                    <Button variant="outline" size="sm" onClick={onLogout}>
                      Logout
                    </Button>
                  </div>
                </div>
              ) : (
                <Button onClick={onLogin}>
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
}