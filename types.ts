
export enum ProjectStage {
  DISCOVERY = 'Discovery & Data Scraping',
  ANALYSIS = 'Due Diligence & ML Analysis',
  FINANCE = 'Financial Modeling & ROI',
  AUCTION = 'Auction Execution & Bidding',
  MANAGEMENT = 'Post-Acquisition & Portfolio'
}

export interface SoftwareTool {
  name: string;
  category: string;
  role: string;
  isAiPowered: boolean;
  description: string;
}

export interface BlueprintStage {
  id: string;
  title: ProjectStage;
  icon: string;
  description: string;
  softwareStack: SoftwareTool[];
  aiCapabilities: string[];
  riskFactor: number; // 1-10
}

export interface AIInsight {
  stage: string;
  summary: string;
  strategicAdvice: string;
  marketTrend: string;
}
