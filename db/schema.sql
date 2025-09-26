CREATE TABLE Company (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE User (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  password VARCHAR(100) NOT NULL,
  company_id INTEGER REFERENCES Company(id)
);

CREATE TABLE DataTable (
  id SERIAL PRIMARY KEY,
  company_id INTEGER REFERENCES Company(id),
  data JSONB
);

CREATE TABLE Chart (
  id SERIAL PRIMARY KEY,
  company_id INTEGER REFERENCES Company(id),
  chart_data JSONB
);

CREATE TABLE Report (
  id SERIAL PRIMARY KEY,
  company_id INTEGER REFERENCES Company(id),
  report_data JSONB
);