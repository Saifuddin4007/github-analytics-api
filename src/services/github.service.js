import axios from 'axios';



const githubAPI= axios.create({
    baseURL: process.env.BASE_URL || "https://api.github.com",
    headers:{
        Accept: "application/vnd.github+json"
    },
    timeout: 5000
});



export const fetchGithubUser= async (username)=>{
    const response= await githubAPI.get(
        `/users/${username}`
    );

    return response.data;
};


export const fetchGithubRepos= async (username)=>{
    const response= await githubAPI.get(
        `/users/${username}/repos?per_page=100`
    );
    return response.data;
}


export const fetchSingleGithubRepo= async (username, reponame)=>{
    const response= await githubAPI.get(
        `/users/${username}/repos/${reponame}`
    ); 
    return response.data;
}