
// ===== EVENTO PARA CERRAR MENÚ AL HACER CLIC EN UN ENLACE =====
document.addEventListener('DOMContentLoaded', function () {
    const menuCheckbox = document.getElementById('menu-checkbox');
    const navLinks = document.querySelectorAll('.nav-ul a');

    // Cerrar el menu al hacer click en algun enlace
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            menuCheckbox.checked = false;
        });
    });

});

// ===== RESALTAR LINK ACTIVO AL HACER SCROLL =====
window.addEventListener('scroll', function () {
    const secciones = document.querySelectorAll('section[id]');
    const enlaces = document.querySelectorAll('.nav-ul a[href^="#"]');

    let seccionActual = '';

    // Ver qué sección está visible en la pantalla
    secciones.forEach(function (seccion) {
        const alturaDeLaSeccion = seccion.offsetTop - 100;
        const alturaTotal = seccion.offsetHeight;

        if (window.scrollY >= alturaDeLaSeccion && window.scrollY < alturaDeLaSeccion + alturaTotal) {
            seccionActual = seccion.getAttribute('id');
        }
    });

    // Activar el enlace correspondiente a la sección visible
    enlaces.forEach(function (enlace) {
        enlace.classList.remove('active');
        if (enlace.getAttribute('href') === '#' + seccionActual) {
            enlace.classList.add('active');
        }
    });
});

// ===== ROTAR EL LOGO AL CARGAR LA PÁGINA =====
document.addEventListener('DOMContentLoaded', function () {
    const logo = document.querySelector('.logo-contenedor img');

    if (logo) {
        let rotacion = 0;
        const tiempoTotal = 2000;
        const tiempoInicio = Date.now();

        function rotarLogo() {
            const tiempoTranscurrido = Date.now() - tiempoInicio;
            const progreso = tiempoTranscurrido / tiempoTotal;

            // Si aún no ha pasado 0.5 segundos, seguir rotando
            if (progreso < 0.5) {
                rotacion = progreso * 360;
                logo.style.transform = 'rotate(' + rotacion + 'deg)';
                requestAnimationFrame(rotarLogo);
            } else {
                // terminar en 360 grados exactos
                logo.style.transform = 'rotate(360deg)';
            }
        }

        rotarLogo();
    }
});

// ===== VALIDACIÓN DEL FORMULARIO =====

