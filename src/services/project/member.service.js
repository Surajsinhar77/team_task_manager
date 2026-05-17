import Project from '../../model/projects/project.model.js';
import Member from '../../model/projects/member.model.js';
import User from '../../model/auth/user.model.js';
import ApiError from '../../utils/apiError.js';

class MemberService {

    addMember = async (projectId, email) => {

        const user = await User.findOne({ email });
        if (!user) {
            throw new ApiError(404, 'User not found');
        }

        const existingMember = await Member.findOne({ project: projectId, member: user._id });
        if (existingMember) {
            throw new ApiError(409, 'User is already a member of this project');
        }

        const member = new Member({ project: projectId, member: user._id });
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