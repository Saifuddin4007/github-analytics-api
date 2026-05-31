import pool from '../config/db.js';



export const findUserByUsername = async (connection, login) => {
    const [rows] = await connection.query(
        `SELECT * 
            FROM users
            WHERE username= ?`,
        [login]
    );

    return rows[0];
};


export const createUser = async (connection, user_payload) => {
    const { 
        github_id,
        username,
        name,
        bio,
        followers,
        following,
        public_repos,
        avatar_url,
        profile_url,
        account_created_at,
        account_updated_at,
        popularity_score 
    } = user_payload;

    const [result] = await connection.query(
        `INSERT INTO users(github_id, username, name, bio, followers, following, public_repos, avatar_url, profile_url, account_created_at, account_updated_at, popularity_score)
        values(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            github_id,
            username,
            name,
            bio,
            followers,
            following,
            public_repos,
            avatar_url,
            profile_url,
            account_created_at,
            account_updated_at,
            popularity_score
        ]
    );

    return result;
};




export const fetchAllUsers = async () => {
    const [rows] = await pool.query(
        `SELECT *
        FROM users
        ORDER BY created_at DESC`
    );
    return rows;
};




export const fetchSingleUser = async (username) => {
    const [rows] = await pool.query(
        `SELECT *
        FROM users
        WHERE username = ?`,
        [username]
    );

    return rows[0];
};




export const deleteUser = async (username)=>{
    const [rows]= await pool.query(
        `DELETE FROM users
        WHERE username= ?`,
        [username]
    );

    return rows;
};