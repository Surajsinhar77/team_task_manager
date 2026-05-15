import { Router } from 'express';
import { protect } from '../../middleware/auth.middleware.js';
import { ProjectAuthorize } from '../../middleware/authorize.middleware.js';
import { projectUserAuthorizeHelper } from '../../middleware/project.authrize.middleware.js';
import Validate from '../../middleware/validate.middleware.js';
import { 
    createProjectSchema, 
    deleteProjectSchema 
} from '../../validation/project/project.validation.js';
import { ROLES, ROLES_LIST } from '../../config/constant.js';
import { createProject, deleteProject, getProjectDetails, listUserProjects } from '../../controller/project/project.controller.js';



const router = Router();

router.use(protect);

router.post('/create',
    protect,
    Validate(createProjectSchema),
    createProject
);

router.delete('/delete/:projectId',
    protect,
    Validate(deleteProjectSchema),
    projectUserAuthorizeHelper,
    ProjectAuthorize([ROLES.ADMIN]),
    deleteProject
);


router.get('/details/:projectId',
    protect,
    Validate(deleteProjectSchema),
    getProjectDetails
);

router.get('/list',
    protect,
    listUserProjects
);




export default router;