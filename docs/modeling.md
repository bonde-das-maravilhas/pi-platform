# Modelagem do banco server_pi

## A frase do sistema

> O site mostra **linhas** de metrô, e cada linha passa por várias **estações**.
> **Usuários** se cadastram, favoritam linhas e fazem **posts** na comunidade,
> com **fotos e vídeos**. Cada post recebe **comentários**, que o admin revisa.
> Cada linha pode ter **alertas**, e os usuários abrem **reports** de suporte.

Substantivos grifados = entidades: users, metro_lines, stations, alerts, posts,
post_attachments, comments, reports. Mais sessions (login, aula 19) e duas tabelas intermediárias
para os relacionamentos N:N.

## Cardinalidade (pergunta nos dois sentidos)

| Pergunta | Resposta | Resultado | Onde fica a FK |
| --- | --- | --- | --- |
| Uma linha tem quantas estações? / Uma estação está em quantas linhas? | muitas / muitas | N:N | tabela `line_stations` |
| Um usuário favorita quantas linhas? / Uma linha é favorita de quantos usuários? | muitas / muitos | N:N | tabela `favorite_lines` |
| Uma linha tem quantos alertas? / Um alerta é de quantas linhas? | muitos / uma | 1:N | `alerts.metro_line_id` |
| Um usuário faz quantos posts? / Um post é de quantos usuários? | muitos / um | 1:N | `posts.user_id` |
| Um post tem quantos anexos? / Um anexo é de quantos posts? | muitos / um | 1:N | `post_attachments.post_id` |
| Um post tem quantos comentários? / Um comentário é de quantos posts? | muitos / um | 1:N | `comments.post_id` |
| Um usuário escreve quantos comentários? / Um comentário é de quantos usuários? | muitos / um | 1:N | `comments.user_id` |
| Um usuário abre quantos reports? / Um report é de quantos usuários? | muitos / um | 1:N | `reports.user_id` |
| Um usuário tem quantas sessões? / Uma sessão é de quantos usuários? | muitas / um | 1:N | `sessions.user_id` |

No 1:N a FK fica do lado N. No N:N a FK vai para uma tabela intermediária.

## MER (conceitual), para redesenhar no brModelo ou draw.io

```
[USER] --1--<makes>--N-- [POST] --1--<has>--N-- [ATTACHMENT]
[POST] --1--<receives>--N-- [COMMENT] --N--<written by>--1-- [USER]
[USER] --1--<opens>--N-- [REPORT]
[USER] --N--<favorites>--N-- [METRO LINE]
[METRO LINE] --N--<passes through>--N-- [STATION]
[METRO LINE] --1--<has>--N-- [ALERT]
[USER] --1--<has>--N-- [SESSION]
```

## DER (lógico)

O DER oficial é gerado pelo Workbench: Database > Reverse Engineer, schema
`server_pi`, depois File > Export > Export as PNG, salvando em `docs/der.png`.

Rascunho do mesmo diagrama em texto (Mermaid):

```mermaid
erDiagram
  users ||--o{ sessions : has
  users ||--o{ posts : makes
  users ||--o{ favorite_lines : favorites
  metro_lines ||--o{ favorite_lines : "is favorited"
  metro_lines ||--o{ line_stations : has
  stations ||--o{ line_stations : "belongs to"
  metro_lines ||--o{ alerts : has
  posts ||--o{ post_attachments : has
  posts ||--o{ comments : receives
  users ||--o{ comments : writes
  users ||--o{ reports : opens

  users { INT id PK
          VARCHAR name
          VARCHAR email
          CHAR password_hash
          ENUM role
          DATETIME created_at }
  sessions { INT id PK
             INT user_id FK
             CHAR token_hash
             DATETIME expires_at }
  metro_lines { INT id PK
                INT line_number
                VARCHAR name
                CHAR color }
  stations { INT id PK
             VARCHAR name
             DECIMAL latitude
             DECIMAL longitude }
  line_stations { INT id PK
                  INT metro_line_id FK
                  INT station_id FK
                  INT stop_order }
  alerts { INT id PK
           INT metro_line_id FK
           ENUM severity
           VARCHAR description
           DATETIME created_at }
  favorite_lines { INT id PK
                   INT user_id FK
                   INT metro_line_id FK
                   DATETIME created_at }
  posts { INT id PK
          INT user_id FK
          TEXT content
          DATETIME created_at }
  post_attachments { INT id PK
                     INT post_id FK
                     ENUM media_type
                     VARCHAR file_path
                     DATETIME created_at }
  comments { INT id PK
             INT post_id FK
             INT user_id FK
             VARCHAR content
             ENUM status
             DATETIME created_at }
  reports { INT id PK
            INT user_id FK
            VARCHAR subject
            TEXT message
            ENUM status
            DATETIME created_at }
```

## Decisões

- **Total de usuários** não é coluna: é uma consulta, `SELECT COUNT(*) AS total FROM users`.
- **Foto e vídeo** não ficam dentro do banco: o arquivo vai para uma pasta e a
  tabela `post_attachments` guarda só o caminho.
- **Senha** nunca é guardada pura: `users.password_hash` (bcrypt, `CHAR(60)`).
- **Sessão** guarda só o hash do token (`CHAR(64)`, sha256), como na aula 19.
- **Tabela `metro_lines`** e não `lines`, porque `LINES` é palavra reservada do MySQL.
- **FKs com `ON DELETE CASCADE`** (o mesmo `ON DELETE CASCADE` que a aula 19 usa em
  `sessions`): ao excluir um membro, o banco apaga sozinho tudo que é dele
  (favoritas, posts, anexos, comentários, reports, sessões). O painel admin mostra
  quantos registros serão apagados antes de confirmar.
- **Status da linha** no painel admin: é a gravidade do alerta mais recente da linha
  (`normal`, `warning` ou `critical`). Linha sem alertas é `normal`.
