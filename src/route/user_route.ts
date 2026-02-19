import { Router } from "express";
import * as userController from "../controller/userController";
import { protect } from "../middleware/auth";
const router: Router = Router();

router.post("/signup", userController.createUser);

export default router;
