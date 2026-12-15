import { conciergeConfig } from '../config';
import { anthropicProvider } from './anthropic';
import { centralBrainProvider } from './central-brain';
import { claudeCodeProvider } from './claude-code';
import type { LlmProvider } from './types';

/**
 * The one brain CONCIERGE_BRAIN names, if it is configured. Never a chain of substitutes: a brain that is selected
 * but not configured leaves the list empty, and the concierge says it is unavailable (ADR-0001, ADR-0002).
 */
export function providerChain(): LlmProvider[] {
  const brains = { anthropic: anthropicProvider, 'central-brain': centralBrainProvider, 'claude-code': claudeCodeProvider };
  return [brains[conciergeConfig().llm.provider]()].filter((p) => p.available());
}

export type { LlmProvider } from './types';
