import { nanoid } from "nanoid";
import RevokedToken from "../../../DB/models/revokedToken.model.js";
import { User } from "../../../DB/models/user.model.js";
import { ErrorClass } from "../../../utils/error-class.utils.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { myEmail } from "../../../utils/sendEmail.js";
import crypto from "crypto";

// register new user
export const register = async (req, res, next) => {
    const { name, email, password } = req.body;

    const user = await User.findOne({ email });
    if (user) {
        return next(new ErrorClass(
            "User already exists",
            400
        ));
    }

    const newUser = new User({
        name,
        email,
        password
    });

    await newUser.save();


    return res.status(201).json({
        success: true,
        message: "User registered successfully",
        user: {
            name: newUser.name,
            email: newUser.email
        }
    });
}


// login user
export const login = async (req, res, next) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
        return next(new ErrorClass(
            "Invalid email or password",
            404
        ));
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return next(new ErrorClass(
            "Invalid email or password",
            400
        ));
    }

    if (!process.env.JWT_PRIVATE_KEY) {
        return next(new ErrorClass(
            "Internal Server Error: Encryption keys are missing.",
            500
        ));
    }
    const privateKey = process.env.JWT_PRIVATE_KEY.replace(/\\n/g, '\n');
    const token = jwt.sign(
        { id: user._id, isLoggedIn: true },
        privateKey,
        {
            algorithm: 'RS256',
            expiresIn: 60 * 60 * 24
        }
    );

    const userResponse = {
        id: user._id,
        name: user.name,
        email: user.email
    };

    return res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: userResponse
    });

}


//🔐 PATCH /upload-profile-pic
export const uploadProfilePic = async (req, res, next) => {

    if (!req.file) {
        return next(new ErrorClass(
            "No file uploaded",
            400
        ));
    }

    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) {
        return next(new ErrorClass(
            "User not found",
            404
        ));
    }

    user.profilePicture = req.file.destination + "/" + req.file.filename

    await user.save();

    return res.status(200).json({
        success: true,
        message: "Profile picture uploaded successfully",
        profilePicture: user.profilePicture
    });

}


// 🔐 POST /logout
export const logout = async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new ErrorClass("Email and password are required", 400));
    }

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return next(new ErrorClass("Invalid email or password", 401));
    }

    const currentToken = req.token;

    if (!currentToken) {
        return next(new ErrorClass("No active session found", 400));
    }

    await RevokedToken.create({ token: currentToken });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully, token revoked."
    });
};

// 🔐 POST /forget-password

export const forgetPassword = async (req, res, next) => {
    const { email } = req.body;

    if (!email) {
        return next(new ErrorClass("Email is required", 400));
    }

    const user = await User.findOne({ email });
    if (!user) {
        return next(new ErrorClass(
            "If the email is associated with an account, you will receive an OTP shortly.",
            200 
        ));
    }

    const OTP = crypto.randomInt(100000, 1000000).toString();

    user.otp = OTP;
    user.otpExpiry = new Date(Date.now() + 15 * 60 * 1000); 
    await user.save();

    await myEmail(
        email,
        "Password Reset OTP",
        `<p>Your OTP for password reset is: <b>${OTP}</b></p><p>This OTP is valid for 15 minutes.</p>`
    );

    return res.status(200).json({
        success: true,
        message: "OTP sent to email successfully",
    });

}



// 🔐 POST /reset-password 
export const resetPassword = async (req, res, next) => {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
        return next(new ErrorClass("Email, OTP, and new password are required", 400));
    }

    const user = await User.findOne({ email });
    if (!user || user.otp !== otp) {
        return next(new ErrorClass("Invalid email or OTP", 400));
    }

    const currentTime = new Date();
    if (currentTime > user.otpExpiry) {
        return next(new ErrorClass("OTP has expired, please request a new one", 400));
    }

    user.password = newPassword; 

    user.otp = undefined;
    user.otpExpiry = undefined;

    
    await user.save();

    return res.status(200).json({
        success: true,
        message: "Password has been reset successfully."
    });
};
