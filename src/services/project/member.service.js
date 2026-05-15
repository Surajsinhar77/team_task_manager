import Project from '../../model/projects/project.model.js';
import Member from '../../model/projects/member.model.js';
import ApiError from '../../utils/apiError.js';

class MemberService {

    addMember = async (projectId, userId) => {
        const existingMember = await Member.findOne({ project: projectId, member: userId });
        if (existingMember) {
            throw new ApiError(409, 'User is already a member of this project');
        }

        const member = new Member({ project: projectId, member: userId });
        await member.save();
        return member;
    }

    removeMember = async (projectId, userId) => {
        const member = await Member.findOneAndDelete({
            project: projectId,
            member: userId
        });

        if (!member) {
            throw new ApiError(404, 'Member not found in this project');
        }
    }

    getProjectMembers = async (projectId) => {
        const members = await Member.find({ project: projectId }).populate('member', 'name email');
        return members;
    }

}

export default new MemberService();