import { Router } from "express";

//import controller
import { createNotes,getAllNotes,getNote,updateNote,deleteNote } from "./note.controller.js";

//router configuration
const router = Router();

//Notes Router - CRUD Operation
router.post('/create',createNotes);
router.get('/',getAllNotes);
router.get('/:id',getNote);
router.put('/:id',updateNote);
router.delete('/:id',deleteNote);


export default router; 