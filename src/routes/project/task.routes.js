import { Router } from 'express';
import { protect } from '../../middleware/auth.middleware.js';
import { ProjectAuthorize } from '../../middleware/authorize.middleware.js';
import { projectUserAuthorizeHelper } from '../../middleware/project.authrize.middleware.js';
import Validate from '../../middleware/validate.middleware.js';
import { 
    addTaskSchema,
    deleteTaskSchema,
    getProjectTasksSchema,
    updateTaskStatusSchema
} from '../../validation/project/task.validation.js';
import { ROLES, ROLES_LIST } from '../../config/constant.js';
import { 
    createTask,
    deleteTask,
    getProjectTasks,
    updateTaskStatus
} from '../../controller/project/task.controller.js';


const router = Router();
router.use(protect);

router.post(
    '/:projectId/tasks', 
    Validate(addTaskSchema),
    projectUserAuthorizeHelper,
    ProjectAuthorize([ROLES.ADMIN]), 
    createTask
);


router.delete(
    '/:taskId/tasks', 
    Validate(deleteTaskSchema),
    projectUserAuthorizeHelper,
    ProjectAuthorize([ROLES.ADMIN]), 
    deleteTask
);

router.get(
    '/:projectId/tasks', 
    Validate(getProjectTasksSchema),
    projectUserAuthorizeHelper,
    ProjectAuthorize([ROLES.ADMIN, ROLES.USER]), 
    getProjectTasks
);


router.put(
    '/:taskId/tasks/status', 
    Validate(updateTaskStatusSchema),
    projectUserAuthorizeHelper,
    ProjectAuthorize([ROLES.ADMIN, ROLES.USER]), 
    updateTaskStatus
);


export default router;