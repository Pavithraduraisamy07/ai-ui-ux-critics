export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Issue {
  title: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  recommendation: string;
}

export interface Suggestion {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
}

export interface AnalysisResult {
  id: string;
  userId: string;
  imagePath: string;
  overallScore: number;
  visualDesignScore: number;
  usabilityScore: number;
  accessibilityScore: number;
  layoutScore: number;
  typographyScore: number;
  colorScore: number;
  summary: string;
  strengths: string[];
  issues: Issue[];
  suggestions: Suggestion[];
  createdAt: string;
}

export interface DashboardStats {
  totalAnalyses: number;
  averageScore: number;
  bestScore: number;
  recentAnalyses: AnalysisResult[];
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
}
