/**
 * Problem Service - Handles problem/issue related API calls
 */

import apiService from './api';
import { mockProblemAnalysis, simulateDelay } from './mockData';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';

export interface ProblemAnalysisRequest {
  type: 'pest' | 'disease' | 'nutrient' | 'drought' | 'flood' | 'other';
  title: string;
  description: string;
  affectedCrop?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  photos: File[];
  location?: { lat: number; lng: number };
}

export interface ProblemAnalysisResponse {
  detectedProblem: string;
  confidence: number;
  severity: string;
  description: string;
  symptoms: string[];
  treatments: Array<{
    type: string;
    name: string;
    description: string;
    effectiveness: number;
  }>;
  prevention: string[];
  recommendedProducts: Array<{
    name: string;
    price: number;
    supplier: string;
    rating: number;
  }>;
  estimatedDamage: string;
  timeToAct: string;
}

export interface Problem {
  id: string;
  type: string;
  title: string;
  description: string;
  affectedCrop?: string;
  severity: string;
  photos?: string[];
  dateReported: string;
  status: 'open' | 'in-progress' | 'resolved';
  aiAnalysis?: ProblemAnalysisResponse;
}

class ProblemService {
  /**
   * Analyze problem with AI
   */
  async analyzeProblem(
    request: ProblemAnalysisRequest,
    onProgress?: (progress: number) => void
  ): Promise<{ success: boolean; data?: ProblemAnalysisResponse; error?: string }> {
    try {
      // If no photos, return error
      if (!request.photos || request.photos.length === 0) {
        return {
          success: false,
          error: 'At least one photo is required for analysis',
        };
      }

      // Use mock data if enabled
      if (USE_MOCK_DATA) {
        // Simulate progress
        if (onProgress) {
          await simulateDelay(500);
          onProgress(25);
          await simulateDelay(800);
          onProgress(50);
          await simulateDelay(700);
          onProgress(75);
          await simulateDelay(600);
          onProgress(100);
        }

        // Return mock data based on type
        const mockData = mockProblemAnalysis[request.type as keyof typeof mockProblemAnalysis] || mockProblemAnalysis.pest;
        
        return {
          success: true,
          data: mockData,
        };
      }

      // Real API call
      const result = await apiService.analyzeImage<ProblemAnalysisResponse>(
        request.photos[0],
        request.type as 'pest' | 'disease' | 'nutrient' | 'soil',
        {
          title: request.title,
          description: request.description,
          affectedCrop: request.affectedCrop,
          severity: request.severity,
          location: request.location,
        },
        onProgress
      );

      return result;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Analysis failed',
      };
    }
  }

  /**
   * Create a new problem report
   */
  async createProblem(problem: Omit<Problem, 'id'>): Promise<{ success: boolean; data?: Problem; error?: string }> {
    return apiService.post<Problem>('/problems', problem);
  }

  /**
   * Get all problems for current user
   */
  async getProblems(): Promise<{ success: boolean; data?: Problem[]; error?: string }> {
    return apiService.get<Problem[]>('/problems');
  }

  /**
   * Get a specific problem by ID
   */
  async getProblem(id: string): Promise<{ success: boolean; data?: Problem; error?: string }> {
    return apiService.get<Problem>(`/problems/${id}`);
  }

  /**
   * Update problem status
   */
  async updateProblemStatus(
    id: string,
    status: 'open' | 'in-progress' | 'resolved'
  ): Promise<{ success: boolean; data?: Problem; error?: string }> {
    return apiService.put<Problem>(`/problems/${id}/status`, { status });
  }

  /**
   * Delete a problem
   */
  async deleteProblem(id: string): Promise<{ success: boolean; error?: string }> {
    return apiService.delete(`/problems/${id}`);
  }
}

export const problemService = new ProblemService();
export default problemService;
