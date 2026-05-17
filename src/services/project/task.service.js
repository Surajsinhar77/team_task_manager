import Task from '../../model/projects/task.model.js';
import ApiError from '../../utils/apiError.js';
import Project from '../../model/projects/project.model.js';
import Member from '../../model/projects/member.model.js';

class TaskService {

    createTask = async (user, projectId, title, description, assignedTo, dueDate, priority, status) => {
        const project = await Project.findById(projectId);
        if (!project) {
            throw new ApiError(404, 'Project not found');
        }

        const isMember = await Member.findOne({ project: projectId, member: user._id });
        if (!isMember) {
            throw new ApiError(403, 'You are not a member of this project');
        }

        if (isMember.role === 'user') {
            throw new ApiError(403, 'You are not allowed to create tasks in this project');
        }

        const task = new Task({
            assignedBy: user._id,
            project: projectId,
            title, description,
            assignedTo,
            dueDate,
            priority,
            status
        });
        await task.save();
        return task;
    }

    deleteTask = async (user, taskId) => {
        const task = await Task.findById(taskId);
        if (!task) {
            throw new ApiError(404, 'Task not found');
        }

        const project = await Project.findById(task.project);
        if (!project) {
            throw new ApiError(404, 'Project not found');
        }

        const isMember = await Member.findOne({ project: project._id, member: user._id });
        if (!isMember) {
            throw new ApiError(403, 'You are not a member of this project');
        }

        if (isMember.role === 'user') {
            throw new ApiError(403, 'You are not allowed to delete tasks in this project');
        }

        await Task.findByIdAndDelete(taskId);
    }

    getProjectTasks = async (user, projectId) => {
        const project = await Project.findById({ _id: projectId });
        if (!project) {
            throw new ApiError(404, 'Project not found');
        }

        const isMember = await Member.findOne({ project: project._id, member: user._id });
        if (!isMember) {
            throw new ApiError(403, 'You are not a member of this project');
        }

        return await Task.find({ project: projectId });
    }

    updateTaskStatus = async (user, taskId, status) => {
        const task = await Task.findById(taskId);
        if (!task) {
            throw new ApiError(404, 'Task not found');
        }

        const project = await Project.findById(task.project);
        if (!project) {
            throw new ApiError(404, 'Project not found');
        }

        const isMember = await Member.findOne({ project: project._id, member: user._id });
        if (!isMember) {
            throw new ApiError(403, 'You are not a member of this project');
        }

        task.status = status;
        await task.save();
        return task;
    }
}


export default new TaskService();