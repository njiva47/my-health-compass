export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  weight: number; // in kg
  height: number; // in cm
  dailySleepHours: number;
  bloodWork: BloodWork;
  createdAt: string;
  updatedAt: string;
}

export interface BloodWork {
  hemoglobin: number; // g/dL
  glucose: number; // mg/dL
  cholesterol: number; // mg/dL
  bloodPressure: string; // e.g., "120/80"
  testDate: string;
}

export interface HealthAdvice {
  category: 'nutrition' | 'sleep' | 'exercise' | 'general';
  title: string;
  content: string;
  recommendations: string[];
  priority: 'low' | 'medium' | 'high';
}

export interface SentimentAnalysis {
  sentiment: string;
  emotion: string;
  advice: string[];
  articles: string[];
  recommendations: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
