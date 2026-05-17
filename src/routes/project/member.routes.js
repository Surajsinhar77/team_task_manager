import { Router } from 'express';
import { protect } from '../../middleware/auth.middleware.js';
import { ProjectAuthorize } from '../../middleware/authorize.middleware.js';
import { projectUserAuthorizeHelper } from '../../middleware/project.authrize.middleware.js';
import Validate from '../../middleware/validate.middleware.js';
import { 
    addMemberSchema,
    removeMemberSchema,
    getMembersSchema
} from '../../validation/project/member.validation.js';
import { ROLES, ROLES_LIST } from '../../config/constant.js';
import { addMember, removeMember, getProjectMembers } from '../../controller/project/member.controller.js';


const router = Router();

router.use(protect);

router.post(
    '/add-member/:projectId/members', 
    Validate(addMemberSchema), 
    projectUserAuthorizeHelper,
    ProjectAuthorize([ROLES.ADMIN]), 
    addMember
);

router.delete(
    '/remove-member/:projectId/members', 
    Validate(removeMemberSchema), 
    projectUserAuthorizeHelper,
    ProjectAuthorize([ROLES.ADMIN]), 
    removeMember
);


router.get(
    '/:projectId/members', 
    projectUserAuthorizeHelper,
    ProjectAuthorize([ROLES.ADMIN], [ROLES.MEMBER]), 
    getProjectMembers
);

export default router;