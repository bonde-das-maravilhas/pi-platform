USE server_pi;

ALTER TABLE posts
  ADD COLUMN metro_line_id INT NULL AFTER user_id,
  ADD COLUMN situation ENUM('normal', 'warning', 'critical') NOT NULL DEFAULT 'normal' AFTER content,
  ADD CONSTRAINT fk_posts_metro_line
    FOREIGN KEY (metro_line_id) REFERENCES metro_lines(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS post_reactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  post_id INT NOT NULL,
  user_id INT NOT NULL,
  reaction ENUM('like', 'dislike') NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_post_reaction (post_id, user_id),
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
