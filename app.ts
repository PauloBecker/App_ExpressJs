
import express from "express";
import clientsRouter from "./Router/clients";
import UserRouter from "./Router/Users"
import sobreNosRouter from "./Router/clients";
import db from "./db";

//console.log("Rodando app.ts com ts-node!");

const app = express();

app.use(express.urlencoded({extended: true}));
app.use(clientsRouter);
app.use(UserRouter);
app.set('view engine', 'pug');
app.set('views', './Views');


db.sync().then(() => {
    console.log("Conectado com o banco: " + process.env.DB_NAME);
    
}).then(() => {
    app.listen(process.env.PORT, () => {
        console.log("Servidor criado");
        
    })
});

/*
app.listen(process.env.PORT, () => {
    console.log("Servidor criado...");
    
});

*/