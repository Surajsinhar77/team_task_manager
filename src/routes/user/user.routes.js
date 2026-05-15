import { Router } from "express";
import { userInfo , GetUserByEmail , GetUserById} from "../../controller/user/user.controller.js";
import { protect } from "../../middleware/auth.middleware.js"

const router = Router();

router.use(protect);

router.get("/me", userInfo);
router.get("/email", GetUserByEmail);
router.get("/:id", GetUserById);

export default router;