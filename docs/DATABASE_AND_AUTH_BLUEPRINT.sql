-- ============================================================================
-- IT ATLAS (KnowledgeBase Mind) — Production Relational Schema Blueprint
-- Target: PostgreSQL 16+ (Supabase / Google Cloud SQL / AlloyDB)
-- Auth: Google OAuth 2.0 / OIDC (via Supabase Auth, Firebase Auth, or NextAuth)
-- ============================================================================

-- 1. USERS & WORKSPACES (Multi-User + Google OAuth)
CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  google_sub      TEXT UNIQUE NOT NULL,
  email           TEXT UNIQUE NOT NULL,
  full_name       TEXT NOT NULL,
  avatar_url      TEXT,
  role            TEXT NOT NULL DEFAULT 'architect', -- 'viewer', 'architect', 'curator', 'admin'
  preferred_mode  TEXT NOT NULL DEFAULT 'architect', -- 'curious' | 'architect'
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_login_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. DOMAINS (Top-level IT taxonomy)
CREATE TABLE domains (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  short_name      TEXT NOT NULL,
  description     TEXT NOT NULL,
  color_hex       TEXT NOT NULL,
  icon_name       TEXT NOT NULL,
  display_order   INT NOT NULL DEFAULT 0
);

-- 3. CONCEPTS (Vendor-agnostic IT knowledge nodes)
CREATE TABLE concepts (
  id                  TEXT PRIMARY KEY,
  domain_id           TEXT NOT NULL REFERENCES domains(id) ON DELETE RESTRICT,
  name                TEXT NOT NULL,
  short_name          TEXT NOT NULL,
  level               TEXT NOT NULL CHECK (level IN ('Fundamental', 'Intermédio', 'Avançado')),
  paradigm            TEXT NOT NULL CHECK (paradigm IN ('Agnóstico', 'On-Prem', 'Cloud', 'Híbrido')),
  icon_name           TEXT NOT NULL,
  one_liner           TEXT NOT NULL,
  short_description   TEXT NOT NULL,
  why_it_exists       TEXT NOT NULL,
  business_analogy    TEXT NOT NULL,
  deep_dive           TEXT NOT NULL,
  historical_context  TEXT NOT NULL,
  how_it_works        JSONB NOT NULL DEFAULT '[]'::jsonb,
  real_world_examples JSONB NOT NULL DEFAULT '[]'::jsonb,
  key_takeaway        TEXT,
  search_vector       TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('portuguese', coalesce(name, '')), 'A') ||
    setweight(to_tsvector('portuguese', coalesce(short_description, '')), 'B') ||
    setweight(to_tsvector('portuguese', coalesce(deep_dive, '')), 'C')
  ) STORED,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_concepts_domain ON concepts(domain_id);
CREATE INDEX idx_concepts_search ON concepts USING GIN(search_vector);

-- 4. ALIASES & TAGS (Normalized many-to-many for ultra-fast relational search)
CREATE TABLE tags (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            TEXT UNIQUE NOT NULL,
  label           TEXT NOT NULL
);

CREATE TABLE concept_tags (
  concept_id      TEXT NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  tag_id          UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (concept_id, tag_id)
);

CREATE TABLE concept_aliases (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  concept_id      TEXT NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  alias           TEXT NOT NULL,
  UNIQUE(concept_id, alias)
);

-- 5. RELATIONAL GRAPH EDGES (Strict referential integrity — never broken!)
CREATE TABLE concept_relations (
  id              TEXT PRIMARY KEY,
  source_id       TEXT NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  target_id       TEXT NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  relation_type   TEXT NOT NULL CHECK (relation_type IN (
    'contains', 'connects_to', 'secures', 'runs_on', 'specializes_into',
    'implements', 'feeds_into', 'governs', 'protocol_of', 'compares_with'
  )),
  label           TEXT NOT NULL,
  explanation     TEXT NOT NULL,
  animated        BOOLEAN NOT NULL DEFAULT false,
  CONSTRAINT no_self_loop CHECK (source_id <> target_id),
  UNIQUE (source_id, target_id, relation_type)
);

CREATE INDEX idx_relations_source ON concept_relations(source_id);
CREATE INDEX idx_relations_target ON concept_relations(target_id);

-- 6. VENDORS & PRODUCTS (Vendor-specific concrete mappings)
CREATE TABLE vendors (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  brand_color     TEXT NOT NULL,
  logo_svg_key    TEXT NOT NULL
);

CREATE TABLE concept_vendor_mappings (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  concept_id      TEXT NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  vendor_id       TEXT NOT NULL REFERENCES vendors(id) ON DELETE RESTRICT,
  product_name    TEXT NOT NULL,
  role            TEXT NOT NULL,
  deployment_mode TEXT NOT NULL CHECK (deployment_mode IN ('Cloud', 'On-Prem', 'Híbrido', 'Open Source'))
);

-- 7. SUB-MAPS (Curated thematic maps & flows)
CREATE TABLE submaps (
  id                TEXT PRIMARY KEY,
  title             TEXT NOT NULL,
  subtitle          TEXT NOT NULL,
  description       TEXT NOT NULL,
  layout_direction  TEXT NOT NULL DEFAULT 'LR' CHECK (layout_direction IN ('LR', 'TB')),
  display_order     INT NOT NULL DEFAULT 0
);

CREATE TABLE submap_concepts (
  submap_id       TEXT NOT NULL REFERENCES submaps(id) ON DELETE CASCADE,
  concept_id      TEXT NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  node_order      INT NOT NULL DEFAULT 0,
  PRIMARY KEY (submap_id, concept_id)
);

-- 8. USE CASES, ARCHITECTURAL OPTIONS & USER IDEAS (Private per user or shared team folder)
CREATE TABLE use_cases (
  id                TEXT PRIMARY KEY,
  folder            TEXT NOT NULL,
  title             TEXT NOT NULL,
  summary           TEXT NOT NULL,
  business_context  TEXT NOT NULL,
  created_by        UUID REFERENCES users(id),
  is_public         BOOLEAN NOT NULL DEFAULT true,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE user_idea_notes (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  use_case_id     TEXT NOT NULL,
  title           TEXT NOT NULL,
  content         TEXT NOT NULL,
  kind            TEXT NOT NULL CHECK (kind IN ('Ideia', 'Dúvida', 'Decisão', 'Risco')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Example Recursive CTE for Multi-Hop Mind Map Traversal in PostgreSQL:
-- WITH RECURSIVE graph_walk AS (
--   SELECT id AS concept_id, 0 AS depth FROM concepts WHERE id = $1
--   UNION
--   SELECT CASE WHEN r.source_id = gw.concept_id THEN r.target_id ELSE r.source_id END, gw.depth + 1
--   FROM concept_relations r
--   JOIN graph_walk gw ON r.source_id = gw.concept_id OR r.target_id = gw.concept_id
--   WHERE gw.depth < 2
-- )
-- SELECT DISTINCT * FROM graph_walk;
