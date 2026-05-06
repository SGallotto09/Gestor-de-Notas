window.onload = iniciar;

class Nota {
    id;
    nombre;
    descripcion;
    fechaHora;
    constructor(id, nombre, descripcion){
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.fechaHora = this.AsignarFechaYHoraActual();
    }

    AsignarFechaYHoraActual() {
        let fechaActual = new Date();

        let anio = fechaActual.getFullYear();
        let mes = fechaActual.getMonth() + 1;
        if(mes < 10) {
            mes = "0" + mes;
        }
        let dia = fechaActual.getDate();
        if(dia < 10) {
            dia = "0" + dia;
        }
        let hora = fechaActual.getHours();
        let minutos = fechaActual.getMinutes();
        if(minutos < 10) {
            minutos = "0" + minutos;
        }
        let mensaje = `${dia}/${mes}/${anio} - ${hora}:${minutos}`;
        return mensaje;
    }
}

function iniciar()
{
    let notaAEditar;
    const btnTema = document.getElementById("btnTema");
    btnTema.addEventListener("click", cambiarTemaPagina);

    const btnAgregarNota = document.getElementById("btnAgregarNota");
    btnAgregarNota.addEventListener("click", function() {
        debugger;
        if (btnAgregarNota.textContent.trim() === "Agregar nota") {
            RecibirNota();
            EscribirCantidadNotas();
        }
        else if (btnAgregarNota.textContent.trim() === "Modificar nota") { 
            GuardarCambios(notaAEditar.id);
        }
    } );

    const btnBuscarNota = document.getElementById("btnBuscarNota");
    btnBuscarNota.addEventListener("click", BuscarNota)

    const iconoBuscarNota = document.getElementById("iconoBuscarNota");
    iconoBuscarNota.addEventListener("click", BuscarNota);   

    // OBTENGO TODO MI CONTENEDOR DE NOTAS PARA TRABAJR CON SUS BOTONES
    let lista = document.getElementById("lista-notas");
    lista.addEventListener("click", function(e) {
        let boton = e.target.closest("button");
        if (boton.id === "btnEliminarNota") {
            let notas = EliminarNota(boton);
            GuardarNotas(notas);
            MostrarNota();
            EscribirCantidadNotas();
        }
        else if (boton.id === "btnEditarNota"){
            notaAEditar = EditarNota(boton);
            CompletarCamposParaEditar(notaAEditar);
        }
    })

    let notas = ObtenerNotas();
    EscribirCantidadNotas();
    MostrarNota();
}

function cambiarTemaPagina(){
    const root = document.documentElement;

    const esOscuro = getComputedStyle(root)
        .getPropertyValue("--color-fondo-general").trim() === "#0f172a";

    if(esOscuro) {
        root.style.setProperty("--color-fondo-general", "var(--color-fondo-general-claro)");
        root.style.setProperty("--color-fondo-contenedores", "var(--color-fondo-contenedores-claro)");
        root.style.setProperty("--color-fondo-inputs", "var(--color-fondo-inputs-claro)");
        root.style.setProperty("--color-bordes-inputs", "var(--color-bordes-inputs-claro)");
        root.style.setProperty("--color-letra-inputs", "var(--color-letra-inputs-oscuro)");
        root.style.setProperty("--color-icono-btnTema", "var(--color-icono-btnTema-oscuro)");
        root.style.setProperty("--color-icono-btnTema-hover", "var(--color-icono-btnTema-claro)");
        root.style.setProperty("--background-btnTema", "var(--color-fondo-contenedores)");
        root.style.setProperty("--background-btnTema-hover", "var(--color-fondo-contenedores-oscuro)")
        root.style.setProperty("--color-fondo-nota", "var(--color-fondo-nota-oscuro)");
        root.style.setProperty("--color-borde-nota", "var(--color-borde-nota-claro)");
        root.style.setProperty("--color-letra-nota", "var(--color-letra-nota-claro)");
        CambiarIconoTema("oscuro");
    } else { 
        root.style.setProperty("--color-fondo-general", "var(--color-fondo-general-oscuro)");
        root.style.setProperty("--color-fondo-contenedores", "var(--color-fondo-contenedores-oscuro)");
        root.style.setProperty("--color-fondo-inputs", "var(--color-fondo-inputs-oscuro)");
        root.style.setProperty("--color-bordes-inputs", "var(--color-bordes-inputs-oscuro)");
        root.style.setProperty("--color-letra-inputs", "var(--color-letra-inputs-claro)");
        root.style.setProperty("--color-icono-btnTema", "var(--color-icono-btnTema-claro)");
        root.style.setProperty("--color-icono-btnTema-hover", "var(--color-icono-btnTema-oscuro)");
        root.style.setProperty("--background-btnTema", "var(--color-fondo-contenedores)");
        root.style.setProperty("--background-btnTema-hover", "var(--color-fondo-contenedores-claro)");
        root.style.setProperty("--color-fondo-nota", "var(--color-fondo-nota-claro)");
        root.style.setProperty("--color-borde-nota", "var(--color-borde-nota-oscuro)");
        root.style.setProperty("--color-letra-nota", "var(--color-letra-nota-oscuro)");
        CambiarIconoTema("claro");
    }
}

