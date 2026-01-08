
export type DestinationType = 'Famous' | 'Moderate' | 'Hidden';
export type CrowdLevel = 'Low' | 'Medium' | 'High';

export interface Destination {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  type: DestinationType;
  district: string;
  crowdScore: number; // 0-100
  culturalEquityScore: number; // 0-100
  coordinates: { lat: number; lng: number };
}

export interface UserPreferences {
  days: number;
  interests: string[];
  language: 'en' | 'hi' | 'ta';
  state: string;
  crowdTolerance: 'low' | 'medium' | 'high';
}

export interface ItineraryItem {
  id: string;
  time: string;
  location: string;
  activity: string;
  crowdLevel: number;
  type: DestinationType;
  logic: string; // Explains the AI decision
  alternativeId?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
