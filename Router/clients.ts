
import {Router} from "express";
import ClientsController from "../Controller/ClientsController";


const router = Router();

router.get('/clients/',ClientsController.index);
router.get('/clients/:id',ClientsController.show);

router.get('/clients/create',ClientsController.create);
router.post('/clients/create', ClientsController.store)

router.get('/clients/edit/:id', ClientsController.edit)
router.post('/clients/edit/:id', ClientsController.update)

router.get('/clients/del/:id', ClientsController.del)


export default router;