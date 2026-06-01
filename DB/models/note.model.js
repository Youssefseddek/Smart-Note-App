import { Schema, model, Types } from 'mongoose';

const noteSchema = new Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true
    },
    content: {
        type: String,
        required: [true, 'Content is required']
    },
    ownerId: {
        type: Types.ObjectId,
        ref: 'User', 
        required: true
    }
}, { timestamps: true });

export const Note = model('Note', noteSchema);