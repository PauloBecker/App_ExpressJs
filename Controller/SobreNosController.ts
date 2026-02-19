
import { Request, Response } from "express";

function sobreNos(req: Request, res: Response){
    res.render('/SobreNos');
}

export default {sobreNos};