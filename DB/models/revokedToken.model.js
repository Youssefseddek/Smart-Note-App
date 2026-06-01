import { Schema, model } from "mongoose";

const revokedTokenSchema = new Schema({
    token: {
        type: String,
        required: true,
        unique: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: '1d' 
    }
});

const RevokedToken = model("RevokedToken", revokedTokenSchema);
export default RevokedToken;