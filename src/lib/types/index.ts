export interface Agent {
  id: string;
  name: string;
  role: 'MLR' | 'Strategy' | 'Creative' | 'Media' | 'Research' | 'Account' | 'UX/UI';
  avatar: string;
  icon: string;
  tagline: string;
  specialties: string[];
  humanMentor: {
    name: string;
    credentials: string;
    photoUrl: string;
    specialties: string[];
    yearsExperience: number;
  };
  personality: {
    coffeeOrder: string;
    tvShow: string;
    spiritAnimal: string;
    superpower: string;
    warStory: string;
    workingStyle: string;
  };
  expertise: {
    primary: string[];
    secondary: string[];
    learning: string[];
  };
  knowledge: {
    lastUpdate: string;
    recentLearning: string[];
    confidenceAreas: string[];
    escalationTriggers: string[];
  };
  pricing: {
    baseRate: number;
    complexity: number;
  };
  stats: {
    projectsCompleted?: number;
    rating: number;
    successMetric: string;
    timesSaved?: string;
  };
}

export interface AgentCustomization {
  avatar: string;
  communicationStyle: 'encouraging-teacher' | 'direct-efficient' | 'collaborative-detailed';
  supportIntensity: 'learning-mode' | 'active-partner' | 'expert-level';
  humorLevel: 'professional-only' | 'light-professional' | 'friendly-casual';
  primaryFocus: string;
  learningGoals: string[];
}

export interface ProjectTemplate {
  id: string;
  name: string;
  description: string;
  estimatedHours: number;
  estimatedWeeks: number;
  commonDeliverables: string[];
  successMetrics: string[];
  humanReviewPoints: string[];
  phases: string[];
  baseCost: number;
  category: 'launch' | 'optimization' | 'research' | 'creative' | 'compliance';
}

export interface ChatMessage {
  id: string;
  sender: 'agent' | 'user' | 'system';
  content: string;
  timestamp: Date;
  confidence?: number;
  humanValidated?: boolean;
  knowledgeSource?: string[];
  escalated?: boolean;
  deliverable?: DocumentDeliverable;
}

export interface DocumentDeliverable {
  id: string;
  title: string;
  type: 'guide' | 'checklist' | 'strategy' | 'brief' | 'analysis';
  pages: number;
  previewUrl: string;
  downloadUrl: string;
  created: Date;
  humanReviewed: boolean;
}

export interface DemoState {
  currentStep: number;
  selectedAgent?: Agent;
  customization?: AgentCustomization;
  selectedTemplate?: ProjectTemplate;
  messages: ChatMessage[];
  completedDocument?: DocumentDeliverable;
}

export interface PricingBreakdown {
  agentTime: number;
  humanReview: number;
  platformFee: number;
  total: number;
  savings: number;
  traditionalAgencyCost: number;
}