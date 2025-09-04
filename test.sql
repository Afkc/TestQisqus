-- users
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150),
  username VARCHAR(100) UNIQUE,
  avatar_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- chats
CREATE TABLE chats (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  chat_type ENUM('single','group') NOT NULL,
  title VARCHAR(255), -- for group
  avatar_url VARCHAR(500), -- for group
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- chat_members
CREATE TABLE chat_members (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  chat_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  role ENUM('member','admin') DEFAULT 'member',
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (chat_id) REFERENCES chats(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- messages
CREATE TABLE messages (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  chat_id BIGINT NOT NULL,
  sender_id BIGINT NOT NULL,
  content TEXT, -- textual content
  message_type ENUM('text','image','video','pdf') DEFAULT 'text',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (chat_id) REFERENCES chats(id),
  FOREIGN KEY (sender_id) REFERENCES users(id)
);

-- attachments (for images/videos/pdfs)
CREATE TABLE attachments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  message_id BIGINT NOT NULL,
  url VARCHAR(1000) NOT NULL,
  mime_type VARCHAR(255),
  filename VARCHAR(255),
  size_bytes BIGINT,
  FOREIGN KEY (message_id) REFERENCES messages(id)
);
