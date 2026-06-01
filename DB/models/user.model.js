import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    profilePicture: {
        type: String,
        default: "https://www.pngall.com/wp-content/uploads/5/User-Profile-PNG-High-Quality-Image.png"
    },
    otp: { type: String },
    otpExpiry: { type: Date }


}, {
    timestamps: true
});

userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }

    try {
        this.password = await bcrypt.hash(this.password, +process.env.SALT_ROUND);
    } catch (err) {
        throw err;
    }
});

export const User = mongoose.model("User", userSchema);