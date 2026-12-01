const modelo = require("..//models/gastos.model")

class GastosController{
    static async obtenerGastos(req,res){
        
        const datos = await modelo.obtenerGastos()
        return res.json(
            datos
        )
    }
    static async crearGastos(req,res){
        const { monto, fecha, ct_id } = req.body
        const nuevoGasto = await modelo.crearGastos({ monto, fecha, ct_id })
        return res.json(nuevoGasto)
    }
}


module.exports = GastosController