import React from 'react';
import { X, Check, Crown, Zap } from 'lucide-react';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';

export function SubscriptionModal({ onClose, onUpgrade, currentTier }) {
  const plans = [
    {
      id: 'pro',
      name: 'Pro',
      price: '$9',
      period: '/month',
      description: 'Perfect for serious entrepreneurs',
      icon: Crown,
      features: [
        'Enhanced validation metrics',
        'More canvas templates',
        'Priority idea generation',
        'Basic competitor analysis',
        'Email support'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$29',
      period: '/month',
      description: 'For scaling startups',
      icon: Zap,
      features: [
        'Everything in Pro',
        'Detailed competitor snapshots',
        'Market trend analysis',
        'Custom industry reports',
        'Priority support',
        'API access'
      ],
      popular: false
    }
  ];

  return (
    <Modal onClose={onClose} className="max-w-4xl">
      <div className="text-center mb-8">
        <h2 className="display text-text mb-4">Choose Your Plan</h2>
        <p className="body text-gray-600">
          Unlock the full potential of IdeaSpark with advanced features
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isCurrentTier = currentTier === plan.id;
          
          return (
            <div
              key={plan.id}
              className={`relative p-6 rounded-lg border-2 ${
                plan.popular
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 bg-surface'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <Icon className={`w-12 h-12 mx-auto mb-3 ${
                  plan.popular ? 'text-primary-500' : 'text-gray-400'
                }`} />
                <h3 className="heading text-text mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-4xl font-bold text-text">{plan.price}</span>
                  <span className="text-gray-500 ml-1">{plan.period}</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "primary" : "outline"}
                className="w-full"
                onClick={() => onUpgrade(plan.id)}
                disabled={isCurrentTier}
              >
                {isCurrentTier ? 'Current Plan' : `Upgrade to ${plan.name}`}
              </Button>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-8 text-sm text-gray-500">
        <p>All plans include a 7-day free trial. Cancel anytime.</p>
      </div>
    </Modal>
  );
}