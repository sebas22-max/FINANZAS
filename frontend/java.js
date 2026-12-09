let monto = document.getElementById("monto")
let fecha = document.getElementById("fecha")
const categorias = document.getElementById('Categoria')


fetch('http://localhost:3000/api/categorias')
.then(respuesta => respuesta.json())
.then(datos => {

for (i=0;i < datos.length; i++) {
    categorias.innerHTML += `<option value="${datos[i].id_categorias}">${datos[i].nombre}</option>`
}
})
const gastos = document.getElementById('registros')
fetch('http://localhost:3000/api/gastos')
.then(respuesta => respuesta.json())
.then(datos => {

for (i=0; i < datos.length; i++) {
  lista.innerHTML += `<div class="registro">
  <span>${datos[i].monto}</span>
    <span>${datos[i].fecha}</span>
    <span>${datos[i].id_categorias}</span>
    <div class="eleccion">
        <span class="">Eliminar</span>
        <span class="">Editar</span>
    </div>
</div>`
}
})

function guardarGasto(){
  const formulario = {
  monto: monto.valueNumber,
  categoria: categoria.value,
   fecha: fecha.value,
}
fetch('http://localhost:3000/api/gastos',{
  method: 'POST',
  headers: {
    'content-type': 'application/json'
  },
  body: JSON.stringify(formulario)
})
}