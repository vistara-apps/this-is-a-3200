import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { IdeaFeed } from './components/IdeaFeed';
import { IdeaDetails } from './components/IdeaDetails';
import { SubscriptionModal } from './components/SubscriptionModal';
import { AuthModal } from './components/AuthModal';
import { useAuth } from './hooks/useAuth';
import { useIdeas } from './hooks/useIdeas';

function App() {
  const [currentView, setCurrentView] = useState('feed');
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  const { user, login, logout, register } = useAuth();
  const { ideas, generateIdeas, loading } = useIdeas();

  useEffect(() => {
    if (ideas.length === 0) {
      generateIdeas();
    }
  }, []);

  const handleIdeaClick = (idea) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    
    if (user.subscriptionTier === 'free' && idea.premium) {
      setShowSubscriptionModal(true);
      return;
    }
    
    setSelectedIdea(idea);
    setCurrentView('details');
  };

  const handleUpgrade = (tier) => {
    // In a real app, this would integrate with payment processing
    const updatedUser = { ...user, subscriptionTier: tier };
    localStorage.setItem('ideaspark_user', JSON.stringify(updatedUser));
    window.location.reload();
  };

  const renderContent = () => {
    switch (currentView) {
      case 'details':
        return (
          <IdeaDetails 
            idea={selectedIdea} 
            onBack={() => setCurrentView('feed')}
            userTier={user?.subscriptionTier || 'free'}
          />
        );
      default:
        return (
          <IdeaFeed 
            ideas={ideas}
            loading={loading}
            onIdeaClick={handleIdeaClick}
            onRefresh={generateIdeas}
            userTier={user?.subscriptionTier || 'free'}
          />
        );
    }
  };

  return (
    <AppShell 
      user={user} 
      onLogin={() => setShowAuthModal(true)}
      onLogout={logout}
      onUpgrade={() => setShowSubscriptionModal(true)}
    >
      {renderContent()}
      
      {showSubscriptionModal && (
        <SubscriptionModal
          onClose={() => setShowSubscriptionModal(false)}
          onUpgrade={handleUpgrade}
          currentTier={user?.subscriptionTier || 'free'}
        />
      )}
      
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLogin={login}
          onRegister={register}
        />
      )}
    </AppShell>
  );
}

export default App;