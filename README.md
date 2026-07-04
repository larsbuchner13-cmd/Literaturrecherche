# Literaturrecherche

Wissenschaftliches Literatur-Recherche-Tool: PDFs als Quellen hochladen, per
Chat befragen, Quellen vergleichen und zitierfähige Textentwürfe für eine
eigene Arbeit synthetisieren.

## Stack

- Next.js (App Router) + TypeScript
- PostgreSQL auf [Neon](https://neon.tech) mit `pgvector`-Extension
- Prisma ORM (Driver Adapter `@prisma/adapter-neon`)
- Voyage AI (Embeddings)
- Anthropic API / Claude (Q&A, Vergleich, Synthese)

## Setup

### 1. Neon-Projekt anlegen

1. Auf [neon.tech](https://neon.tech) ein neues Projekt erstellen.
2. Im Neon-Dashboard unter **SQL Editor** ausführen:
   ```sql
   CREATE EXTENSION IF NOT EXISTS vector;
   ```
   (Prisma versucht dies zusätzlich automatisch über die
   `extensions = [pgvector]`-Deklaration in `prisma/schema.prisma`
   während `prisma migrate dev`, das manuelle Ausführen ist aber die
   zuverlässigste Variante.)
3. Zwei Connection-Strings aus dem Dashboard kopieren:
   - **Pooled connection** (Hostname endet auf `-pooler`) → `DATABASE_URL`
   - **Direct connection** → `DIRECT_URL` (wird für Migrationen benötigt,
     da pgBouncer/Transaction-Pooling keine Advisory-Locks unterstützt)

### 2. Environment-Variablen

```bash
cp .env.example .env
```

Dann in `.env` ausfüllen:

| Variable            | Zweck                                        |
| ------------------- | --------------------------------------------- |
| `DATABASE_URL`      | Neon, gepoolte Verbindung (Laufzeitbetrieb)   |
| `DIRECT_URL`        | Neon, direkte Verbindung (Migrationen)        |
| `VOYAGE_API_KEY`    | Embeddings über die Voyage AI API             |
| `ANTHROPIC_API_KEY` | Claude für Q&A, Vergleich, Synthese           |
| `APP_PASSWORD`      | Einfacher Passwortschutz für die gesamte App  |

### 3. Installation & Migration

```bash
npm install
npm run db:migrate   # erstellt die initiale Migration + CREATE EXTENSION vector
```

### 4. Lokal starten

```bash
npm run dev
```

Die App fragt beim ersten Aufruf nach `APP_PASSWORD` (Cookie-basierter
Login unter `/login`, siehe `src/proxy.ts`).

## Datenmodell

Siehe `prisma/schema.prisma`:

- `Project` – Sammlung pro Forschungsfrage/Kapitel
- `Document` – hochgeladenes PDF mit Metadaten (Titel, Autoren, Jahr) und
  Verarbeitungsstatus (`PENDING → EXTRACTING → EMBEDDING → READY`/`ERROR`)
- `Chunk` – Textabschnitt mit Seitenzahl + pgvector-Embedding
  (`Unsupported("vector(1024)")`, Zugriff nur über Raw SQL)
- `Conversation` / `Message` – Chat-Verlauf pro Projekt
- `Citation` – verknüpft eine Antwort-`Message` mit den verwendeten `Chunk`s

## Deployment (Vercel)

Alle Variablen aus `.env.example` als Environment Variables im
Vercel-Projekt hinterlegen. Der `postinstall`-Hook führt `prisma generate`
automatisch beim Build aus; Migrationen (`npm run db:deploy`) müssen vor
oder während des Deployments separat gegen `DIRECT_URL` laufen.

## Phasenplan

1. ✅ Setup: Next.js, Prisma-Schema, Neon-Verbindung, pgvector
2. PDF-Upload & Chunking-Pipeline
3. Embedding-Pipeline (Voyage AI)
4. Vektorsuche & Basis-Chat
5. Zuverlässige Quellenangaben (Dokument + Seite)
6. Quellenvergleich
7. Synthese-/Schreibmodus
8. Literaturliste/Export
