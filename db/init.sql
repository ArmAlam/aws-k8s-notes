CREATE TABLE IF NOT EXISTS notes (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO notes (title, content)
VALUES
  ('First AWS note', 'This app will eventually run on EC2.'),
  ('Kubernetes note', 'Later we will containerize this app.');