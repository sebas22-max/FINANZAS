let monto = document.getElementById("monto")
let fecha = document.getElementById("fecha")

const categorias = document.getElementById('Categoria')
const registros = document.getElementById('registros')


fetch('http://localhost:3000/api/categorias')
.then(respuesta => respuesta.json())
.then(datos => {

for (i=0;i < datos.length; i++) {
    categorias.innerHTML += `<option value="${datos[i].id_categoria}">${datos[i].nombre}</option>`
}
})

fetch('http://localhost:3000/api/gastos')
.then(respuesta => respuesta.json())
.then(datos => {

for (i=0; i < datos.length; i++) {
  registros.innerHTML += `<div  class="registro">

        <span>${datos[i].monto}</span>
        <span>${datos[i].tipo}</span>
        <div>
            <button id="eliminarGasto" onclick="eliminarGasto()">ELIMINAR</button>
            <button id="editarGasto" onclick="editarGasto()">EDITAR</button>

        </div>
    </div>`
}
})

function guardarGasto(){
  const formulario = {
  monto: monto.value,
  fecha: fecha.value,
  id_categorias: categorias.value,
}
fetch('http://localhost:3000/api/gastos', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(formulario)
})

}