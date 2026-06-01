import joi from 'joi'



// create note validation
export const createNote = {
    body: joi.object().required().keys({   
        title: joi.string().min(3).max(100).required().messages({
            'any.required': 'Title is required',
            'string.base': 'Title must be a string',
            'string.min': 'Title must be at least 3 characters long',
            'string.max': 'Title must be at most 100 characters long'
        }),
        content: joi.string().required().messages({
            'any.required': 'Content is required',
            'string.base': 'Content must be a string'
        })
    })
}