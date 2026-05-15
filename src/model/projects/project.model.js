import { Schema, model } from "mongoose";


const projectSchema = new Schema({
    name:{
        type: String,
        required: true,
        unique: true
    },
    description:{
        type: String,
        required: true
    },
    owner:{
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
},{timestamps: true});


const Project = model("Project", projectSchema);

export default Project;