
import { ProjectStage, BlueprintStage } from './types';

export const BLUEPRINT_STAGES: BlueprintStage[] = [
  {
    id: 'stg-1',
    title: ProjectStage.DISCOVERY,
    icon: '🔍',
    description: 'Aggregating raw data from thousands of county tax offices and public records.',
    softwareStack: [
      { name: 'Python/Scrapy', category: 'Dev', role: 'Web Scraping', isAiPowered: false, description: 'Extracts data from outdated county websites.' },
      { name: 'Apify', category: 'SaaS', role: 'Automation', isAiPowered: true, description: 'Handles complex cloud-based crawling tasks.' },
      { name: 'PublicData.com', category: 'Data', role: 'Source', isAiPowered: false, description: 'Centralized access to US public records.' }
    ],
    aiCapabilities: [
      'OCR for scanning paper-based tax rolls',
      'Entity recognition in unstructured documents',
      'Automated address validation'
    ],
    riskFactor: 4
  },
  {
    id: 'stg-2',
    title: ProjectStage.ANALYSIS,
    icon: '🧪',
    description: 'Filtering thousands of properties down to a shortlist using deep-learning risk assessment.',
    softwareStack: [
      { name: 'GIS Mapping', category: 'Mapping', role: 'Visual Analysis', isAiPowered: false, description: 'Spatial data visualization of property lines.' },
      { name: 'Zillow API', category: 'Data', role: 'Market Val', isAiPowered: true, description: 'Estimates property values and market trends.' },
      { name: 'PropStream', category: 'Real Estate', role: 'Deep Dive', isAiPowered: true, description: 'Comprehensive property ownership and lien history.' }
    ],
    aiCapabilities: [
      'Computer Vision to assess roof/yard quality from satellite images',
      'Propensity scoring for redemption probability',
      'Neighborhood sentiment analysis'
    ],
    riskFactor: 8
  },
  {
    id: 'stg-3',
    title: ProjectStage.FINANCE,
    icon: '📈',
    description: 'Calculating exact ROI based on interest rates, penalties, and potential foreclosure costs.',
    softwareStack: [
      { name: 'Excel/Google Sheets', category: 'Classic', role: 'Core Logic', isAiPowered: false, description: 'Custom financial modeling.' },
      { name: 'Stripe/Plaid', category: 'FinTech', role: 'Funds Flow', isAiPowered: false, description: 'Verifying liquidity for auction participation.' }
    ],
    aiCapabilities: [
      'Monte Carlo simulations for ROI forecasting',
      'Clustering algorithms for sub-market yield grouping',
      'Automated tax bill reconciliation'
    ],
    riskFactor: 5
  },
  {
    id: 'stg-4',
    title: ProjectStage.AUCTION,
    icon: '🔨',
    description: 'Executing bids in real-time auctions across multiple jurisdictions.',
    softwareStack: [
      { name: 'RealAuction', category: 'Platform', role: 'Execution', isAiPowered: false, description: 'The standard platform for online tax lien auctions.' },
      { name: 'GovEase', category: 'Platform', role: 'Execution', isAiPowered: false, description: 'Popular auction host for Southern US states.' },
      { name: 'Auto-Bid Scripts', category: 'Custom', role: 'High Freq', isAiPowered: true, description: 'Executes bids based on predefined profit margins.' }
    ],
    aiCapabilities: [
      'Game theory models for optimal bidding strategies',
      'Real-time auction competitor tracking',
      'Anomaly detection for bidding wars'
    ],
    riskFactor: 9
  },
  {
    id: 'stg-5',
    title: ProjectStage.MANAGEMENT,
    icon: '🏰',
    description: 'Tracking the redemption period, legal notices, and the foreclosure process.',
    softwareStack: [
      { name: 'Buildium', category: 'Management', role: 'Operations', isAiPowered: false, description: 'Property management if deed is acquired.' },
      { name: 'ProTitleUSA', category: 'Legal', role: 'Title Clearing', isAiPowered: true, description: 'Automated title search and risk flagging.' },
      { name: 'Clio', category: 'Legal', role: 'Process Tracking', isAiPowered: false, description: 'Managing the legal timeline for foreclosure.' }
    ],
    aiCapabilities: [
      'Legal document generator for "Quiet Title" actions',
      'Automated reminder systems for statutory deadlines',
      'Asset performance reporting'
    ],
    riskFactor: 3
  }
];
