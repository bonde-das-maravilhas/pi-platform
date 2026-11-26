USE server_pi;


INSERT INTO metro_lines (line_number, name, color) VALUES
  (1, 'azul', '#005AA9'),
  (2, 'verde', '#009739'),
  (3, 'vermelha', '#E41E26'),
  (4, 'amarela', '#FFD100'),
  (5, 'lilás', '#794E9F'),
  (6, 'laranja', '#FF7A00'),
  (7, 'rubi', '#A01866'),
  (8, 'diamante', '#9F9F94'),
  (9, 'esmeralda', '#00A398'),
  (10, 'turquesa', '#007C8F'),
  (11, 'coral', '#FF5C00'),
  (12, 'safira', '#005AA9'),
  (13, 'jade', '#00A398'),
  (15, 'prata', '#9F9F94'),
  (17, 'ouro', '#928058');




INSERT INTO users (name, email, password_hash, role) VALUES
  ('Mariana Silva', 'mariana@email.com', '$2b$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'customer'),
  ('Pedro Santos', 'pedro@email.com', '$2b$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'customer'),
  ('Ana Oliveira', 'ana@email.com', '$2b$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'customer');

INSERT INTO favorite_lines (user_id, metro_line_id) VALUES
  (1, 1), (1, 2), (1, 5),
  (2, 3),
  (3, 1), (3, 4);

INSERT INTO alerts (metro_line_id, severity, description) VALUES
  (1, 'critical', 'Circulação paralisada por falha na via.'),
  (3, 'warning', 'Velocidade reduzida entre estações.');

INSERT INTO posts (user_id, content) VALUES
  (3, 'Alguém sabe como está a Linha 1 - Azul hoje?'),
  (2, 'Estação cheia no horário de pico da manhã.');

INSERT INTO comments (post_id, user_id, content) VALUES
  (1, 1, 'O trem chegou no horário e a viagem foi tranquila.'),
  (2, 2, 'A estação estava muito cheia no horário de pico.'),
  (1, 3, 'Seria ótimo ter mais informações sobre os atrasos.');

INSERT INTO reports (user_id, subject, message) VALUES
  (1, 'Erro ao favoritar linha', 'Ao tocar na estrela da linha, nada acontece.'),
  (2, 'Não consigo trocar a senha', 'O link de troca de senha não chega no meu email.'),
  (3, 'Sugestão de melhoria', 'Mais informações sobre atrasos nas páginas das linhas.');



INSERT INTO users (name, email, password_hash, role) VALUES
  ('Admin', 'admin@keepimov.dev', '$2b$10$ie4pw/q.PuTLay/NbDp00ObtCTa83OkBygubKEKSicgadcaOHG2yK', 'admin');
