# Local Postgres with pgvector. Built from the official postgres image plus the
# PGDG pgvector package (same extension Neon provides in production).
FROM postgres:16
RUN apt-get update \
 && apt-get install -y --no-install-recommends postgresql-16-pgvector \
 && rm -rf /var/lib/apt/lists/*
