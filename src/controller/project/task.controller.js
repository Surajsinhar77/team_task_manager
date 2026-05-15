import AsyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/apiResponse.js';
import ApiError from '../../utils/apiError.js';
import TaskService from '../../services/project/task.service.js';

export const createTask = AsyncHandler(async (req, res) => {
    const { title, description, projectId, assignedTo, dueDate, priority, status } = req.body;
    const user = req.user; 

    const task = await TaskService.createTask(user,projectId, title, description , assignedTo, dueDate, priority, status);
    res.status(201).json(new ApiResponse(201, task, 'Task created successfully'));
});


export const deleteTask = AsyncHandler(async (req, res) => {
    const { taskId } = req.params;
    const user = req.user;

    await TaskService.deleteTask(user, taskId);
    res.status(200).json(new ApiResponse(200, null, 'Task deleted successfully'));
});


export const getProjectTasks = AsyncHandler(async (req, res) => {
    const { projectId } = req.params;
    const tasks = await TaskService.getProjectTasks(req.user, projectId);
    res.status(200).json(new ApiResponse(200, tasks, 'Tasks retrieved successfully'));
});

export const updateTaskStatus = AsyncHandler(async (req, res) => {
    const { taskId } = req.params;
    const { status } = req.body;
    const user = req.user;
    const updatedTask = await TaskService.updateTaskStatus(user, taskId, status);
    res.status(200).json(new ApiResponse(200, updatedTask, 'Task status updated successfully'));
});

