
import { NextFunction, Request, Response } from "express";
import { IClients } from "../Model/Clients";
import ClientsModel from "../Model/ClientsModel";

async function index(req: Request, res:Response, next: any){
    //res.render('index');
    const client = await ClientsModel.findAll();
    res.json(client)
}
/*
async function show(req: Request, res: Response, next: any){
    const client = await ClientsModel.findByPk(req.params.id);
    res.json(client)
}*/

export async function show(
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
) {
    try {
        const id = Number(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({ message: "ID inválido" });
        }

        const client = await ClientsModel.findByPk(id);

        if (!client) {
            return res.status(404).json({ message: "Cliente não encontrado" });
        }

        return res.status(200).json(client);

    } catch (error) {
        next(error);
    }
}
/*
async function edit(req: Request, res: Response, next: any){
    const client = await ClientsModel.findByPk(Number(req.params.id));
    res.render("edit", {client: client});
}*/


export async function edit(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).render("error", {
        message: "ID inválido"
      });
    }

    const client = await ClientsModel.findByPk(id);

    if (!client) {
      return res.status(404).render("error", {
        message: "Cliente não encontrado"
      });
    }

    return res.render("edit", { client });

  } catch (error) {
    next(error);
  }
}


async function update(req: Request, res: Response, next: any){
    await ClientsModel.update(
        req.body as IClients, {
            where: {
                id: req.params.id
            }
        }
    );
    res.redirect('/');
}

function create(req: Request, res: Response, next: any) {
    res.render("Create");
}

async function store(req: Request, res: Response, next: any) {
    let clients = req.body as IClients;
    await ClientsModel.create({...clients});
    res.redirect('/');
}

async function del(req: Request, res: Response, next: any) {
    await ClientsModel.destroy(
        {
            where: {
                id: req.params.id
            }
        }
    )
    res.redirect('/');
}

export default {index, create, store, show,edit, update, del};
