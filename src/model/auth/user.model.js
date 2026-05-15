import mongoose, { Schema, Model, Document } from "mongoose";
import bcrypt from "bcryptjs";
import { timeStamp } from "node:console";

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    }
},
    { timestamps: true }
);


const User = mongoose.model("User", userSchema);

export default User;