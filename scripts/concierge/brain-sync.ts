/**
 * Registers the concierge in CENTRAL-BRAIN (ADR-0002): its tools, its agent and its one-step workflow, at
 * BRAIN_DEFINITION_VERSION. Safe to run again: an identical definition re-registers cleanly, a changed one under the
 * same version is refused by the platform (bump the version).
 *
 *   npm run concierge:brain-sync                    register (needs CENTRAL_BRAIN_* in the environment)
 *   npm run concierge:brain-sync -- --create-project
 *       once, with CENTRAL_BRAIN_URL and CENTRAL_BRAIN_ADMIN_KEY: creates the `customer` project and prints its API
 *       key and signing secret ONCE. Store them as CENTRAL_BRAIN_API_KEY / CENTRAL_BRAIN_SIGNING_SECRET in the
 *       deployment's secret store. Nothing is written to disk.
 *
 * For the owner's own local testing on OpenCode Go (ADR-0002 amendment), set CENTRAL_BRAIN_INTERNAL_DEV=true: the
 * project is then created as `jabady-concierge-dev` (usageClass internal), separate from the customer project, and
 * config.ts refuses to use it outside this machine.
 *
 * Then it checks the project can actually be routed: a strong-tier route on a commercial runtime. It does not call
 * a model; the first real turn is the proof of inference (TESTING_AND_VALIDATION_REPORT.md).
 */
import { conciergeConfig, isLoopbackHost } from '../../src/concierge/config';
import { BrainClient } from '../../src/concierge/brain/client';
import { brainAgentDefinition, brainToolDefinitions, brainWorkflowDefinition, BRAIN_DEFINITION_VERSION } from '../../src/concierge/brain/definitions';

async function createProject() {
  const baseUrl = (process.env.CENTRAL_BRAIN_URL || '').replace(/\/$/, '');
  const adminKey = process.env.CENTRAL_BRAIN_ADMIN_KEY || '';
  const internalDev = process.env.CENTRAL_BRAIN_INTERNAL_DEV === 'true';
  if (internalDev && !isLoopbackHost(new URL(baseUrl || 'http://unset').hostname)) throw new Error('CENTRAL_BRAIN_INTERNAL_DEV needs a CENTRAL-BRAIN on this machine');
  const project = internalDev ? { name: 'jabady-concierge-dev', usageClass: 'internal' } : { name: 'jabady-concierge', usageClass: 'customer' };
  if (!baseUrl || !adminKey) throw new Error('--create-project needs CENTRAL_BRAIN_URL and CENTRAL_BRAIN_ADMIN_KEY');
  const res = await fetch(`${baseUrl}/admin/projects`, {
    method: 'POST',
    headers: { authorization: `Bearer ${adminKey}`, 'content-type': 'application/json' },
    body: JSON.stringify(project),
  });
  const body = (await res.json()) as { id?: string; apiKey?: string; signingSecret?: string; error?: string };
  if (!res.ok) throw new Error(`project creation failed (${res.status}): ${body.error ?? 'unknown'}`);
  console.log(`Created project ${body.id} (usageClass: ${project.usageClass}). Shown once, store them now:`);
  console.log(`CENTRAL_BRAIN_API_KEY=${body.apiKey}`);
  console.log(`CENTRAL_BRAIN_SIGNING_SECRET=${body.signingSecret}`);
}

async function sync() {
  const cfg = conciergeConfig().centralBrain;
  if (cfg.problem) throw new Error(`CENTRAL-BRAIN ${cfg.problem}`);
  const client = new BrainClient({ baseUrl: cfg.baseUrl, apiKey: cfg.apiKey });

  const health = await client.healthCheck();
  if (!health.ok) throw new Error(`CENTRAL-BRAIN is not ready: ${health.detail}`);

  const tools = brainToolDefinitions(cfg.callbackBaseUrl);
  for (const t of tools) await client.registerTool(t);
  await client.registerAgent(brainAgentDefinition());
  await client.registerWorkflow(brainWorkflowDefinition());
  console.log(`Registered ${tools.length} tools (callback ${tools[0]?.endpoint}), agent and workflow v${BRAIN_DEFINITION_VERSION}.`);

  const routes = await client.discoverModels();
  const strong = routes.filter((r) => r.tier === 'strong' && (cfg.internalDev || r.licence === 'commercial'));
  for (const r of routes) console.log(`  route ${r.tier.padEnd(6)} ${r.runtime}/${r.model} (${r.licence})`);
  if (!strong.length) {
    console.error('No permitted strong-tier route for this project: turns will be refused. Configure a commercial runtime in CENTRAL-BRAIN (ADR-0002).');
    process.exit(2);
  }
}

(process.argv.includes('--create-project') ? createProject() : sync()).catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
