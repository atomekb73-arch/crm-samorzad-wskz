-- ============================================================================
-- CRM Kancelarii Samorządu Studenckiego WSKZ
-- Schemat tabel Supabase dla Repozytorium Aktów Prawnych i Protokołów Posiedzeń
-- Uruchom w: Supabase Dashboard -> SQL Editor -> Run
-- ============================================================================

-- 1. Tabela Aktów Prawnych i Uchwał (public.official_documents)
CREATE TABLE IF NOT EXISTS public.official_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id text NOT NULL DEFAULT 'samorzad_wskz',
  academic_year text NOT NULL DEFAULT '2026/2027',
  code text NOT NULL,
  title text NOT NULL,
  category text NOT NULL DEFAULT 'Uchwały Zarządu',
  body_type text NOT NULL DEFAULT 'zarzad',
  document_date date NOT NULL DEFAULT CURRENT_DATE,
  effective_date date,
  status text NOT NULL DEFAULT 'obowiazujacy',
  description text DEFAULT '',
  file_url text DEFAULT '',
  storage_path text,
  is_public boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Indeksy wydajnościowe dla official_documents
CREATE INDEX IF NOT EXISTS idx_official_documents_org_year
  ON public.official_documents (organization_id, academic_year);

CREATE INDEX IF NOT EXISTS idx_official_documents_org_date
  ON public.official_documents (organization_id, document_date DESC);

CREATE UNIQUE INDEX IF NOT EXISTS idx_official_documents_org_code
  ON public.official_documents (organization_id, code);

-- 2. Tabela Protokołów z Posiedzeń (public.meeting_protocols)
CREATE TABLE IF NOT EXISTS public.meeting_protocols (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id text NOT NULL DEFAULT 'samorzad_wskz',
  academic_year text NOT NULL DEFAULT '2026/2027',
  protocol_number text NOT NULL,
  meeting_id text,
  meeting_code text DEFAULT 'P01',
  meeting_date date NOT NULL DEFAULT CURRENT_DATE,
  meeting_time text DEFAULT '18:00 - 20:00',
  location text DEFAULT 'Biuro Samorządu WSKZ / Google Meet',
  body_type text NOT NULL DEFAULT 'zarzad',
  title text NOT NULL,
  chairperson text DEFAULT 'Przewodnicząca RSS',
  recorder text DEFAULT 'Sekretarz RSS',
  attendees_count integer NOT NULL DEFAULT 0,
  agenda text DEFAULT '',
  discussion_content text DEFAULT '',
  resolutions_summary text DEFAULT '',
  attendees_list jsonb NOT NULL DEFAULT '[]'::jsonb,
  drive_folder_url text DEFAULT '',
  original_file_url text DEFAULT '',
  drive_url text DEFAULT '',
  storage_path text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Indeksy wydajnościowe dla meeting_protocols
CREATE INDEX IF NOT EXISTS idx_meeting_protocols_org_year
  ON public.meeting_protocols (organization_id, academic_year);

CREATE INDEX IF NOT EXISTS idx_meeting_protocols_org_date
  ON public.meeting_protocols (organization_id, meeting_date DESC);

CREATE UNIQUE INDEX IF NOT EXISTS idx_meeting_protocols_org_number
  ON public.meeting_protocols (organization_id, protocol_number);

-- 3. Uprawnienia tabel dla ról API (PostgREST)
GRANT SELECT, INSERT, UPDATE, DELETE ON public.official_documents TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.meeting_protocols TO anon, authenticated;

-- 4. Włączenie Row Level Security (RLS)
ALTER TABLE public.official_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_protocols ENABLE ROW LEVEL SECURITY;

-- 5. Polityki RLS dla public.official_documents (zakres Kancelarii: organization_id = 'samorzad_wskz')
DROP POLICY IF EXISTS "kancelaria_docs_select" ON public.official_documents;
CREATE POLICY "kancelaria_docs_select"
  ON public.official_documents
  FOR SELECT
  TO anon, authenticated
  USING (organization_id = 'samorzad_wskz');

DROP POLICY IF EXISTS "kancelaria_docs_insert" ON public.official_documents;
CREATE POLICY "kancelaria_docs_insert"
  ON public.official_documents
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (organization_id = 'samorzad_wskz');

DROP POLICY IF EXISTS "kancelaria_docs_update" ON public.official_documents;
CREATE POLICY "kancelaria_docs_update"
  ON public.official_documents
  FOR UPDATE
  TO anon, authenticated
  USING (organization_id = 'samorzad_wskz')
  WITH CHECK (organization_id = 'samorzad_wskz');

DROP POLICY IF EXISTS "kancelaria_docs_delete" ON public.official_documents;
CREATE POLICY "kancelaria_docs_delete"
  ON public.official_documents
  FOR DELETE
  TO anon, authenticated
  USING (organization_id = 'samorzad_wskz');

-- 6. Polityki RLS dla public.meeting_protocols (zakres Kancelarii: organization_id = 'samorzad_wskz')
DROP POLICY IF EXISTS "kancelaria_protocols_select" ON public.meeting_protocols;
CREATE POLICY "kancelaria_protocols_select"
  ON public.meeting_protocols
  FOR SELECT
  TO anon, authenticated
  USING (organization_id = 'samorzad_wskz');

DROP POLICY IF EXISTS "kancelaria_protocols_insert" ON public.meeting_protocols;
CREATE POLICY "kancelaria_protocols_insert"
  ON public.meeting_protocols
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (organization_id = 'samorzad_wskz');

DROP POLICY IF EXISTS "kancelaria_protocols_update" ON public.meeting_protocols;
CREATE POLICY "kancelaria_protocols_update"
  ON public.meeting_protocols
  FOR UPDATE
  TO anon, authenticated
  USING (organization_id = 'samorzad_wskz')
  WITH CHECK (organization_id = 'samorzad_wskz');

DROP POLICY IF EXISTS "kancelaria_protocols_delete" ON public.meeting_protocols;
CREATE POLICY "kancelaria_protocols_delete"
  ON public.meeting_protocols
  FOR DELETE
  TO anon, authenticated
  USING (organization_id = 'samorzad_wskz');

-- 7. Odświeżenie cache schematu PostgREST
NOTIFY pgrst, 'reload schema';
