CREATE DATABASE IF NOT EXISTS skill_builder CHARACTER SET utf8mb4;
USE skill_builder;
-- Store account information and password hashes.
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(254) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL
);

-- Associate each saved repository with its account.
CREATE TABLE IF NOT EXISTS saved_projects (
    saved_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    github_repo_id BIGINT NOT NULL,
    project_name VARCHAR(255) NOT NULL,
    description TEXT,
    language VARCHAR(100),
    stars INT NOT NULL,
    github_url VARCHAR(500) NOT NULL,
    UNIQUE (user_id, github_repo_id),
    FOREIGN KEY(user_id) REFERENCES users(user_id) ON DELETE CASCADE
);
