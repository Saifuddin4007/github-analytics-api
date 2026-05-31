import express from 'express';
import cors from 'cors';
import analyzeRoutes from './routes/analyze.routes.js';
import repoRoutes from './routes/repository.routes.js';
import userRoutes from './routes/user.routes.js';
const app= express();

//!middlewares
app.use(express.json());
app.use(cors());



//!Routes
app.use('/api/v1/analyze', analyzeRoutes);
app.use('/api/v1/users', repoRoutes);
app.use('/api/v1/users', userRoutes);


app.use((req,res)=>{
    res.status(404).json({
        message: "Route not found"
    })
})

export default app;