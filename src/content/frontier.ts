import type { FrontierArea, FrontierStatus } from './types';

/**
 * Frontier technologies: where JABADY is heading over the next five to ten years.
 *
 * FACTUAL INTEGRITY: these areas sit outside the six delivered capability
 * domains unless their status says otherwise. "Exploring" areas must never be
 * described as services, past projects or client work. Promote an area to
 * "extending" or "delivering" only when that is true, and say which capability
 * already delivers the part that exists. The path entries are intentions.
 */
export const frontierAreas: FrontierArea[] = [
  {
    slug: 'edge-physical-ai',
    icon: 'radar',
    title: 'Edge & Physical AI',
    summary: 'AI that runs on site and in devices, where connectivity, latency or privacy rule out the cloud.',
    status: 'extending',
    whyItMatters:
      'Many of the most valuable decisions happen far from a data centre: at a conveyor, a pump, a camera or a vehicle. Running models locally keeps them working offline, fast and private. It is also the bridge between today’s industrial intelligence and tomorrow’s robots and intelligent devices.',
    focus: [
      { name: 'Model optimization for edge hardware', detail: 'Quantization, distillation and runtime choices that fit models onto constrained devices.' },
      { name: 'On-site vision and signal models', detail: 'Inspection, safety and condition monitoring that keep working when the link drops.' },
      { name: 'Edge fleet operations', detail: 'Deploying, monitoring and updating models across many devices as one operated system.' },
      { name: 'Multimodal sensing', detail: 'Combining cameras, vibration, acoustic and process signals into one view of an asset.' },
    ],
    buildsOn: ['applied-industrial-intelligence', 'ai-infrastructure-operations'],
    industries: ['industrial-infrastructure'],
    path: {
      now: 'Edge AI and industrial IoT are part of the Applied & Industrial Intelligence capability today.',
      next: 'Operating models across fleets of edge devices as a single managed system.',
      later: 'The software layer for robots and intelligent devices.',
    },
  },
  {
    slug: 'next-generation-ai-data',
    icon: 'sparkles',
    title: 'Next-generation AI & Data',
    summary: 'Agentic, multimodal and private AI, on data foundations built to last a decade.',
    status: 'extending',
    whyItMatters:
      'AI is moving from answering questions to carrying out work, from text to images, audio and sensor data, and from public APIs towards models that run privately inside the organization. Each step raises the bar for data quality, governance and evaluation. The organizations that benefit will be the ones whose data and controls are ready.',
    focus: [
      { name: 'Accountable agentic systems', detail: 'Agents that complete multi-step work with bounded autonomy, approvals and a full audit trail.' },
      { name: 'Multimodal AI', detail: 'Models that read documents, images, audio and telemetry together.' },
      { name: 'Private and small models', detail: 'On-premise and sovereign deployments where data cannot leave the organization.' },
      { name: 'Synthetic and privacy-preserving data', detail: 'Training and testing with data that protects the people and businesses behind it.' },
      { name: 'Data products', detail: 'Governed, reusable data assets that several teams and systems can rely on.' },
    ],
    buildsOn: ['enterprise-ai-engineering', 'data-intelligence-engineering'],
    industries: ['enterprise-operations', 'specialized-ecosystems'],
    path: {
      now: 'Agents, retrieval and data engineering are offered today through Enterprise AI Engineering and Data & Intelligence Engineering.',
      next: 'Private and multimodal model deployments for organizations with strict data constraints.',
      later: 'AI systems that operate whole processes, with human accountability designed in.',
    },
  },
  {
    slug: 'energy-climate-technology',
    icon: 'zap',
    title: 'Energy & Climate Technology',
    summary: 'Intelligence for energy systems: assets, grids, storage and the measurement of emissions.',
    status: 'extending',
    whyItMatters:
      'Electrification, renewables and storage make energy systems more distributed and more variable. Operating them well needs forecasting, asset intelligence and control software, while growing reporting requirements increase the need for measured, auditable emissions data.',
    focus: [
      { name: 'Asset monitoring and forecasting', detail: 'Condition, availability and load forecasting for generation and distribution assets.' },
      { name: 'Storage analytics', detail: 'Battery health, degradation and dispatch insight.' },
      { name: 'Grid-edge and microgrid software', detail: 'Coordinating distributed generation, storage and demand.' },
      { name: 'Emissions data', detail: 'Measured rather than estimated emissions, with a trail an auditor can follow.' },
    ],
    buildsOn: ['applied-industrial-intelligence', 'data-intelligence-engineering'],
    industries: ['industrial-infrastructure'],
    path: {
      now: 'Asset monitoring and load forecasting for energy operations are part of what we offer today through Applied & Industrial Intelligence and Data & Intelligence Engineering.',
      next: 'Storage and microgrid analytics.',
      later: 'Optimization and control software for distributed energy systems.',
    },
  },
  {
    slug: 'robotics-autonomous-systems',
    icon: 'bot',
    title: 'Robotics & Autonomous Systems',
    summary: 'Perception, coordination and integration software for robots that work alongside people.',
    status: 'exploring',
    whyItMatters:
      'Robots are moving out of fenced industrial cells into variable places: warehouses, mines, farms and hospitals. The hardest problems there are increasingly software problems: perceiving messy environments, behaving safely around people, and connecting robot fleets to the systems that plan the work. They are close relatives of the data and AI problems we solve today, applied to machines that act.',
    focus: [
      { name: 'Robot perception', detail: 'Vision and sensor fusion for unstructured, changing environments.' },
      { name: 'Fleet orchestration', detail: 'Connecting robot fleets to warehouse, maintenance and enterprise planning systems.' },
      { name: 'Simulation and digital twins', detail: 'Testing behaviour and layouts before anything moves on site.' },
      { name: 'Safe human–robot operation', detail: 'Supervision, override and audit designed in from the start.' },
      { name: 'ROS 2 integration', detail: 'Working with the open robotics software ecosystem rather than around it.' },
    ],
    buildsOn: ['applied-industrial-intelligence', 'enterprise-ai-engineering', 'enterprise-software-integration'],
    industries: ['industrial-infrastructure', 'enterprise-operations'],
    path: {
      now: 'A research direction. We are building knowledge and looking for hardware and research partners. A reference design for connecting robot fleets to enterprise systems is published in Labs.',
      next: 'A working version of that integration in simulation, built with a robotics partner.',
      later: 'Robotics integration and perception offered as a capability, once delivered with a partner.',
    },
  },
  {
    slug: 'embedded-systems-electronics',
    icon: 'cpu',
    title: 'Embedded Systems & Electronics',
    summary: 'Firmware, sensing and device design that put intelligence into the hardware itself.',
    status: 'exploring',
    whyItMatters:
      'More intelligence will run inside devices rather than in data centres: sensors that classify what they measure, controllers that decide locally, products that improve through over-the-air updates. Doing this well means designing hardware, firmware and cloud software as one system, which software-only teams rarely do.',
    focus: [
      { name: 'Embedded firmware', detail: 'Real-time operating systems and embedded Linux for reliable, updatable devices.' },
      { name: 'Sensing and signal design', detail: 'Choosing and conditioning sensors so the data is worth modelling.' },
      { name: 'TinyML', detail: 'Machine learning that runs on microcontrollers within tight power budgets.' },
      { name: 'Connectivity and OTA updates', detail: 'Secure provisioning, telemetry and remote updates for devices in the field.' },
      { name: 'Hardware–software co-design', detail: 'Electronics and enclosure design with specialist partners, integrated with the software from day one.' },
    ],
    buildsOn: ['applied-industrial-intelligence', 'ai-infrastructure-operations'],
    industries: ['industrial-infrastructure', 'specialized-ecosystems'],
    path: {
      now: 'Sensor integration and telemetry pipelines are part of today’s Industrial IoT work. Device and electronics design are a research direction, not yet offered. Our notes on designing sensing for useful data are published in Insights.',
      next: 'Prototype sensing devices in Labs, built with hardware partners.',
      later: 'End-to-end connected product engineering, from circuit board to cloud.',
    },
  },
  {
    slug: 'quantum-technologies',
    icon: 'atom',
    title: 'Quantum Technologies',
    summary: 'Quantum-safe security now, and readiness for quantum computing where it will genuinely help.',
    status: 'exploring',
    whyItMatters:
      'Two timelines matter. For cryptography, data encrypted today can be recorded now and decrypted later, and post-quantum standards have been published, so migration is already an engineering task. For computing, practical advantage in optimization, simulation and materials is still emerging; the value today lies in knowing which problems could qualify, without investing ahead of the evidence.',
    focus: [
      { name: 'Post-quantum cryptography migration', detail: 'Inventorying where cryptography is used and building the agility to replace it.' },
      { name: 'Quantum readiness assessment', detail: 'Identifying which optimization or simulation problems could benefit, and when.' },
      { name: 'Quantum-inspired optimization', detail: 'Classical algorithms from quantum research that help with scheduling and routing today.' },
      { name: 'Hybrid quantum–classical workflows', detail: 'Experiments on cloud quantum hardware, wired into ordinary software.' },
    ],
    buildsOn: ['ai-infrastructure-operations', 'data-intelligence-engineering'],
    industries: ['enterprise-operations', 'industrial-infrastructure', 'specialized-ecosystems'],
    path: {
      now: 'A research direction, focused on post-quantum migration and quantum-inspired optimization. Our method for post-quantum cryptography inventories is published in Insights.',
      next: 'Tooling that automates parts of a cryptography inventory, prototyped in Labs.',
      later: 'Quantum readiness and optimization engagements, where the evidence supports them.',
    },
  },
];

/** Label and plain-language promise for each status, shown wherever a status appears. */
export const frontierStatus: Record<FrontierStatus, { label: string; meaning: string }> = {
  delivering: { label: 'Delivering', meaning: 'Offered to clients today, by people who have done it.' },
  extending: { label: 'Extending', meaning: 'Grows directly out of capabilities we deliver today. Parts of it are available now.' },
  exploring: { label: 'Exploring', meaning: 'A research direction. We are building knowledge and partnerships; it is not offered as a service yet.' },
};

export function getFrontierArea(slug: string) {
  return frontierAreas.find((a) => a.slug === slug);
}

/** Frontier areas that grow out of a capability, or that apply to an industry family. */
export function getFrontierFor(kind: 'capability' | 'industry', id: string) {
  return frontierAreas.filter((a) => (kind === 'capability' ? a.buildsOn : a.industries).includes(id));
}
