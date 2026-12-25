import mongoose from "mongoose";
import { sendStatusMessage } from "../utils/response.utils.js";
import Note from './note.model.js';
//create API Notes
export async function createNotes(req,res) {
    try{
        //collect incoming data
        const {title,content,category} = req.body ?? {};

        //check required fields
        if(title===undefined || title===null || content===undefined || content===null){
            return sendStatusMessage(res,400,"Please provide all fields!");
        }
        
        //check data types
        if(typeof title!=="string" || typeof content!=="string"){
            return sendStatusMessage(res,400,"Fields must be a string!");

        }

        //check empty values
        if(!title.trim() || !content.trim()){
            return sendStatusMessage(res,400,"Field cannot be empty!");

        }

        //category validation
        const allowedCategory = ['General','Work','Personal','Ideas'];
        if(category!==undefined){
            if(!category.trim()){
                return sendStatusMessage(res,400,"Category cannot be empty");

            }
            if(typeof category!=="string" || !allowedCategory.includes(category)){
                return sendStatusMessage(res,400,"Invalid Category (Use General,Work,Personal,Ideas)!");
    
            }
        }

        //store new note
        const note = new Note({
            title:title.trim(),
            content:content.trim(),
            category
        });

        //save to database
        await note.save();
        return sendStatusMessage(res,201,"New Notes Created Successfully");
    }
    catch(e){
        console.log(e.message);
        return sendStatusMessage(res,500,"Internal Server Error");
    }
}

//Get All Notes From DB

export async function getAllNotes(req,res) {
    try{
        console.log("helloeewd");
        const {category} = req.query;
        const querykey = Object.keys((req.query)??{});
        if(querykey.length!==0){
            if(querykey[0]!=="category"){
                return sendStatusMessage(res,400,"Invalid Query Parameter");

            }
        }   
        const allowedCategory = ['General','Work','Personal','Ideas'];
        if(category!==undefined){
            if(!category.trim()){
                return sendStatusMessage(res,400,"Category cannot be empty");

            }
            if(typeof category!=="string" || !allowedCategory.includes(category)){
                return sendStatusMessage(res,400,"Invalid Category (Use General,Work,Personal,Ideas)!");
    
            }
        }

        const data = category?await Note.find({category:category}): await Note.find();
        if(data.length===0){
           return sendStatusMessage(res,200,"No Notes Available");
        }
        return sendStatusMessage(res,200,"Notes Fetched Successfully",data);
   
    }
    catch(e){
        console.log(e.message);
        sendStatusMessage(res,500,"Internal Server Error");
    }

    
}

//Get Note By ID

export async function getNote(req,res) {
    try{
        const noteId = req.params.id;
        
        //check valid ObjectId 
        if(!mongoose.Types.ObjectId.isValid(noteId)){
            return sendStatusMessage(res,400,"Invalid Note Id");
    
        }

        //get Note from db based on id
        const note = await Note.findById(noteId);
        if(!note){
        return sendStatusMessage(res,404,"Note not found");

        }
        return sendStatusMessage(res,200,"Note fetched successfully",note);

    }

    catch(e){
        console.log(e.message);
        sendStatusMessage(res,500,"Internal Server Error");
    }

    
}

//Update Notes By Id
export async function updateNote(req,res) {
    try{
        const noteId = req.params.id;
        const {title,content,category} = req.body ?? {}

        //check valid ObjectId 
        if(!mongoose.Types.ObjectId.isValid(noteId)){
            return sendStatusMessage(res,400,"Invalid Note Id");
        }

        //check requested body is empty
        if(Object.keys(req.body??{}).length===0){
            return sendStatusMessage(res,400,"Please provide atleast one field to update");
    
        }
        //title validation
        if(title!==undefined){
            if((typeof title!=="string") || (!title.trim())){
                return sendStatusMessage(res,400,"title cannot be empty");
            }
        }

        //content validation
        if(content!==undefined){
            if((typeof content!=="string") || (!content.trim())){
                return sendStatusMessage(res,400,"content cannot be empty");
            
            }
        }

        //category validation
        const allowedCategory = ['General','Work','Personal','Ideas'];
        if(category!==undefined){
            if(!category.trim()){
                return sendStatusMessage(res,400,"Category cannot be empty");

            }
            if(typeof category!=="string" || !allowedCategory.includes(category)){
                return sendStatusMessage(res,400,"Invalid Category (Use General,Work,Personal,Ideas)!");
    
            }
        }

         //Update Note from db based on id
        const note = await Note.findByIdAndUpdate(
            noteId,
            {$set:{title,content,category}},
            {new:true,runValidators: true}
        );
        if(!note){
        return sendStatusMessage(res,404,"Note not found");

        }
        return sendStatusMessage(res,200,"Note Updated successfully",note);
    }
    catch(e){
        console.log(e.message);
        sendStatusMessage(res,500,"Internal Server Error");
    }
}

//Delete Note from db based on Id
 export async function deleteNote(req,res){
    try{
        const noteId = req.params.id;

        //check valid ObjectId 
        if(!mongoose.Types.ObjectId.isValid(noteId)){
            return sendStatusMessage(res,400,"Invalid Note Id");
        }

        const note = await Note.findByIdAndDelete(noteId);
        if(!note){
            return sendStatusMessage(res,404,"Note not found");
        }
            return sendStatusMessage(res,200,"Note Deleted successfully");
    }
     catch(e){
        console.log(e.message);
        sendStatusMessage(res,500,"Internal Server Error");
    }

}
