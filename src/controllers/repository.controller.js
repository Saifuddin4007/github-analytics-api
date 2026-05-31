import { fetchAllRepos, fetchSingleRepo } from "../models/repository.model.js";


export const getAllRepos= async (req, res)=>{
    const { username } = req.params;
    try{
        const fetchedRepoData= await fetchAllRepos(username); //Fetch from database

        if(fetchedRepoData.length===0){
            return res.status(404).json({message: "No repo found"});
        }

        return res.status(200).json({
            success: true,
            data: fetchedRepoData
        })
    }catch(err){
        return res.status(500).json({
            success: false,
            message: err.message || err.sqlMessage || err.code
        });
    }
};


export const getSingleRepo= async (req,res)=>{
    const {username, reponame} = req.params;
    try{
        const fetchedSingleRepoData= await fetchSingleRepo(username, reponame); //fetch from database

        if(!fetchedSingleRepoData){
            return res.status(404).json({message: "Repository not found"});
        }

        return res.status(200).json({
            success: true,
            data: fetchedSingleRepoData
        })
    }catch(err){
        return res.status(500).json({
            success: false,
            message: err.message || err.sqlMessage || err.code
        });
    }
}