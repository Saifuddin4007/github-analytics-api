import app from './src/app.js';
import pool from './src/config/db.js';
import dotenv from 'dotenv';
dotenv.config();


const PORT= process.env.PORT || 8001;

const startServer= async()=>{
    // try{

        



    //     const connection= await pool.getConnection();
    //     console.log("MySQL connected successfully...");
    //     connection.release();
    //     app.listen(PORT, ()=>{
    //         console.log(`The server is connected in ${PORT}`);
    //     });

    // }
    try {
        const connection = await pool.getConnection();
        console.log("MySQL connected successfully...");
        connection.release();
        app.listen(PORT, () => {
            console.log(`The server is connected in ${PORT}`);
        });
    } 
    catch(err){
        console.error(err);
    }
};

startServer();








