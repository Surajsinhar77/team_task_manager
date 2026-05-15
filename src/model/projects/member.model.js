import { Schema, model } from "mongoose";
import { ROLES, ROLES_LIST } from "../../config/constant.js";

const memberSchema = new Schema({
    project: {
        type: Schema.Types.ObjectId,
        ref: "Project",
        required: true
    },
    member: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    role: {
        type: String,
        enum: ROLES_LIST,
        default: ROLES.USER
    },
}, { timestamps: true });

const Member = model("Member", memberSchema);

export default Member;