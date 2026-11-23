-- ============================================================================
-- CRM Kancelarii Samorządu Studenckiego WSKZ
-- Skrypt bezpiecznego odzyskania bazowych Aktów Prawnych i Protokołów do Supabase
-- Klauzula ON CONFLICT DO NOTHING gwarantuje, że istniejące wpisy w chmurze
-- (np. wpisy dodane przez Agnieszkę) NIE zostaną nadpisane ani zdublowane.
-- Uruchom w: Supabase Dashboard -> SQL Editor -> Run
-- ============================================================================

-- 1. Odzyskanie bazowych Aktów Prawnych (public.official_documents)
INSERT INTO public.official_documents (
  organization_id,
  academic_year,
  code,
  title,
  category,
  body_type,
  document_date,
  effective_date,
  status,
  description,
  file_url,
  is_public
)
VALUES
  (
    'samorzad_wskz',
    '2026/2027',
    'STATUT/SS_WSKZ/2026',
    'Statut Samorządu Studenckiego Wyższej Szkoły Kształcenia Zawodowego',
    'Regulaminy i Statuty',
    'rada_samorzadu',
    '2026-10-01',
    '2026-10-01',
    'obowiazujacy',
    'Najwyższy akt prawa wewnątrzuczelnianego studentów WSKZ określający ustrój, organy, ordynację wyborczą oraz zasady reprezentowania studentów.',
    'https://drive.google.com/file/d/1dwE1WhkZPD0V8ervQJkwx2VIDgLxRiHW/view',
    true
  ),
  (
    'samorzad_wskz',
    '2026/2027',
    'REG/SS_WSKZ/SKN/01/2026',
    'Regulamin Rejestracji, Funkcjonowania i Dofinansowania Kół Naukowych WSKZ',
    'Regulaminy i Statuty',
    'zarzad',
    '2026-10-05',
    '2026-10-05',
    'obowiazujacy',
    'Zasady prowadzenia ewidencji 14 Studenckich Kół Naukowych WSKZ, procedury sprawozdawcze oraz kryteria przyznawania środków grantowych.',
    'https://docs.google.com/spreadsheets/d/1official_skn_registry_wskz/preview',
    true
  ),
  (
    'samorzad_wskz',
    '2026/2027',
    'UCHWAŁA/SS_WSKZ/ZS/01/2026',
    'Uchwała Zarządu Samorządu w sprawie powołania Prezydium i podziału zadań na kadencję 2026-2028',
    'Uchwały Zarządu',
    'zarzad',
    '2026-10-08',
    '2026-10-08',
    'obowiazujacy',
    'Uchwała określająca zakres obowiązków Przewodniczącej Agnieszki Rusnarczyk, Zastępcy Aleksandry Żerdzińskiej oraz Sekretarza Tomasza Bratkowskiego.',
    '',
    true
  ),
  (
    'samorzad_wskz',
    '2026/2027',
    'UCHWAŁA/SS_WSKZ/RS/01/2026',
    'Uchwała Rady Samorządu w sprawie zatwierdzenia ramowego planu pracy na rok akad. 2026/2027',
    'Uchwały Rady Samorządu',
    'rada_samorzadu',
    '2026-10-14',
    '2026-10-14',
    'obowiazujacy',
    'Przyjęcie kalendarza posiedzeń statutowych, powołanie Komisji Dydaktycznej oraz ram programowych Dni Adaptacyjnych dla studentów I roku.',
    '',
    true
  ),
  (
    'samorzad_wskz',
    '2026/2027',
    'ZARZ/SS_WSKZ/PRZEW/01/2026',
    'Zarządzenie Przewodniczącego w sprawie powołania Pełnomocnika ds. Praw Studenta WSKZ',
    'Zarządzenia Przewodniczącego',
    'zarzad',
    '2026-10-20',
    '2026-10-20',
    'obowiazujacy',
    'Powołanie dyżurów doradczych i procedury interwencyjnej dla studentów w sprawach stypendialnych, regulaminowych i dydaktycznych.',
    '',
    true
  ),
  (
    'samorzad_wskz',
    '2026/2027',
    'WNIOSEK/SS_WSKZ/OFIC/01/2026',
    'Wniosek do Władz Uczelni o wsparcie infrastrukturalne przestrzeni Coworkingowej dla kół naukowych',
    'Wnioski i Petycje',
    'zarzad',
    '2026-10-28',
    '2026-10-28',
    'obowiazujacy',
    'Oficjalne wystąpienie Kancelarii Samorządu do Prorektor ds. studenckich w sprawie adaptacji sali seminaryjnej na potrzeby spotkań projektowych.',
    '',
    false
  )
