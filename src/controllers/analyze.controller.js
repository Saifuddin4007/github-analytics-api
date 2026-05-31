import {analyzeGithubProfile} from '../services/analytics.service.js';

export const analyzeGithubUser= async (req,res)=>{
    try{
        const username= req.params.username;
        const result= await analyzeGithubProfile(username);
        if(!result){
            return res.status(404).json({message: "No data found"});
        } 
        res.status(200).json({
            success: true,
            data: result
        });


    }catch(err){
        res.status(500).json({
            success: false,
            message: err.message || err.sqlMessage || err.code
        });
    }
};

