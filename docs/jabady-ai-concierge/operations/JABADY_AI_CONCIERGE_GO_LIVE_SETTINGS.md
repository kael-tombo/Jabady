# Go-live settings: contact form and Jabady AI

| Field | Value |
|---|---|
| Purpose | The settings to create, in order, so the live site can receive enquiries and answer visitors |
| Status | Vercel project `jabady` had no environment variables on 2026-12-19. No step below has been run in production. |
| Last updated | 2026-12-19 |
| Sources | `src/concierge/config.ts`, `scripts/vercel-build.mjs`, `src/app/api/contact/route.ts`, `src/lib/email.ts` |

Every variable and its default is in document 33. This page lists only what must be set.

**Never put a secret in this repository (it is public), in a chat or in an email.** Enter it directly in Vercel: Project `jabady`, Settings, Environment Variables. Choose **Production only** for every value here, so that previews of unmerged work cannot reach real enquiries. Mark secrets as Sensitive. A change takes effect only after a redeploy.

## Step 1. Receive enquiries (do this first)

Until this is done, the contact form answers "We could not record your message right now" to everyone.

| Setting | Where it comes from | Secret |
|---|---|---|
| `DATABASE_URL` | Set by installing Neon from the Vercel Marketplace (pooled address) | Yes |
| `DATABASE_URL_UNPOOLED` | Set by the same installation (direct address) | Yes |
| `RESEND_API_KEY` | resend.com, API Keys, with sending access only | Yes |
| `EMAIL_FROM` | `Jabady Technology <an address on your domain>`. Verify the domain in Resend first: it gives DNS records to add | No |
| `CONTACT_EMAIL_TO` | The inbox that receives enquiries, in lowercase | No |

1. Install Neon and connect it to the `jabady` project for Production. Choose a region close to the site's Vercel functions.
2. Check that both `DATABASE_URL` names exist. With only one, the build stops on purpose and the current site stays live.
3. Add the three email settings.
4. Redeploy. The production build creates the tables and turns on pgvector.
5. Check: send one real message through https://www.jabady-ai.com/contact. It must arrive in the inbox.

## Step 2. Open the admin area

| Setting | How to create it | Secret |
|---|---|---|
| `CONCIERGE_ADMIN_SESSION_SECRET` | `openssl rand -base64 48` in Git Bash | Yes |
| `CONCIERGE_ADMIN_USERS` | `[{"email":"<your email>","role":"admin","passwordHash":"<hash>"}]`. The hash comes from `npm run concierge:hash-password -- "<password of 12 characters or more>"` | Yes |
| `CRON_SECRET` | `openssl rand -hex 32` in Git Bash. Without it, conversations are never deleted after 90 days, which the privacy policy promises | Yes |

1. Redeploy, then sign in at https://www.jabady-ai.com/admin. The enquiry sent in step 1 must be under Leads.
2. Open Knowledge and run the sync. It loads the website passages into the database.

## Step 3. Turn on Jabady AI

| Setting | Value | Secret |
|---|---|---|
| `ANTHROPIC_API_KEY` | platform.claude.com, API Keys. Use a key for this site only | Yes |
| `NEXT_PUBLIC_CONCIERGE_ENABLED` | `true` | No |

`CONCIERGE_BRAIN` can stay unset: the default, `anthropic`, is the right one. A Claude subscription does not cover this key: API use is billed separately.

Before switching on:

- [ ] **Set a monthly spend limit** in the Anthropic console. Each visitor address may send up to 10 messages a minute and 200 a day by default, and there is no limit across all visitors.
- [ ] **Read and approve the privacy policy** (`/legal/privacy`), ideally with a lawyer. It says messages are sent to Anthropic.
- [ ] Redeploy. `NEXT_PUBLIC_*` values are fixed at build time.

Then check:

- [ ] https://www.jabady-ai.com/api/v1/health shows `"status":"ok"`.
- [ ] One question in English and one in French get answers with sources. The Anthropic route has never answered yet (K1), so this is its first real test.
- [ ] Health shows the time of that answer under `lastSuccessfulInference`.
- [ ] The day after, the retention job has run: Vercel, Cron Jobs.

**To switch it off:** set `NEXT_PUBLIC_CONCIERGE_ENABLED` to `false` and redeploy. The contact form and the data are not affected.

### Expected cost

About **8 US cents per answer**, as an order of magnitude: nine local answers averaged 16,255 tokens read and 898 written, at the Opus 5.5 prices in `config.ts`. Those ran through Claude Code, which adds its own text, so measure the real figure after the first week. `CONCIERGE_ANTHROPIC_MODEL=claude-sonnet-5-5` halves the price per token; run the evaluation (`npm run concierge:eval`) before choosing it.

## Leave for later

| Setting | Why it can wait |
|---|---|
| `CONCIERGE_EMBEDDINGS_*` | Search works on words without it. In the held-out test on 2026-12-19, adding search by meaning moved correct results from 12 to 13 of 14 in English and 8 to 9 of 13 in French. It needs a paid provider |
| `NEXT_PUBLIC_CALENDLY_URL` or `GOOGLE_*` | Without booking, visitors can still write to the team |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Protects the site forms from robots. Set both or neither |

## Never set in Vercel

`CONCIERGE_BRAIN=claude-code`, `CENTRAL_BRAIN_INTERNAL_DEV` and `CONCIERGE_ARCHIVE_DIR` are for the owner's computer only.
