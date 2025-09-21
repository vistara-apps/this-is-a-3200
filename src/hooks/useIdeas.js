import { useState, useCallback } from 'react';
import OpenAI from 'openai';

// Mock data for demonstration
const SAMPLE_IDEAS = [
  {
    ideaId: '1',
    title: 'AI-Powered Personal Finance Coach',
    description: 'An intelligent app that analyzes spending patterns and provides personalized financial advice using machine learning.',
    industry: 'Finance',
    marketScore: 85,
    trending: true,
    premium: false,
    searchVolume: '12,000',
    marketSize: '$2.4B',
    tags: ['AI', 'Personal Finance', 'Mobile App'],
    keyFeatures: [
      'Automated expense categorization',
      'Personalized savings goals',
      'Investment recommendations',
      'Bill reminder system'
    ],
    targetMarket: 'Young professionals aged 25-35 who struggle with financial planning',
    marketInsights: [
      {
        title: 'Growing Market',
        description: 'Personal finance app market expected to grow 15% annually'
      },
      {
        title: 'High Engagement',
        description: 'Users check finance apps 3x more than banking apps'
      }
    ],
    businessModelCanvas: {
      valueProposition: 'Automated financial coaching with personalized insights',
      customerSegments: 'Young professionals, millennials, new graduates',
      channels: 'Mobile app stores, social media marketing, financial blogs',
      revenueStreams: 'Freemium subscription, premium features, affiliate partnerships',
      keyResources: 'AI algorithms, financial data, user behavior analytics',
      keyPartners: 'Banks, credit card companies, investment platforms'
    },
    competitorAnalysis: [
      {
        name: 'Mint',
        description: 'Popular budgeting and expense tracking app',
        funding: '$170M',
        founded: '2006',
        stage: 'Acquired by Intuit'
      },
      {
        name: 'YNAB',
        description: 'Zero-based budgeting methodology app',
        funding: 'Bootstrapped',
        founded: '2004',
        stage: 'Profitable'
      }
    ]
  },
  {
    ideaId: '2',
    title: 'Virtual Reality Fitness Studio',
    description: 'Immersive VR fitness experiences that gamify workouts and connect users with virtual trainers.',
    industry: 'Healthcare',
    marketScore: 72,
    trending: false,
    premium: true,
    searchVolume: '8,500',
    marketSize: '$1.8B',
    tags: ['VR', 'Fitness', 'Gaming'],
    keyFeatures: [
      'Immersive workout environments',
      'Virtual personal trainers',
      'Multiplayer fitness challenges',
      'Progress tracking and analytics'
    ],
    targetMarket: 'Fitness enthusiasts and gamers aged 18-40',
    marketInsights: [
      {
        title: 'VR Adoption',
        description: 'VR fitness market growing 30% year-over-year'
      },
      {
        title: 'Home Fitness Trend',
        description: '73% prefer working out at home post-pandemic'
      }
    ],
    businessModelCanvas: {
      valueProposition: 'Gamified fitness experiences in virtual reality',
      customerSegments: 'Fitness enthusiasts, gamers, busy professionals',
      channels: 'VR platforms, fitness influencers, gaming communities',
      revenueStreams: 'Subscription model, content marketplace, equipment sales',
      keyResources: 'VR content library, motion tracking technology, trainer network',
      keyPartners: 'VR hardware manufacturers, fitness brands, content creators'
    }
  },
  {
    ideaId: '3',
    title: 'Sustainable Fashion Marketplace',
    description: 'A platform connecting eco-conscious consumers with sustainable fashion brands and second-hand clothing.',
    industry: 'E-commerce',
    marketScore: 68,
    trending: true,
    premium: false,
    searchVolume: '15,200',
    marketSize: '$3.1B',
    tags: ['Sustainability', 'Fashion', 'Marketplace'],
    keyFeatures: [
      'Brand sustainability scoring',
      'Carbon footprint calculator',
      'Style recommendation engine',
      'Circular economy rewards'
    ],
    targetMarket: 'Environmentally conscious consumers aged 22-45',
    marketInsights: [
      {
        title: 'Sustainable Demand',
        description: '67% of consumers consider sustainability when shopping'
      },
      {
        title: 'Second-hand Growth',
        description: 'Resale market growing 11x faster than traditional retail'
      }
    ],
    businessModelCanvas: {
      valueProposition: 'Curated sustainable fashion with transparency',
      customerSegments: 'Eco-conscious millennials, Gen-Z consumers',
      channels: 'Mobile app, social media, sustainability blogs',
      revenueStreams: 'Commission on sales, subscription for premium features',
      keyResources: 'Brand partnerships, sustainability database, recommendation engine',
      keyPartners: 'Sustainable brands, resale platforms, environmental organizations'
    }
  }
];

export function useIdeas() {
  const [ideas, setIdeas] = useState(SAMPLE_IDEAS);
  const [loading, setLoading] = useState(false);

  const generateIdeas = useCallback(async () => {
    setLoading(true);
    
    try {
      // In a real application, you would call the OpenAI API here
      // For demonstration, we'll simulate an API call with setTimeout
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For now, we'll just shuffle the existing ideas
      const shuffledIdeas = [...SAMPLE_IDEAS].sort(() => Math.random() - 0.5);
      setIdeas(shuffledIdeas);
      
    } catch (error) {
      console.error('Error generating ideas:', error);
      // Keep existing ideas on error
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    ideas,
    loading,
    generateIdeas
  };
}