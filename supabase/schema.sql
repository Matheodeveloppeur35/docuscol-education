begin;

create table public.categories (
  id bigint generated always as identity primary key,
  nom text not null,
  slug text not null unique,
  description text,
  ordre integer not null default 0,
  parent_id bigint references public.categories (id)
);

create table public.documents (
  id bigint generated always as identity primary key,
  titre text not null,
  description text not null default '',
  categorie_id bigint not null references public.categories (id),
  format text not null,
  fichier text not null,
  statut text not null default 'brouillon'
    check (statut in ('brouillon', 'publie', 'archive')),
  date_creation timestamptz not null default now()
);

create index documents_categorie_id_idx
  on public.documents (categorie_id);

insert into public.categories (nom, slug, ordre) values
  ('Direction et administration', 'direction-administration', 1),
  ('Vie scolaire', 'vie-scolaire', 2),
  ('Discipline scolaire', 'discipline-scolaire', 3),
  ('Familles et autorisations', 'familles-autorisations', 4),
  ('Stages et périodes de formation en milieu professionnel (PFMP)', 'stages-pfmp', 5),
  ('Attestations et certifications', 'attestations-certifications', 6),
  ('Ressources PRONOTE', 'ressources-pronote', 7),
  ('Évaluation et accompagnement des enseignants', 'accompagnement-enseignants', 8),
  ('Conseils et instances scolaires', 'conseils-instances', 9),
  ('Documents pédagogiques', 'documents-pedagogiques', 10),
  ('Ressources humaines', 'ressources-humaines', 11),
  ('Santé, sécurité et accompagnement', 'sante-securite-accompagnement', 12);

commit;
