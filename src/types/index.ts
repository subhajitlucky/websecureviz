// Theme types
export type Theme = 'light' | 'dark';

// Security topic types
export interface SecurityTopic {
  name: string;
  path: string;
  covers: string[];
  visuals?: string[];
  riskLevel?: 'high' | 'medium' | 'low';
  status?: 'complete' | 'coming-soon';
}

// Exercise types
export interface Exercise {
  id: string;
  type: 'conceptual' | 'visual' | 'matching';
  question: string;
  options?: string[];
  answer?: string;
  explanation?: string;
}

// Flow diagram types
export interface FlowNode {
  id: string;
  label: string;
  type: 'source' | 'attack' | 'defense' | 'result' | 'normal' | 'request';
  position?: { x: number; y: number };
}

export interface FlowEdge {
  from: string;
  to: string;
  label?: string;
  type?: 'normal' | 'blocked' | 'allowed' | 'attack';
}

export interface FlowDiagram {
  id: string;
  title: string;
  description: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

// Navigation types
export interface NavItem {
  label: string;
  path: string;
  icon?: string;
  external?: boolean;
}

// Accessibility types
export interface AriaLabels {
  [key: string]: string;
}

// Learning path types
export interface LearningPath {
  id: string;
  title: string;
  description: string;
  prerequisites: string[];
  topics: SecurityTopic[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}
