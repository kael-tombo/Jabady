/**
 * Provider router: returns the configured chain of available providers.
 * The orchestrator tries them in order and falls back only when a provider
 * fails before streaming anything to the visitor.
 */
import { conciergeConfig, type LlmProviderId } from '../config';
import { anthropicProvider } from './anthropic';
import { opencodeGoProvider } from './opencode-go';
import { mockProvider } from './mock';
import type { LlmProvider } from './types';

const factories: Record<LlmProviderId, () => LlmProvider> = {
  anthropic: anthropicProvider,
  'opencode-go': () => opencodeGoProvider(),
  mock: () => mockProvider(),
};

export function providerChain(): LlmProvider[] {
  const chain = conciergeConfig().llm.chain.map((id) => factories[id]()).filter((p) => p.available());
  // In production the mock is used only when explicitly configured, never as a silent fallback.
  if (!chain.length && process.env.NODE_ENV !== 'production') return [mockProvider()];
  return chain;
}

export type { LlmProvider } from './types';
