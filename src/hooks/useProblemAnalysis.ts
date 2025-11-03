/**
 * Custom hook for problem analysis with AI
 */

import { useState } from 'react';
import problemService, { ProblemAnalysisRequest, ProblemAnalysisResponse } from '@/services/problemService';

interface UseProblemAnalysisReturn {
  analyze: (request: ProblemAnalysisRequest) => Promise<ProblemAnalysisResponse | null>;
  isAnalyzing: boolean;
  progress: number;
  error: string | null;
  result: ProblemAnalysisResponse | null;
}

export const useProblemAnalysis = (): UseProblemAnalysisReturn => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ProblemAnalysisResponse | null>(null);

  const analyze = async (request: ProblemAnalysisRequest): Promise<ProblemAnalysisResponse | null> => {
    setIsAnalyzing(true);
    setProgress(0);
    setError(null);
    setResult(null);

    try {
      const response = await problemService.analyzeProblem(request, (p) => {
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

export default useProblemAnalysis;
