import {
  Brain, Database, Code2, Workflow, Server, Factory, Layers, ShieldCheck, LineChart,
  Network, Users, MessagesSquare, Compass, Gauge, Cpu, FileText, FlaskConical, Building2, Globe2, Bot, Atom, Zap, Radar, Sparkles,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '@/content/types';

const map: Record<IconName, LucideIcon> = {
  brain: Brain, database: Database, code: Code2, workflow: Workflow, server: Server, factory: Factory,
  layers: Layers, shield: ShieldCheck, chart: LineChart, network: Network, users: Users,
  message: MessagesSquare, compass: Compass, gauge: Gauge, cpu: Cpu, file: FileText,
  flask: FlaskConical, building: Building2, globe: Globe2,
  bot: Bot, atom: Atom, zap: Zap, radar: Radar, sparkles: Sparkles,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const C = map[name];
  return <C aria-hidden className={className} strokeWidth={1.5} />;
}
