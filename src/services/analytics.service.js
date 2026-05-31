import pool from '../config/db.js';
import { createRepository } from '../models/repository.model.js';
import { createUser, findUserByUsername } from '../models/user.model.js';
import { fetchGithubRepos, fetchGithubUser } from './github.service.js';



export const analyzeGithubProfile = async (username) => {
    const connection= await pool.getConnection();
    let transactionStarted= false;
    try {

        
       
        const user_data = await fetchGithubUser(username);

        const { id, login, name, bio, followers, following, public_repos, avatar_url, html_url, created_at, updated_at } = user_data;

        const user_repos = await fetchGithubRepos(username);
        if (!user_repos.length) {
            throw new Error("No repo found");
        }

        const totalStars = user_repos.reduce(
            (sum, repo) => sum + repo.stargazers_count,
            0
        );

        const totalForks = user_repos.reduce(
            (sum, repo) => sum + repo.forks_count,
            0
        );

        const popularity_score = followers * 2 + totalStars * 3 + totalForks;

        await connection.beginTransaction();
        transactionStarted= true;
        const existingUser = await findUserByUsername(connection, login);
        if (existingUser) {
            throw new Error("User already analyzed");
        }

        const user_payload = {
            github_id: id,
            username: login,
            name: name,
            bio: bio,
            followers: followers,
            following: following,
            public_repos: public_repos,
            avatar_url: avatar_url,
            profile_url: html_url,
            account_created_at: new Date(created_at),
            account_updated_at: new Date(updated_at),
            popularity_score: popularity_score
        };

        const savedUser = await createUser(connection, user_payload);

        const user_id = savedUser.insertId;


        for (let repo of user_repos) {
            const repo_payload = {
                github_repo_id: repo.id,
                repo_name: repo.name,
                primary_language: repo.language,
                stars: repo.stargazers_count,
                forks: repo.forks_count,
                watchers: repo.watchers_count,
                open_issues: repo.open_issues_count,
                repo_url: repo.html_url,
                is_fork: repo.fork,
                repo_created_at: new Date(repo.created_at),
                repo_updated_at: new Date(repo.updated_at),
                user_id: user_id
            };

            await createRepository(connection, repo_payload);
        }

        await connection.commit();

        return {
            user: user_payload,
            analytics: {
                total_repo: user_repos.length,
                totalForks,
                totalStars,
                popularity_score
            }
        }

    } catch (err) {
        if(transactionStarted){
            await connection.rollback();
        }
        
        throw err;
    }finally{
        connection.release();
    }
}
