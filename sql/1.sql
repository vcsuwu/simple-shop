BEGIN;

CREATE TABLE IF NOT EXISTS users (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username text NOT NULL UNIQUE,
  password text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name text NOT NULL,
  description text NOT NULL,
  price bigint NOT NULL CHECK (price > 0),
  seller bigint REFERENCES users(id) ON DELETE CASCADE, 
  created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
);


COMMIT;
