import { Router } from "express";
import Validate from "../../middleware/validate.middleware.js";
import { loginSchema, registerSchema } from "../../validation/auth/auth.validation.js";
import { register, login, refreshToken } from "../../controller/auth/auth.controller.js";

const router = Router();


router.post("/register", 
    Validate(registerSchema),
    register
)


router.post("/login",
    Validate(loginSchema),
    login
)

router.post("/refresh-token", refreshToken)

export default router;