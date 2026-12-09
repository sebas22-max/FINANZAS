const modelo = require("..//models/gastos.model")

class GastosController{
    static async obtenerGastos(req,res){
        
        const datos = await modelo.obtenerGastos()
        return res.json(
            datos
        )
    }
    static async crearGastos(req,res){
        const { monto, fecha, id_categorias } = req.body
        const nuevoGasto = await modelo.crearGastos({ monto, fecha, id_categorias })
        return res.json(nuevoGasto)
    }
}


module.exports = GastosController