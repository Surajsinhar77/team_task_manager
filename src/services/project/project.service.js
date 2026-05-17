import Project from "../../model/projects/project.model.js";
import Member from "../../model/projects/member.model.js";
import { ROLES } from "../../config/constant.js";
import ApiError from "../../utils/apiError.js";


class ProjectService {

    checkProjectExists = async(name)=> {
        const existingProject = await Project.findOne({ name });
        return !!existingProject;
    }


    createProject = async (name, description, owner) => {
        if (await this.checkProjectExists(name)) {
            throw new ApiError(409, 'Project with this name already exists');
        }

        const project = new Project({ name, description, owner });
        await project.save();

        const member = new Member({ project: project._id, member: owner, role: ROLES.ADMIN });
        await member.save();
        return project;
    }


    deleteProject = async (projectId) => {
        const project = await Project.findById(projectId);
        if (!project) {
            throw new ApiError(404, 'Project not found');
        }
        await Project.findByIdAndDelete(projectId);
    }


    getProjectListIfMember = async (userId) => {
        const memberships = await Member.find({ member: userId }).populate('project');
        return memberships.map(membership => membership.project);
    }

    getProjectById = async (projectId) => {
        const project = await Project.findById(projectId);
        if (!project) {
            throw new ApiError(404, 'Project not found');
        }
        return project; 
    }
}


export default new ProjectService();