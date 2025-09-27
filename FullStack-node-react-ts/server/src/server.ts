import express from "express";
import router from "./router";
import db from "./config/db";
import colors from "colors";
import cors, { CorsOptions } from "cors";
import morgan from "morgan";

import swaggerUI from "swagger-ui-express";
import swaggerSpec from "./config/swagger";

//Conectar a base de datos
export async function connectDB() {
    try{
        await db.authenticate()
        db.sync()
        //console.log(colors.blue('Conexión exitosa a la DB'))
    }catch(error){
        //console.log(error)
        console.log(colors.red('Hubo un error al conectar a la DB'))
    }
}
connectDB()

//Inicializar express
const server = express()

//Permitir conexiones
const corsOptions : CorsOptions = {
    origin: function(origin, callback){
        if(origin === process.env.FONTEND_URL){
            callback(null, true)
        }else{
            callback(new Error('Error de CORS'))
        }
    }
}
server.use(cors(corsOptions))

//Leer datos de formularios
server.use(express.json())

//Morgan
server.use(morgan('dev'))

//Rutas
server.use('/api/products', router)

//Docs
server.use('/docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec))

//Routing
export default server