function CambiarIconoTema(temaActual) {
    let iconoTema = document.createElement("i");
    if (temaActual === "oscuro") {
        iconoTema.classList.add("fa-solid", "fa-moon")
    }
    else if (temaActual === "claro") {
        iconoTema.classList.add("fa-solid", "fa-sun")
    }

    let btnTema = document.getElementById("btnTema");
    btnTema.textContent = "";
    btnTema.appendChild(iconoTema);
}

function RecibirNota(){
    let notas = ObtenerNotas();

    let tituloNota = document.getElementById("txtTitulo").value;
    let descripcionNota = document.getElementById("txtDescripcion").value;
    if(ValidarCamposVacios(tituloNota, descripcionNota)) return;

    if (ValidarNotaRepetida(tituloNota, descripcionNota)) return;

    let nota = new Nota(AsignarId(notas), tituloNota, descripcionNota);
    
    notas.push(nota);

    GuardarNotas(notas);

    MostrarNota();
    LimpiarCampos();
}

function AsignarId(notas){
    if(notas.length === 0){
        return 0;
    }

    return notas[notas.length - 1].id + 1;
}

function GuardarNotas(notas){
    localStorage.setItem("notas", JSON.stringify(notas));
}

function ObtenerNotas(){
    let storage = localStorage.getItem("notas");

    if (!storage) return [];

    try {
        return JSON.parse(storage);
    } 
    catch (error){
        console.error = "No se pudo obtener los datos de la memoria. " + error;
        return [];
    }
}

function MostrarNota(){
    let notas = ObtenerNotas();
    const padre = document.getElementById("lista-notas");
    padre.innerHTML = "";

    for (let i = 0; i < notas.length; i++){
        let nota = notas[i];
        createElementInList(nota);
    }
}

function createElementInList(nota){
    /*
    <div class="nota">
        <div class="icono-nota">
            <h1><i class="fa-solid fa-file"></i> </h1>                
        </div>

        <div class="datos-nota">
            <h2>Ideas para el proyecto</h2>
            <p>Hacer login - buen disenio - tu vieja...</p>
            <p>29/04/2026 - 12:23</p>
        </div>

        <div class="botones-nota">
            <button id="btnEditarNota"><i class="fa-solid fa-pen"></i></button>
            <button id="btnEliminarNota"><i class="fa-solid fa-trash"></i></button>
        </div>
    </div> 
    */
    
    // CONTENEDOR DONDE SE CARGAN TODAS MIS NOTAS
    const padre = document.getElementById("lista-notas");

    // CREO EL CONTENEDOR DE MI NOTA
    const contenedorNota = document.createElement("div");
    contenedorNota.classList.add("nota");
    contenedorNota.id = nota.id;
    
    // DIV ICONO NOTA CON H1 (primer div)
    const divIconoNota = document.createElement("div");
    divIconoNota.classList.add("icono-nota");

    // h1 que contiene mi i con su nombre
    const h1IconoNota = document.createElement("h1");

    // creo el icono con sus clases
    const iconoNota = document.createElement("i");
    iconoNota.classList.add("fa-solid", "fa-file");

    // agrego el icono al h1, el h1 al div y el div al contendor
    h1IconoNota.appendChild(iconoNota);
    divIconoNota.appendChild(h1IconoNota);
    

    // SEGUNDO DIV CON LOS DATOS DE MI NOTA
    const divDatosNota = document.createElement("div")
    divDatosNota.classList.add("datos-nota");

    // TITULO DE LA NOTA
    let txtTitulo = document.createElement("h2");
    txtTitulo.innerHTML = nota.nombre;

    // DESCRIPCION DE LA NOTA
    let txtDescripcion = document.createElement("p");
    txtDescripcion.innerHTML = nota.descripcion;

    // FECHA DE LA NOTA
    let fechaNota = document.createElement("p");
    fechaNota.innerHTML = nota.fechaHora;

    divDatosNota.appendChild(txtTitulo);
    divDatosNota.appendChild(txtDescripcion);
    divDatosNota.appendChild(fechaNota);

    // DIV QUE CONTIENE LOS BOTONES EDITAR Y ELIMINAR DE LA NOTA
    const divBotonesNota = document.createElement("div");
    divBotonesNota.classList.add("botones-nota")
    
    // BOTON EDITAR
    const btnEditarNota = document.createElement("button");
    btnEditarNota.id = "btnEditarNota";

    const iconoEditarNota = document.createElement("i");
    iconoEditarNota.classList.add("fa-solid", "fa-pen")

    btnEditarNota.appendChild(iconoEditarNota);
    
    // BOTON ELIMINAR
    const btnEliminarNota = document.createElement("button");
    btnEliminarNota.id = "btnEliminarNota";

    const iconoEliminarNota = document.createElement("i");
    iconoEliminarNota.classList.add("fa-solid", "fa-trash");

    btnEliminarNota.appendChild(iconoEliminarNota);

    divBotonesNota.appendChild(btnEditarNota);
    divBotonesNota.appendChild(btnEliminarNota);

    contenedorNota.appendChild(divIconoNota);
    contenedorNota.appendChild(divDatosNota);
    contenedorNota.appendChild(divBotonesNota);

    padre.appendChild(contenedorNota);
}

