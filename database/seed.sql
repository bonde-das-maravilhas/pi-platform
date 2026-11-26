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

-- Estações reais com sequência e integrações ilustrativas para demonstração de rotas.
CREATE TEMPORARY TABLE network_seed_stations (
  line_number INT NOT NULL,
  stop_order INT NOT NULL,
  station_name VARCHAR(100) NOT NULL,
  PRIMARY KEY (line_number, stop_order)
);

INSERT INTO network_seed_stations (line_number, stop_order, station_name) VALUES
  (1, 1, 'Jabaquara'), (1, 2, 'Santa Cruz'), (1, 3, 'Paraíso'), (1, 4, 'Sé'), (1, 5, 'Luz'), (1, 6, 'Tucuruvi'),
  (2, 1, 'Vila Madalena'), (2, 2, 'Paraíso'), (2, 3, 'Chácara Klabin'), (2, 4, 'Vila Prudente'),
  (3, 1, 'Palmeiras-Barra Funda'), (3, 2, 'República'), (3, 3, 'Sé'), (3, 4, 'Brás'), (3, 5, 'Tatuapé'), (3, 6, 'Corinthians-Itaquera'),
  (4, 1, 'Luz'), (4, 2, 'Paulista'), (4, 3, 'Pinheiros'), (4, 4, 'Vila Sônia'),
  (5, 1, 'Capão Redondo'), (5, 2, 'Santo Amaro'), (5, 3, 'Santa Cruz'), (5, 4, 'Chácara Klabin'),
  (6, 1, 'Brasilândia'), (6, 2, 'Água Branca'), (6, 3, 'Higienópolis-Mackenzie'), (6, 4, 'São Joaquim'),
  (7, 1, 'Jundiaí'), (7, 2, 'Francisco Morato'), (7, 3, 'Água Branca'), (7, 4, 'Palmeiras-Barra Funda'),
  (8, 1, 'Júlio Prestes'), (8, 2, 'Osasco'), (8, 3, 'Barueri'), (8, 4, 'Itapevi'),
  (9, 1, 'Osasco'), (9, 2, 'Pinheiros'), (9, 3, 'Santo Amaro'), (9, 4, 'Grajaú'),
  (10, 1, 'Rio Grande da Serra'), (10, 2, 'Mauá'), (10, 3, 'Brás'), (10, 4, 'Palmeiras-Barra Funda'),
  (11, 1, 'Estudantes'), (11, 2, 'Tatuapé'), (11, 3, 'Brás'), (11, 4, 'Luz'),
  (12, 1, 'Calmon Viana'), (12, 2, 'Engenheiro Goulart'), (12, 3, 'Tatuapé'), (12, 4, 'Brás'),
  (13, 1, 'Aeroporto-Guarulhos'), (13, 2, 'Guarulhos-Cecap'), (13, 3, 'Engenheiro Goulart'),
  (15, 1, 'Vila Prudente'), (15, 2, 'São Mateus'), (15, 3, 'Jardim Colonial'),
  (17, 1, 'Morumbi'), (17, 2, 'Campo Belo'), (17, 3, 'Congonhas'), (17, 4, 'Washington Luís');

INSERT IGNORE INTO stations (name)
SELECT DISTINCT station_name
FROM network_seed_stations;

INSERT IGNORE INTO line_stations (metro_line_id, station_id, stop_order)
SELECT line.id, station.id, route.stop_order
FROM network_seed_stations AS route
INNER JOIN metro_lines AS line ON line.line_number = route.line_number
INNER JOIN stations AS station ON station.name = route.station_name
ORDER BY route.line_number, route.stop_order;

DROP TEMPORARY TABLE network_seed_stations;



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

INSERT INTO posts (user_id, metro_line_id, content) VALUES
  (3, NULL, 'Alguém sabe como está a Linha 1 - Azul hoje?'),
  (2, (SELECT id FROM metro_lines WHERE line_number = 3), 'Estação cheia no horário de pico da manhã.');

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
