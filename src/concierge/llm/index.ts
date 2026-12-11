/**
 * Provider router (ADR-0001). Live chat runs on the Anthropic API only. With no
 * key the chain is empty and the orchestrator reports the assistant unavailable:
 * there is no mock, no scripted answer and no silent substitute provider.
 */
import { anthropicProvider } from './anthropic';
import type { LlmProvider } from './types';

export function providerChain(): LlmProvider[] {
  return [anthropicProvider()].filter((p) => p.available());
}

export type { LlmProvider } from './types';
