import app from './src/app.js';
import pool from './src/config/db.js';
import dotenv from 'dotenv';
dotenv.config();


const PORT= process.env.PORT || 8001;

const startServer= async()=>{
    try{

        const startServer = async () => {
    try {
        console.log("Attempting DB connection...");
        console.log("DB_HOST:", process.env.DB_HOST);
        console.log("DB_PORT:", process.env.DB_PORT);
        console.log("DB_NAME:", process.env.DB_NAME);
        console.log("DB_USER:", process.env.DB_USER);
        
        const connection = await pool.getConnection();
        console.log("MySQL connected successfully...");
        connection.release();
        app.listen(PORT, () => {
            console.log(`The server is connected in ${PORT}`);
        });

    } catch(err) {
        console.error("Startup error:", err.message);
        console.error("Error code:", err.code);
    }
};



        const connection= await pool.getConnection();
        console.log("MySQL connected successfully...");
        connection.release();
        app.listen(PORT, ()=>{
            console.log(`The server is connected in ${PORT}`);
        });

    }catch(err){
        console.error(err);
    }
};

startServer();








