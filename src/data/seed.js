import notesData from "./notesData.js";
import dbConnect from "../config/database.js";
import Notes from "../modules/note.model.js";
import { config } from "dotenv";
import mongoose from "mongoose";

//Load env file
config();

export async function seedNotes() {
    try{       
        //DB connection
        await dbConnect();

        //Delete existing Notes
        await Notes.deleteMany({});
        console.log("existing notes deleted");

        //Insert Sample Notes into DB
        await Notes.insertMany(notesData);
        console.log("Sample Notes Inserted Successfully ")
    }
    catch(e){
        console.log(e.message);
    }
    finally{
       await mongoose.disconnect();

    }
    
}
seedNotes();