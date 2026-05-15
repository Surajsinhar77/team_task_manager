import PorjectService from '../../services/project/project.service.js';
import AsyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/apiResponse.js';
import ApiError from '../../utils/apiError.js';


export const createProject = AsyncHandler(async (req, res) => {
    const { name, description } = req.body;
    const owner = req.user._id;

    const project = await PorjectService.createProject(name, description, owner);
    res.status(201).json(new ApiResponse(201, project, 'Project created successfully'));
});

export const deleteProject = AsyncHandler(async (req, res) => {
    const { projectId } = req.params;
    await PorjectService.deleteProject(projectId);
    res.status(200).json(new ApiResponse(200, null, 'Project deleted successfully'));
});


export const getProjectDetails = AsyncHandler(async (req, res) => {
    const { projectId } = req.params;
    const project = await PorjectService.getProjectById(projectId);
    res.status(200).json(new ApiResponse(200, project, 'Project details retrieved successfully'));
});

export const listUserProjects = AsyncHandler(async (req, res) => {
    const userId = req.user._id;
    const projects = await PorjectService.getProjectListIfMember(userId);
    res.status(200).json(new ApiResponse(200, projects, 'User projects retrieved successfully'));
});


