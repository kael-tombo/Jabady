# JABADY website and Jabady AI Concierge

The JABADY Consulting site (Next.js, Prisma, Postgres with pgvector) and its assistant: a chat, in French and English, that answers from the site's content, writes project briefs and passes requests to the team.

## Run it

```bash
npm install
docker compose up -d db          # Postgres on port 5433
cp .env.example .env.local       # then fill in what you need
npm run concierge:migrate-local  # create the tables
npm run concierge:ingest         # index the site's content
npm run dev
```

Set `NEXT_PUBLIC_CONCIERGE_ENABLED=true` to show the chat, and choose its brain with `CONCIERGE_BRAIN`:

| Value | Use |
|---|---|
| `anthropic` | Visitors. Needs `ANTHROPIC_API_KEY`. |
| `claude-code` | Your own testing on your machine, with your Claude Code sign-in. Refused in production. |
| `central-brain` | Through CENTRAL-BRAIN (see its integration guide). |

## Check it

| Command | What it checks |
|---|---|
| `npm test` | Unit tests and the retrieval evaluation |
| `npm run test:integration` | API, consent, approvals and admin, on real Postgres |
| `npm run concierge:eval` | 30 questions and 6 whole conversations on the real model. Uses your allowance or money. |

## Where things are

- `src/concierge/`: the assistant (`agent`, `knowledge`, `llm`, `brain`, `booking`)
- `src/components/concierge/`: the chat and admin interface; `src/app/admin/`: the team's area
- [Documents](docs/jabady-ai-concierge/README.md): start with the user stories (38), then the baseline and plan (39)
- [Worklog](worklog.md): what was done, when, and with what result
