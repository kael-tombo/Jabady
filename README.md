# JABADY website and Jabady AI Concierge

The JABADY Technology site (Next.js, Prisma, Postgres with pgvector) and its assistant: a chat, in French and English, that answers from the site's content, writes project briefs and passes requests to the team.

See [the transformation report](docs/technology/IMPLEMENTATION_REPORT.md), [positioning](docs/technology/CORPORATE_POSITIONING.md) and [release guide](docs/technology/DEPLOYMENT_GUIDE.md). The bilingual catalog and local guide work without credentials. Keep private founder material outside this repository.

## Run Jabady AI on your machine

With Docker Desktop open and Claude Code signed in:

```bash
npm install
npm run concierge:local
```

Then open http://localhost:3000/ai-concierge. The command starts Postgres with pgvector and a local embedding model, creates the tables, indexes the site's pages and starts the site. No API key is needed. The first run downloads about 450 MB. Questions and matching public pages go to Claude through your own sign-in; embeddings stay on your machine. Options: `-- --port 3001`, `-- --brain central-brain`.

`/api/v1/health` shows whether search by meaning works (`knowledge.search`), and what to run if it does not.

## Run each part yourself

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
