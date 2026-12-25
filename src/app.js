import express from "express";
import { config } from "dotenv";
import noteRoutes from './modules/note.routes.js';
import { sendStatusMessage } from "./utils/response.utils.js";

//Load env file 
config();

//Import Routes 


//App  config
const app = express();

//middlewares

//body parser
app.use(express.json())

//App Routes
app.use("/api/v1/notes",noteRoutes)

//Unknown Routes or Path
app.use((req,res) => {
    return sendStatusMessage(res,404,"Route Not Found!");
});

export default app;