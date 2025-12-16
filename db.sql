CREATE DATABASE quizdb;

CREATE TABLE capitals (
  id SERIAL PRIMARY KEY,
  country TEXT NOT NULL,
  capital TEXT NOT NULL
);

INSERT INTO capitals (country, capital) VALUES
('France', 'Paris'),
('Pakistan', 'Islamabad'),
('Germany', 'Berlin'),
('Italy', 'Rome');
('Spain', 'Madrid'),
('Canada', 'Ottawa'),
('Brazil', 'Brasília'),
('Australia', 'Canberra');