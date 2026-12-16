const express = require("express")
const router = express.Router()

const controller = require("../controller/gastos.controller")
const categorias = require("../controller/categorias.controller")

router.get("/gastos",controller.obtenerGastos)
router.get("/registros",controller.obtenerRegistros)
router.get("/categorias",categorias.obtenerCategorias)
router.post("/gastos",controller.crearGastos)
module.exports = router
