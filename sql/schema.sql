create extension if not exists pgcrypto;

create table if not exists recipes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  source_url text,
  note text,
  tags text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (btrim(title) <> ''),
  check (source_url is null or btrim(source_url) <> '')
);

create unique index if not exists recipes_source_url_unique_idx
on recipes (source_url)
where source_url is not null;

create index if not exists recipes_created_idx
on recipes (created_at desc, id desc);

create index if not exists recipes_tags_idx
on recipes using gin (tags);

create index if not exists recipes_source_url_idx
on recipes (source_url);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists recipes_set_updated_at on recipes;

create trigger recipes_set_updated_at
before update on recipes
for each row
execute function set_updated_at();

create or replace function distinct_recipe_tags()
returns table(tag text)
language sql
stable
as $$
  select distinct unnest(tags) as tag
  from recipes
  where cardinality(tags) > 0
  order by tag asc;
$$;
