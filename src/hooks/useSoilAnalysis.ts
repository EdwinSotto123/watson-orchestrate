/**
 * Custom hook for soil analysis with AI
 */

import { useState } from 'react';
import soilService, { SoilAnalysisRequest, SoilAnalysisResponse } from '@/services/soilService';

interface UseSoilAnalysisReturn {
  analyze: (request: SoilAnalysisRequest) => Promise<SoilAnalysisResponse | null>;
  isAnalyzing: boolean;
  progress: number;
  error: string | null;
  result: SoilAnalysisResponse | null;
}

export const useSoilAnalysis = (): UseSoilAnalysisReturn => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SoilAnalysisResponse | null>(null);

  const analyze = async (request: SoilAnalysisRequest): Promise<SoilAnalysisResponse | null> => {
    setIsAnalyzing(true);
    setProgress(0);
    setError(null);
    setResult(null);

    try {
      const response = await soilService.analyzeSoil(request, (p) => {
        setProgress(p);
      });

      if (response.success && response.data) {
        setResult(response.data);
        return response.data;
      } else {
        setError(response.error || 'Analysis failed');
        return null;
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      return null;
    } finally {
      setIsAnalyzing(false);
      setProgress(100);
    }
  };

  return {
    analyze,
    isAnalyzing,
    progress,
    error,
    result,
  };
};

export default useSoilAnalysis;
