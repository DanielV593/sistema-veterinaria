import mongoose from "mongoose";

//CREAMOS CONSTANTE PARA CONECTAR A LA BDD
const conectarBD = async() => {
    try{
        await mongoose.connect(process.env.MONGO_URI);

        //MENSAJE EN CONSOLA INDICANDO CONEXIÓN
        console.log("MongoDB conectado correctamente.")
        //INDICA SI FALLÓ LA CONEXIÓN
        //CONTROL DE ERRORES
    }catch(error){
        console.error("Error al conectar MongoDB: ", error.message)
        throw error;
    }
}

//INICIALIZA LA FUNCIÓN
export default conectarBD;