function BuscarNota() {
    let notas = ObtenerNotas();
    let texto = document.getElementById("txtBuscarNotas").value;
    const padre = document.getElementById("lista-notas");
    
    if (texto.trim() !== "") {

        notas = notas.filter(nota => {
            return nota.nombre.toLowerCase().includes(texto.toLowerCase());
        });

        padre.innerHTML = "";
        for(let nota of notas) {            
            createElementInList(nota);
        }           
    }
    else { 
        padre.innerHTML = "";
        MostrarNota();
    }
}

function EliminarNota(boton) {
    let notas = ObtenerNotas();

    let contenedorNota = boton.closest(".nota");

    let idNota = parseInt(contenedorNota.id);

    notas = notas.filter(nota => nota.id !== idNota);

    return notas;
}

function EditarNota(boton) {
    let notas = ObtenerNotas();

    let contenedorNota = boton.closest(".nota");

    let idNota = parseInt(contenedorNota.id);

    let nota;
    for (let i = 0; i < notas.length; i++) {
        if (notas[i].id === idNota) {
            nota = notas[i];
        }
    }

    return nota;
}

function CompletarCamposParaEditar(nota) {
    let txtTitulo = document.getElementById("txtTitulo");
    let txtDescripcion = document.getElementById("txtDescripcion");
    let btnAgregarNota = document.getElementById("btnAgregarNota");

    txtTitulo.value = nota.nombre;
    txtDescripcion.value = nota.descripcion;

    let iconoModificarNota = document.createElement("i");
    iconoModificarNota.classList.add("fa-solid", "fa-pen");

    btnAgregarNota.textContent = "";
    btnAgregarNota.appendChild(iconoModificarNota);
    btnAgregarNota.append(" Modificar nota");
}

function GuardarCambios(idNota) {
    let notas = ObtenerNotas();
    let titulo = document.getElementById("txtTitulo").value;
    let descripcion = document.getElementById("txtDescripcion").value;

    if(ValidarCamposVacios(titulo, descripcion)) return;
    if(ValidarNotaRepetida(titulo, descripcion)) return;

    for (let i = 0; i < notas.length; i++) {
        if (notas[i].id === idNota) {
            notas[i].nombre = titulo;
            notas[i].descripcion = descripcion;
            break;
        }
    }
    
    GuardarNotas(notas);

    let iconoAgregarNota = document.createElement("i");
    iconoAgregarNota.classList.add("fa-solid", "fa-plus");

    let btnAgregarNota = document.getElementById("btnAgregarNota");
    btnAgregarNota.textContent = "";
    btnAgregarNota.appendChild(iconoAgregarNota);
    btnAgregarNota.append(" Agregar nota"); 

    MostrarNota();
    LimpiarCampos();
}

function ValidarCamposVacios(titulo, descripcion) {
    if (titulo.trim() === "") {
        alert("El titulo de la nota no puede estar vacio");
        return true;
    }

    if (descripcion.trim() === "") {
        alert("La descripcion de la nota no puede estar vacia");
        return true;
    }

    return false;
}

function ValidarNotaRepetida(tituloNota, descripcionNota){
    let notas = ObtenerNotas();
    
    for (let i = 0; i < notas.length; i++) {
        if (tituloNota === notas[i].nombre && descripcionNota === notas[i].descripcion) {
            alert("Ya tenes una nota igual registrada anteriormente");
            return true;
        }
    }
    return false;
}

function LimpiarCampos() {
    let txtTitutlo = document.getElementById("txtTitulo");
    let txtDescripcion = document.getElementById("txtDescripcion");

    txtTitutlo.value = "";
    txtDescripcion.value = "";
}

function ContarNotas() {
    let notas = ObtenerNotas();

    let contador = notas.length;

    return contador;
}

function EscribirCantidadNotas() {
    let spanNotas = document.getElementById("totalNotas");
    spanNotas.textContent = `Total: ${ContarNotas()} notas`;
}
