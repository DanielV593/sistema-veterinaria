//CREAMOS e inicializamos EL SERVIDOR

//CREAMOS LOS IMPORTS PARA LA INTERCONEXIÓN
import "dotenv/config";
import app from "./src/app.js";
import conectarBD from "./src/config/database.js";

//INDICAMOS POR EL PUERTO QUE SALDRÁ
const PORT = process.env.PORT || 3000;

//INICAMOS EL SERVIDOR
const iniciarServidor = async() => {
    try{
        //LE INDICA QUE ESPERE LA CONEXION
        await conectarBD();
        // LE INDICA POR DONDE DEBE IR LA RUTA
        app.listen(PORT, ( )=> {
        //MENSAJE POR CONSOLA DE EXITO
        console.log(`servidor ejecutandose en el http://localhost:${PORT}`);
        });
    }catch(error){
        //MENSAJE POR CONSOLA DE FALLO
        console.error("Error al iniciar el servidor: ", error.message);
        //EL 1 SIGNFICA EXITO, true
        process.exit(1);
    }
};

//INICIALIZAMOS EL METODO
iniciarServidor();