
import { NextFunction, Request, Response } from "express";
import { IUsers } from "../Model/Users";
import UsersModel from "../Model/UsersModel";

function login(req: Request, res:Response, next: any){
    
    res.render("login")
}


async function checkLogin(req: Request, res:Response, next: any){
    
    const login = req.body as IUsers;

    try {
        let logado = await UsersModel.findOne({
        where: {
            user: login.user,
            password: login.password
        }
    });

    if(logado != null){
        res.redirect('clients');
    }else{
        //console.log("Senha inválida!");
        throw new Error("Senha inválida!")
    }
    } catch (erro) {
        console.log(erro);
        res.status(500).end();
    }
}


export default {login, checkLogin};
