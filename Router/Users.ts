
import {Router} from "express";
import UsersController from "../Controller/UsersController";


const router = Router();

router.get('/', UsersController.login);
router.post('/', UsersController.checkLogin);

export default router;