ON CONFLICT (organization_id, code) DO NOTHING;

-- 2. Odzyskanie bazowych Protokołów z Posiedzeń (public.meeting_protocols)
INSERT INTO public.meeting_protocols (
  organization_id,
  academic_year,
  protocol_number,
  meeting_code,
  meeting_date,
  meeting_time,
  location,
  body_type,
  title,
  chairperson,
  recorder,
  attendees_count,
  agenda,
  discussion_content,
  resolutions_summary,
  attendees_list,
  drive_folder_url,
  original_file_url,
  drive_url
)
VALUES
  (
    'samorzad_wskz',
    '2026/2027',
    'PROT/SS_WSKZ/ZS/01/2026',
    'P01',
    '2026-10-08',
    '18:00 - 19:45',
    'Biuro Samorządu WSKZ / Google Meet',
    'zarzad',
    'Protokół z I Posiedzenia Zarządu Samorządu Studenckiego WSKZ',
    'Agnieszka Rusnarczyk (Przewodnicząca RSS)',
    'Tomasz Bratkowski (Sekretarz RSS)',
    4,
    E'1. Otwarcie posiedzenia i stwierdzenie kworum.\n2. Przyjęcie regulaminu pracy Prezydium.\n3. Omówienie harmonogramu zebrań kół naukowych na semestr zimowy.\n4. Sprawy bieżące i wolne wnioski.',
    'Zarząd obradował w składzie 4 członków Zarządu. Przedyskutowano wnioski studentów dotyczące legitymacji i dostępu do biblioteki. Jednogłośnie podjęto uchwałę ZS/01/2026.',
    'Podjęto Uchwałę nr 01/2026 ws. podziału zadań w Prezydium.',
    '[{"name":"Agnieszka Rusnarczyk","role":"Przewodnicząca RSS","present":true},{"name":"Aleksandra Żerdzińska","role":"Zastępca Przewodniczącej","present":true},{"name":"Tomasz Bratkowski","role":"Sekretarz RSS","present":true},{"name":"Błażej Skakuj","role":"Członek Zarządu","present":true}]'::jsonb,
    'https://drive.google.com/drive/folders/1Zy3ebtmyqOTG6pvo_XFM9jb8KEbT8S8I',
    'https://drive.google.com/file/d/1dwE1WhkZPD0V8ervQJkwx2VIDgLxRiHW/view',
    'https://drive.google.com/drive/folders/1Zy3ebtmyqOTG6pvo_XFM9jb8KEbT8S8I'
  ),
  (
    'samorzad_wskz',
    '2026/2027',
    'PROT/SS_WSKZ/ZS/04/2026',
    'P04',
    '2026-11-02',
    '18:00 - 19:30',
    'Biuro Samorządu WSKZ / Google Meet',
    'zarzad',
    'Protokół z IV Posiedzenia Zarządu Samorządu Studenckiego WSKZ',
    'Agnieszka Rusnarczyk (Przewodnicząca RSS)',
    'Tomasz Bratkowski (Sekretarz RSS)',
    4,
    E'1. Otwarcie posiedzenia i stwierdzenie kworum.\n2. Podsumowanie działalności kół naukowych w październiku 2026.\n3. Ustalenia dotyczące Dnia Studenta i wydatków budżetowych.\n4. Wolne wnioski.',
    'Zarząd obradował w składzie 4 osób. Przedyskutowano raporty z MultiHuba, frekwencję na prelekcjach oraz korespondencję wychodzącą. Przyjęto ustalenia dotyczące harmonogramu zebrań.',
    'Zatwierdzenie planu spotkań merytorycznych kół na listopad 2026 oraz harmonogramu dyżurów.',
    '[{"name":"Agnieszka Rusnarczyk","role":"Przewodnicząca RSS","present":true},{"name":"Aleksandra Żerdzińska","role":"Zastępca Przewodniczącej","present":true},{"name":"Tomasz Bratkowski","role":"Sekretarz RSS","present":true},{"name":"Błażej Skakuj","role":"Członek Zarządu","present":true}]'::jsonb,
    'https://drive.google.com/drive/folders/1Zy3ebtmyqOTG6pvo_XFM9jb8KEbT8S8I',
    'https://drive.google.com/file/d/1dwE1WhkZPD0V8ervQJkwx2VIDgLxRiHW/view',
    'https://drive.google.com/drive/folders/1Zy3ebtmyqOTG6pvo_XFM9jb8KEbT8S8I'
  )
ON CONFLICT (organization_id, protocol_number) DO NOTHING;
