import { deleteUser, fetchAllUsers, fetchSingleUser } from "../models/user.model.js";



export const getAllUsers= async (req,res)=>{
    try{
        const fetchedUsers= await fetchAllUsers(); //fetch from database
        if(fetchedUsers.length===0){
            return res.status(404).json({message:"No users found"});
        }
        return res.status(200).json({
            success: true,
            count: fetchedUsers.length,
            data: fetchedUsers
        })
    }catch(err){
        return res.status(500).json({
            success: false,
            message: err.message || err.sqlMessage || err.code 
        })
    }
};




export const getSingleUser= async (req,res)=>{
    const { username } = req.params;

    try{
        const fetchedSingleUser= await fetchSingleUser(username); //fetch from database

        if(!fetchedSingleUser){
            return res.status(404).json({message:"User not found"});
        }


        return res.status(200).json({
            success: true,
            data: fetchedSingleUser
        })


    }catch(err){
        return res.status(500).json({
            success: false,
            message: err.message || err.sqlMessage || err.code 
        })
    }
};


export const deleteSingleUser= async(req,res)=>{
    const {username} = req.params;
    try{
        const result= await deleteUser(username); //Delete from database
        if(result.affectedRows===0){
            return res.status(404).json({
                message: "User not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "User deleted"
        })
    }catch(err){
        return res.status(500).json({
            success: false,
            message: err.message || err.sqlMessage || err.code
        })
    }
}