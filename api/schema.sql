CREATE TABLE notes (
  id serial PRIMARY KEY,
  text varchar(500) NOT NULL,
  is_pinned boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
