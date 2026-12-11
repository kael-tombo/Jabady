import { db } from '@/lib/db';
import { currentAdmin } from '@/concierge/admin-auth';
import { conciergeConfig } from '@/concierge/config';
import { Panel, Stat, Table, fmtDate } from '@/components/concierge/admin/ui';
import { SyncKnowledgeButton } from '@/components/concierge/admin/actions';

export const dynamic = 'force-dynamic';

export default async function Knowledge() {
  const admin = await currentAdmin();
  const cfg = conciergeConfig();
  const [docs, chunks, embedded] = await Promise.all([
    db.knowledgeDocument.findMany({ orderBy: [{ collection: 'asc' }, { title: 'asc' }], include: { _count: { select: { chunks: true } } } }),
    db.knowledgeChunk.count(),
    db.$queryRaw<{ n: bigint }[]>`SELECT count(*)::bigint AS n FROM knowledge_chunks WHERE embedding IS NOT NULL`,
  ]);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Documents" value={docs.length} />
        <Stat label="Chunks" value={chunks} />
        <Stat label="Embedded" value={Number(embedded[0]?.n ?? 0)} note={cfg.embeddings.provider === 'none' ? 'embeddings off — lexical retrieval' : cfg.embeddings.model} />
        <Stat label="Min relevance" value={cfg.retrieval.minScore} note={`top ${cfg.retrieval.topK}`} />
      </div>
      <Panel title="Verified corpus" action={<SyncKnowledgeButton canEdit={admin?.role === 'admin'} />}>
        <p className="mb-3 text-sm text-slate">
          The corpus is built from the typed content modules in <code className="font-mono">src/content</code> — the same source that renders the site.
          Edit content there, deploy, then sync. Only verified, public documents are retrievable.
        </p>
        <Table head={['Collection', 'Title', 'Lang', 'Chunks', 'Verification', 'Access', 'Version', 'Updated']}
          rows={docs.map((d) => [d.collection, <a key="u" href={d.url} className="text-accent-ink hover:underline">{d.title}</a>, d.language, d._count.chunks, d.verificationStatus, d.accessClass, <code key="v" className="font-mono text-xs">{d.version.slice(0, 8)}</code>, fmtDate(d.lastUpdated)])}
          empty="Not indexed yet. Run “Sync knowledge now” or npm run concierge:ingest. Until then the assistant uses the in-memory index." />
      </Panel>
    </div>
  );
}
