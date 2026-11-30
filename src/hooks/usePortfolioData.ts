import { useMemo } from 'react';
import { portfolioRepository } from '../services/portfolioRepository';
import type { PortfolioSnapshot } from '../types/portfolio';

/**
 * Centralized hook providing validated, sorted, visibility-filtered portfolio data.
 * In future stages, this hook can seamlessly swap to an async query backed by
 * Supabase, Firebase, or a headless CMS via PortfolioRepository without rewriting UI.
 */
export function usePortfolioData(): PortfolioSnapshot {
  return useMemo(() => portfolioRepository.getSnapshot(), []);
}
