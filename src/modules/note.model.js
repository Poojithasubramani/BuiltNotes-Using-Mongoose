import mongoose from "mongoose";

//CREATE NOTE MONGOOSE SCHEMA

const noteSchema = mongoose.Schema({
    title:{
        required:true,
        type:String
    },
    content:{
        required:true,
        type:String
    },
    category:{
        type:String,
        enum:['General','Work','Personal','Ideas'],
        default:'General'
    },
    createdAt:{
        type:Date,
        default:Date.now()
    }
});

//Model - Collcetion creation
const Notes = mongoose.model('notes',noteSchema);

export default Notes