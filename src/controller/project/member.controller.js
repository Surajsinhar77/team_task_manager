import MemberService from '../../services/project/member.service.js';
import AsyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/apiResponse.js';
import ApiError from '../../utils/apiError.js';


export const addMember = AsyncHandler(async (req, res) => {
    const { projectId } = req.params;
    const { email } = req.body;
    console.log('Adding member with email:', email, 'to project:', projectId);
    const project = await MemberService.addMember(projectId, email);
    res.status(200).json(new ApiResponse(200, project, 'Member added successfully'));
});

export const removeMember = AsyncHandler(async (req, res) => {
    const { projectId, memberId } = req.body;
    await MemberService.removeMember(projectId, memberId);
    res.status(200).json(new ApiResponse(200, null, 'Member removed successfully'));
});

export const getProjectMembers = AsyncHandler(async (req, res) => {
    const { projectId } = req.params;
    const members = await MemberService.getProjectMembers(projectId);
    res.status(200).json(new ApiResponse(200, members, 'Project members retrieved successfully'));
});

