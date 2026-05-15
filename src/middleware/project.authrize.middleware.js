import AsyncHandler from "../utils/asyncHandler.js"
import ApiError from "../utils/apiError.js"
import Project from "../model/projects/project.model.js"
import Task from "../model/projects/task.model.js"
import Member from "../model/projects/member.model.js"


export const projectUserAuthorizeHelper = AsyncHandler(async (req, res, next ) => {
    const userId = req.user._id;
    const projectId = req.params.projectId || req.body.projectId || req.query.projectId;
    console.log("projectId", projectId);

    if (!projectId) {
        return next(new ApiError(400, "Project ID is required for authorization"));
    }

    // Check if the user is a member of the project
    const isMember = await Member.findOne({ project: projectId, member: userId });
    if (!isMember) {
        return next(new ApiError(403, "You are not authorized to access this project"));
    }

    req.project ={
        id: projectId,
        role : isMember.role
    };

    next();
})

