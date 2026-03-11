import note from "../models/note.js";


export async function getAllNotes (_, res) {
    try{
        const allNotes = await note.find().sort({createdAt: -1})    ;
        res.status(200).json(allNotes);
    } catch (error) {
        console.log("Error fetching notes:", error);
        res.status(500).json({message: error.message});
    }
    
};

export async function getNoteById(req, res) {
    try {
        const {id} = req.params;
        const foundNote = await note.findById(id);
        if (!foundNote) {
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json(foundNote);
    } catch (error) {
        console.log("Error fetching note by ID:", error);
        res.status(500).json({message: error.message});
    }
}   

export async function createANote (req, res) {
    try {
        const {title,content} = req.body; // we use middleware in server.js to parse JSON, so req.body is already an object
        const newNote = new note({title,content});
        const savedNote = await newNote.save();
        res.status(201).json(savedNote);
    } catch (error) {
        console.log("Error creating note:", error);
        res.status(500).json({message: error.message});
    }
};

export async function updateNote(req, res) {
    try {
        const {id} = req.params;
        const {title, content} = req.body;
        const updatedNote = await note.findByIdAndUpdate(id, {title, content}, {new: true});
        if (!updatedNote) {
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json(updatedNote);
    } catch (error) {
        console.log("Error updating note:", error);
        res.status(500).json({message: error.message});
    }
}
export const deleteNote = async (req, res) => {
    try {
        const {id} = req.params;
        const deletedNote = await note.findByIdAndDelete(id);
        if (!deletedNote) {
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json({message: "Note deleted successfully"});
    } catch (error) {
        console.log("Error deleting note:", error);
        res.status(500).json({message: error.message});
    }
}