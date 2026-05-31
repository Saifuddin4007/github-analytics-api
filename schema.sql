CREATE TABLE IF NOT EXISTS users(
    id INT PRIMARY KEY AUTO_INCREMENT,
    github_id BIGINT NOT NULL UNIQUE,
    username varchar(50) NOT NULL UNIQUE,
    name varchar(50),
    bio TEXT,
    followers INT,
    following INT,
    public_repos INT,
    avatar_url varchar(500),
    profile_url varchar(500),
    account_created_at DATETIME,
    account_updated_at DATETIME,
    popularity_score INT,
    analyzed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS repositories(
    id INT PRIMARY KEY AUTO_INCREMENT,
    github_repo_id BIGINT NOT NULL UNIQUE,
    repo_name VARCHAR(100) NOT NULL,
    primary_language VARCHAR(50),
    stars INT,
    forks INT,
    watchers INT,
    open_issues INT,
    repo_url VARCHAR(500),
    is_fork BOOLEAN,
    repo_created_at DATETIME,
    repo_updated_at DATETIME,
    user_id INT NOT NULL,
    FOREIGN KEY(user_id) 
    REFERENCES users(id)
    ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP
);

CREATE INDEX idx_user_id
ON repositories(user_id);