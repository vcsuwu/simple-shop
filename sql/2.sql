BEGIN;

INSERT INTO users(username,password) VALUES(
  'admin',
  'admin'
);

INSERT INTO users(username,password) VALUES(
  'hollow',
  '1234'
);

COMMIT;


BEGIN;

INSERT INTO products(name,description,price,seller) VALUES (
  'Pivo',
  'Vajno dlya psychologicheskogo zdorovya',
  1000,
  1
);

INSERT INTO products(name,description,price,seller) VALUES (
  'Anti pivo',
  'Verch nauchnoi fantasiki',
  200000,
  2
);

COMMIT;
