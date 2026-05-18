var botonValidar1 = document.getElementById('botonValidar1');
var texto1 = document.getElementById('texto1');
var texto2 = document.getElementById('texto2');
var select1 = document.getElementById('select1');
var Modal1 = document.getElementById('Modal1');
var botonCerrarModal = document.getElementById('botonCerrarModal');
var modalMensaje = document.getElementById('modalMensaje');
var checkboxes = document.querySelectorAll('.checkbox-group input[type="checkbox"]');

botonValidar1.addEventListener('click', function() {
    var intereses = Array.from(checkboxes)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.value);
    if (texto1.value.trim() === '' || 
        texto2.value.trim() === '' || 
        intereses.length === 0 || 
        select1.value === '') {
        alert('Faltan datos, rellene los cuadros');
    } else {
        window.alert(`Aceptado\n\nNombre: ${texto1.value}\nEmail: ${texto2.value}\nIntereses: ${intereses.join(', ')}\nPaís: ${select1.value}`);
        modalMensaje.innerHTML = 
            `<strong>Datos ingresados :</strong><br><br>
            <strong>Nombre:</strong> ${texto1.value}<br>
            <strong>Email:</strong> ${texto2.value}<br>
            <strong>Intereses:</strong> ${intereses.join(', ')}<br>
            <strong>País:</strong> ${select1.value}`;
        Modal1.style.display = 'block';
    }
});

botonCerrarModal.addEventListener('click', function() {
    Modal1.style.display = 'none';
});

var botonVerificar = document.getElementById('botonVerificar');
var fechaInicio = document.getElementById('fechaInicio');
var fechaCierre = document.getElementById('fechaCierre');

botonVerificar.addEventListener('click', function() {
    if (fechaInicio.value === '' || fechaCierre.value === '') {
        alert('Las fechas estan vacias');
        return;
    }
    var inicio = new Date(fechaInicio.value);
    var cierre = new Date(fechaCierre.value);
    if (inicio > cierre) {
        alert('Error: La fecha de inicio es mayor a la fecha de cierre');
    } else {
        var formatoInicio = inicio.toLocaleDateString('es-ES');
        var formatoCierre = cierre.toLocaleDateString('es-ES');
        
        window.alert(`Valido\n\nFecha de Inicio: ${formatoInicio}\nFecha de Cierre: ${formatoCierre}`);
    }
});

var elemento = document.getElementById('elementoDinamico');
var botonAgregar = document.getElementById('botonAgregar');
var botonReducir = document.getElementById('botonReducir');
var botonCambiarColor = document.getElementById('botonCambiarColor');
var botonCambiarFondo = document.getElementById('botonCambiarFondo');
var botonReset = document.getElementById('botonReset');

function modificarCSS(propiedad, valor) {
    elemento.style[propiedad] = valor;
}

botonAgregar.addEventListener('click', function() {
    var ancho = parseInt(elemento.offsetWidth);
    var alto = parseInt(elemento.offsetHeight);
    elemento.style.width = (ancho + 50) + 'px';
    elemento.style.height = (alto + 50) + 'px';
});

botonReducir.addEventListener('click', function() {
    var ancho = parseInt(elemento.offsetWidth);
    var alto = parseInt(elemento.offsetHeight);
    if (ancho > 50 && alto > 50) {
        elemento.style.width = (ancho - 50) + 'px';
        elemento.style.height = (alto - 50) + 'px';
    }
});

botonCambiarColor.addEventListener('click', function() {
    var colores = ['#FFFFFF', '#FFD700', '#000000', '#ff0000'];
    var colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    elemento.style.color = colorAleatorio;
});

botonCambiarFondo.addEventListener('click', function() {
    var coloresFondo = ['#890000', '#767676', '#ffc800', '#afb148'];
    var colorAleatorio = coloresFondo[Math.floor(Math.random() * coloresFondo.length)];
    elemento.style.backgroundColor = colorAleatorio;
});

botonReset.addEventListener('click', function() {
    elemento.style.width = '200px';
    elemento.style.height = '150px';
    elemento.style.backgroundColor = '#3498db';
    elemento.style.color = 'white';
    elemento.style.transform = 'rotate(0deg)';
    elemento.style.opacity = '1';
    anguloRotacion = 0;
    opacidad = 1;
    elemento.textContent = 'Elemento Random';
});
