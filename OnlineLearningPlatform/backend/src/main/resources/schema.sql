CREATE DATABASE IF NOT EXISTS online_learning
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE online_learning;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'STUDENT',
  CONSTRAINT chk_users_role CHECK (role IN ('STUDENT', 'INSTRUCTOR', 'ADMIN'))
);

CREATE TABLE IF NOT EXISTS courses (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  instructor VARCHAR(120) NOT NULL,
  duration VARCHAR(80) NOT NULL,
  category VARCHAR(80) NOT NULL
);

CREATE TABLE IF NOT EXISTS enrollments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  course_id BIGINT NOT NULL,
  enrollment_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
  CONSTRAINT uq_enrollment UNIQUE (user_id, course_id),
  CONSTRAINT fk_enrollments_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_enrollments_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS progress (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  course_id BIGINT NOT NULL,
  completion_percentage TINYINT UNSIGNED NOT NULL DEFAULT 0,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT uq_progress UNIQUE (user_id, course_id),
  CONSTRAINT chk_progress_percentage CHECK (completion_percentage <= 100),
  CONSTRAINT fk_progress_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_progress_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

INSERT INTO courses (title, description, instructor, duration, category)
SELECT 'React Fundamentals', 'Build interactive user interfaces with components, props, state, and hooks.', 'Maya Chen', '6 weeks', 'Development'
WHERE NOT EXISTS (SELECT 1 FROM courses WHERE title = 'React Fundamentals');
INSERT INTO courses (title, description, instructor, duration, category)
SELECT 'Java Programming Essentials', 'Learn object-oriented programming, collections, and practical Java foundations.', 'Daniel Brooks', '8 weeks', 'Development'
WHERE NOT EXISTS (SELECT 1 FROM courses WHERE title = 'Java Programming Essentials');
INSERT INTO courses (title, description, instructor, duration, category)
SELECT 'UX Design Principles', 'Practice user research, wireframing, prototyping, and accessible interface design.', 'Aisha Patel', '5 weeks', 'Design'
WHERE NOT EXISTS (SELECT 1 FROM courses WHERE title = 'UX Design Principles');
INSERT INTO courses (title, description, instructor, duration, category)
SELECT 'Data Analysis with SQL', 'Query relational data and turn results into clear, useful insights.', 'Oliver Kim', '4 weeks', 'Data'
WHERE NOT EXISTS (SELECT 1 FROM courses WHERE title = 'Data Analysis with SQL');
