import pool from '../config/db.js';



export const createRepository = async (connection, repo_payload) => {
    const {
        github_repo_id,
        repo_name,
        primary_language,
        stars,
        forks,
        watchers,
        open_issues,
        repo_url,
        is_fork,
        repo_created_at,
        repo_updated_at,
        user_id } = repo_payload;

    const [result] = await connection.query(
        `INSERT INTO repositories(github_repo_id,
        repo_name,
        primary_language,
        stars,
        forks,
        watchers,
        open_issues,
        repo_url,
        is_fork,
        repo_created_at,
        repo_updated_at,
        user_id )
        VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            github_repo_id,
            repo_name,
            primary_language,
            stars,
            forks,
            watchers,
            open_issues,
            repo_url,
            is_fork,
            repo_created_at,
            repo_updated_at,
            user_id
        ]
    );

    return result;
};


export const fetchAllRepos= async (username)=>{
    
    const [rows]= await pool.query(
        `SELECT repositories.*
        FROM repositories
        INNER JOIN users
        ON users.id=repositories.user_id
        WHERE users.username= ?
        ORDER BY repositories.created_at DESC`,
        [username]
    );

    return rows;
};



export const fetchSingleRepo= async (username, reponame)=>{
    const [rows]= await pool.query(
        `SELECT repositories.*
        FROM repositories
        INNER JOIN users
        ON users.id=repositories.user_id
        WHERE users.username= ?
        AND repositories.repo_name= ?`,
        [username, reponame]
    );

    return rows[0];
}