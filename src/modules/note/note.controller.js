import { Note } from "../../../DB/models/note.model.js";
import { ErrorClass } from "../../../utils/error-class.utils.js";




// create new note
export const createNote = async (req, res, next) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return next(new ErrorClass("Title and content are required", 400));
    }

     const authenticatedUserId = req.user._id;

    const newNote = await Note.create({
        title,
        content,
        ownerId: authenticatedUserId
    });

    return res.status(201).json({
        success: true,
        message: "Note created successfully under your account",
        note: newNote
    });
};


// delete note by ID 
export const deleteNote = async (req, res, next) => {
    const { noteId } = req.params; 
    const authenticatedUserId = req.user._id; 

    const note = await Note.findById(noteId);
    
    if (!note) {
        return next(new ErrorClass("Note not found", 404));
    }
    
    if (note.ownerId.toString() !== authenticatedUserId.toString()) {
        return next(new ErrorClass("Unauthorized! You can only delete your own notes.", 403));
    }

    await Note.findByIdAndDelete(noteId); 

    return res.status(200).json({
        success: true,
        message: "Note has been deleted successfully."
    });
};



