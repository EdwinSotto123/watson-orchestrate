/**
 * Soil Service - Handles soil analysis related API calls
 */

import apiService from './api';
import { mockSoilAnalysis, simulateDelay } from './mockData';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true';

export interface SoilAnalysisRequest {
  photo?: File;
  description?: string;
  location?: { lat: number; lng: number };
}

export interface SoilAnalysisResponse {
  soilType: string;
  confidence: number;
  characteristics: {
    texture: string;
    drainage: string;
    retention: string;
    workability: string;
    color: string;
  };
  advantages: string[];
  disadvantages: string[];
  recommendedCrops: Array<{
    name: string;
    suitability: string;
    icon: string;
  }>;
  improvements: Array<{
    action: string;
    description: string;
    benefit: string;
  }>;
  recommendedProducts: Array<{
    name: string;
    price: number;
    supplier: string;
    rating: number;
  }>;
}

export interface Land {
  id: string;
  name: string;
  area: number;
  soilType: string;
  topography: string;
  currentUse?: string;
  notes?: string;
  soilAnalysis?: SoilAnalysisResponse;
}

class SoilService {
  /**
   * Analyze soil with AI
   */
  async analyzeSoil(
    request: SoilAnalysisRequest,
    onProgress?: (progress: number) => void
  ): Promise<{ success: boolean; data?: SoilAnalysisResponse; error?: string }> {
    try {
      // Use mock data if enabled
      if (USE_MOCK_DATA) {
        // Simulate progress
        if (onProgress) {
          await simulateDelay(600);
          onProgress(20);
          await simulateDelay(700);
          onProgress(45);
          await simulateDelay(800);
          onProgress(70);
          await simulateDelay(600);
          onProgress(95);
          await simulateDelay(400);
          onProgress(100);
        }

        return {
          success: true,
          data: mockSoilAnalysis,
        };
      }

      // Real API calls
      // If photo is provided, use image analysis
      if (request.photo) {
        const result = await apiService.analyzeImage<SoilAnalysisResponse>(
          request.photo,
          'soil',
          {
            description: request.description,
            location: request.location,
          },
          onProgress
        );
        return result;
      }

      // If only description, use text-based analysis
      if (request.description) {
        return apiService.post<SoilAnalysisResponse>('/soil/analyze-text', {
          description: request.description,
          location: request.location,
        });
      }

      return {
        success: false,
        error: 'Either photo or description is required',
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Analysis failed',
      };
    }
  }

  /**
   * Create a new land/terrain entry
   */
  async createLand(land: Omit<Land, 'id'>): Promise<{ success: boolean; data?: Land; error?: string }> {
    return apiService.post<Land>('/lands', land);
  }

  /**
   * Get all lands for current user
   */
  async getLands(): Promise<{ success: boolean; data?: Land[]; error?: string }> {
    return apiService.get<Land[]>('/lands');
  }

  /**
   * Get a specific land by ID
   */
  async getLand(id: string): Promise<{ success: boolean; data?: Land; error?: string }> {
    return apiService.get<Land>(`/lands/${id}`);
  }

  /**
   * Update land information
   */
  async updateLand(id: string, land: Partial<Land>): Promise<{ success: boolean; data?: Land; error?: string }> {
    return apiService.put<Land>(`/lands/${id}`, land);
  }

  /**
   * Delete a land
   */
  async deleteLand(id: string): Promise<{ success: boolean; error?: string }> {
    return apiService.delete(`/lands/${id}`);
  }
}

export const soilService = new SoilService();
export default soilService;
