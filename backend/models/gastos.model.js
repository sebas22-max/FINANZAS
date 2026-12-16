const database = require("../db/conexion_db")

class GastosModel{

    static async obtenerGastos(){
        const [resultado] = await database.query(`SELECT registros.*, categorias.nombre AS categoria 
            FROM registros 
            INNER JOIN categorias 
            ON registros.id_categoria = categorias.id_categoria
            WHERE registros.id_registro = 'gastos'`)
        //[datos][metadatos]
        console.log(resultado)
        return resultado
        
    }
     static async obtenerRegistros() {
        const [resultado] = await database.query(
            `SELECT registros.*, categorias.nombre AS categoria
            FROM registros
            INNER JOIN categorias
            ON registros.id_categoria = categorias.id_categoria`
        )

        return resultado
    }

    static async obtenerCategorias(){
        const [resultado] = await database.query("SELECT * FROM categorias")
        return resultado
    }

    static async crearGastos(gasto){
        const { monto, fecha, id_categorias } = gasto
        const [resultado] = await database.query(
            "INSERT INTO registros (monto, fecha, tipo, id_categoria) VALUES (?, ?, 'gastos', ?)",
            [monto, fecha, id_categorias]
        )
        return { id: resultado.insertId, ...gasto }
    }
}

module.exports = GastosModel