document.addEventListener('DOMContentLoaded', function () {
    const formulario = document.getElementById('formularioPedido');
    if (!formulario) return;

    // Obtener todos los campos del formulario
    const nombre = document.getElementById('nombre');
    const telefono = document.getElementById('telefono');
    const zona = document.getElementById('zona');
    const hora = document.getElementById('hora');
    const detalles = document.getElementById('detalles');
    const direccion = document.getElementById('direccion');
    const consentimiento = document.getElementById('consentimiento');
    const comentario = document.getElementById('comentario');

    // Obtener elementos de la ventana emergente
    const modal = document.getElementById('modalConfirmacion');
    const resumenPedido = document.getElementById('resumenPedido');
    const botonConfirmar = document.getElementById('modalConfirmar');
    const botonCancelar = document.getElementById('modalCancelar');

    // Función para mostrar un error
    function mostrarError(campo, mensaje) {
        const spanError = document.getElementById('error-' + campo.id);
        if (spanError) {
            spanError.textContent = mensaje;
        }
        campo.classList.add('invalid');
        campo.classList.add('shake');

        // Quitar la animación después de que termine
        setTimeout(function () {
            campo.classList.remove('shake');
        }, 400);
    }

    // Función para limpiar el error
    function limpiarError(campo) {
        const spanError = document.getElementById('error-' + campo.id);
        if (spanError) {
            spanError.textContent = '';
        }
        campo.classList.remove('invalid');
    }

    // Función para validar todos los campos
    function validarFormulario() {
        let esValido = true;

        // Validar nombre
        if (nombre.value.trim() === '') {
            mostrarError(nombre, 'Ingresa tu nombre completo.');
            esValido = false;
        }

        // Validar teléfono 
        if (telefono.value.trim().length < 9) {
            mostrarError(telefono, 'Ingresa un teléfono válido.');
            esValido = false;
        }

        // Validar zona
        if (zona.value === '') {
            mostrarError(zona, 'Selecciona la zona de entrega.');
            esValido = false;
        }

        // Validar hora
        if (hora.value === '') {
            mostrarError(hora, 'Selecciona una hora preferida.');
            esValido = false;
        }

        // Validar detalles del pedido
        if (detalles.value.trim() === '') {
            mostrarError(detalles, 'Especifica los productos del pedido.');
            esValido = false;
        }

        // Validar dirección
        if (direccion.value.trim() === '') {
            mostrarError(direccion, 'Ingresa la dirección completa.');
            esValido = false;
        }

        // Validar consentimiento
        if (!consentimiento.checked) {
            mostrarError(consentimiento, 'Debes autorizar el procesamiento de datos.');
            esValido = false;
        }

        return esValido;
    }

    // Función para limpiar el texto
    function limpiarTexto(texto) {
        const elemento = document.createElement('div');
        elemento.textContent = texto;
        return elemento.innerHTML;
    }

    // Función para abrir la ventana modal
    function abrirModal(contenido) {
        resumenPedido.innerHTML = contenido;
        modal.classList.add('mostrar');
        botonConfirmar.focus();
    }

    // Función para cerrar la ventana modal
    function cerrarModal() {
        modal.classList.remove('mostrar');
    }

    // Cuando se envía el formulario
    formulario.addEventListener('submit', function (e) {
        e.preventDefault();

        // Limpiar errores anteriores
        limpiarError(nombre);
        limpiarError(telefono);
        limpiarError(zona);
        limpiarError(hora);
        limpiarError(detalles);
        limpiarError(direccion);
        limpiarError(consentimiento);

        // Validar el formulario
        if (!validarFormulario()) {
            // Mostrar alerta si hay campos incompletos
            alert('Por favor completa todos los campos requeridos antes de enviar el pedido.');
            return; // Si hay errores, no continuar
        }

        // Crear el resumen del pedido
        const resumen =
            '<p><strong>Nombre: </strong> ' + limpiarTexto(nombre.value) + '</p>' +
            '<p><strong>Teléfono: </strong> ' + limpiarTexto(telefono.value) + '</p>' +
            '<p><strong>Zona: </strong> ' + limpiarTexto(zona.value) + '</p>' +
            '<p><strong>Hora: </strong> ' + limpiarTexto(hora.value) + '</p>' +
            '<p><strong>Pedido: </strong> ' + limpiarTexto(detalles.value) + '</p>' +
            '<p><strong>Dirección: </strong> ' + limpiarTexto(direccion.value) + '</p>' +
            '<p><strong>Comentario: </strong> ' + limpiarTexto(comentario.value) + '</p>';

        abrirModal(resumen);
    });

    // Botón cancelar de la ventana emergente
    botonCancelar.addEventListener('click', function () {
        cerrarModal();
    });

    // Botón confirmar de la ventana emergente
    botonConfirmar.addEventListener('click', function () {
        cerrarModal();

        // Mostrar mensaje de éxito
        resumenPedido.innerHTML = '<p>Enviando pedido...</p>';
        modal.classList.add('mostrar');

        setTimeout(function () {
            resumenPedido.innerHTML = '<p>Pedido enviado con éxito. Nos comunicaremos contigo pronto.</p>';
            formulario.reset();

            setTimeout(function () {
                cerrarModal();
            }, 1600);
        }, 700);
    });

    // Limpiar error cuando el usuario escribe o selecciona algo
    nombre.addEventListener('input', function () {
        limpiarError(nombre);
    });

    telefono.addEventListener('input', function () {
        limpiarError(telefono);
    });

    zona.addEventListener('change', function () {
        limpiarError(zona);
    });

    hora.addEventListener('change', function () {
        limpiarError(hora);
    });

    detalles.addEventListener('input', function () {
        limpiarError(detalles);
    });

    direccion.addEventListener('input', function () {
        limpiarError(direccion);
    });

    consentimiento.addEventListener('change', function () {
        limpiarError(consentimiento);
    });
});