import { Router } from 'express';
import authRoutes from './auth/auth.routers.js';
import userRoutes from './user/user.routes.js';
import projectRoutes from './project/project.routes.js';
import memberRoutes from './project/member.routes.js';
import taskRoutes from './project/task.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/user', userRoutes);
router.use('/project', projectRoutes);
router.use('/project-member', memberRoutes);
router.use('/project-task', taskRoutes);

export default router;


