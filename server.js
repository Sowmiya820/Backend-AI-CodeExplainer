import express from "express";
import dotenv from "dotenv";
import cors from "cors"; 
import connectDB from "./config/db.js";


import explainRoutes from "./routes/explainRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";

dotenv.config();
connectDB();


const app=express();
app.use(express.json());
app.use(cors()); // allows all origins
app.use("/api",explainRoutes);
app.use("/api",historyRoutes);

app.get("/",(req,res)=>{
    res.send("AI Code Explainer backend is running!");
});

const PORT=process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
});
