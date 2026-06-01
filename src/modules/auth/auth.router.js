import { Router } from "express";
import * as authController from "./auth.controller.js";
import { errorHandler } from "../../middlewares/error-handling.middleware.js";
import { validation } from "../../middlewares/validation.js";
import * as validators from "./auth.validation.js";
import auth from "../../middlewares/authentication.js";
import { HME, myMulter, validationTypes } from "../../../utils/multer.js";

const router = Router()

/**
 * POST /register
 * Register a new user account
 * @param {string} email - User email address
 * @param {string} password - User password (hashed)
 * @param {string} name - User full name
 * @returns {Object} User data and authentication token
 */
router.post('/register', validation(validators.register), errorHandler(authController.register))

/**
 * POST /login
 * Authenticate user and return JWT token
 * @param {string} email - User email address
 * @param {string} password - User password
 * @returns {Object} Authentication token and user info
 */
router.post('/login', validation(validators.login), errorHandler(authController.login))

/**
 * PATCH /upload-profile-pic
 * Upload user profile picture (requires authentication)
 * @param {file} image - Image file (multipart/form-data)
 * @returns {Object} Updated user profile with image URL
 */
router.patch('/upload-profile-pic', auth(), myMulter(validationTypes.image, 'user/profilePic').single('image'), HME, errorHandler(authController.uploadProfilePic))

/**
 * POST /logout
 * Logout user and revoke authentication token (requires authentication)
 * @returns {Object} Success message
 */
router.post('/logout', auth(), errorHandler(authController.logout));

/**
 * POST /forgot-password
 * Request password reset link to be sent to email
 * @param {string} email - User email address
 * @returns {Object} Confirmation message
 */
router.post('/forgot-password', validation(validators.forgetPassword), errorHandler(authController.forgetPassword))

/**
 * POST /reset-password
 * Reset password using token received via email
 * @param {string} token - Password reset token
 * @param {string} password - New password
 * @returns {Object} Success message
 */
router.post('/reset-password', validation(validators.resetPassword), errorHandler(authController.resetPassword));

export default router