import { Note } from "../../DB/models/note.model.js";

export const root = {
    notes: async ({
        userId,
        title,
        startDate,
        endDate,
        page = 1,
        limit = 10
    }) => {

        const filter = {};

        if (userId) {
            filter.ownerId = userId;
        }

        if (title) {
            filter.title = {
                $regex: title,
                $options: "i"
            };
        }

        if (startDate || endDate) {

            filter.createdAt = {};

            if (startDate) {
                filter.createdAt.$gte = new Date(startDate);
            }

            if (endDate) {
                filter.createdAt.$lte = new Date(endDate);
            }
        }

        const skip = (page - 1) * limit;

        const notes = await Note.find(filter)
            .populate("ownerId")
            .skip(skip)
            .limit(limit)
            // .sort({ createdAt: -1 });

        return notes.map(note => ({
            _id: note._id,
            title: note.title,
            content: note.content,
            createdAt: note.createdAt.toISOString(),
            updatedAt: note.updatedAt.toISOString(),
            owner: note.ownerId
        }));
    }
};