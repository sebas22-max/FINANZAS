const database = require("../db/conexion_db")

class GastosModel{

    static async obtenerGastos(){
        const [resultado] = await database.query("SELECT * FROM registros")
        //[datos][metadatos]
        console.log(resultado)
        return resultado
        
    }
    static async obtenerCategorias(){
        const [resultado] = await database.query("SELECT * FROM categorias")
        return resultado
    }
    static async crearGastos(gasto){
        const [resultado] = await database.query("INSERT INTO registros SET ?", [gasto])
        return resultado
    }
}

module.exports = GastosModel
