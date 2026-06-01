import { Router } from 'express';
import * as noteController from './note.controller.js';
import auth from '../../middlewares/authentication.js';
import { errorHandler } from '../../middlewares/error-handling.middleware.js';
import { validation } from '../../middlewares/validation.js';
import * as validators from './note.validation.js';

const router = Router()


/**
 * POST /create
 * Create a new note (requires authentication)
 * 
 * @body {string} title - The title of the note (required, 3-100 characters)
 * @body {string} content - The content of the note (required)
 * @returns {Object} Created note object with ID and timestamp
 */
router.post('/create', auth(), validation(validators.createNote), errorHandler(noteController.createNote))

/**
 * DELETE /delete/:noteId
 * Delete a note by ID (requires authentication)
 * @param {string} noteId - The ID of the note to delete
 * @returns {Object} Success message
 */
router.delete('/delete/:noteId', auth(), errorHandler(noteController.deleteNote))



export default router


