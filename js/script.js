// ==========================================
// CONFIGURACIÓN DE PRECIOS
// ==========================================

const PRECIOS_PIZZA = Object.freeze({
  "PEQUEÑA": 28900,
  "MEDIANA": 33900,
  "GRANDE": 39900
});

// Identificar el tamaño seleccionado.
function identificarTamano(texto) {
  const textoNormalizado = texto.toUpperCase();

  return Object.keys(PRECIOS_PIZZA).find(
    tamano => textoNormalizado.includes(tamano)
  );
}

// Obtener el tamaño y precio seleccionados.
function obtenerTamanoSeleccionado() {
  const boton = document.querySelector(
    ".tamanos-producto button.activo"
  );

  const tamano = identificarTamano(
    boton?.textContent || ""
  );

  return {
    tamano,
    precio: PRECIOS_PIZZA[tamano]
  };
}

// ==========================================
// CONTADOR DE PRODUCTOS
// ==========================================

function configurarContadorProducto() {
  const contador = document.querySelector(
    ".contador-producto"
  );

  let cantidad = 1;

  if (contador) {
    const botones = contador.querySelectorAll("button");
    const numero = contador.querySelector("span");

    botones[0].addEventListener("click", () => {
      if (cantidad > 1) cantidad--;
      numero.textContent = cantidad;
    });

    botones[1].addEventListener("click", () => {
      cantidad++;
      numero.textContent = cantidad;
    });
  }

  return () => cantidad;
}

// ==========================================
// TAMAÑOS Y PRECIOS
// ==========================================

function configurarTamanosProducto() {
  const botones = document.querySelectorAll(
    ".tamanos-producto button"
  );

  const precioElemento = document.querySelector(
    ".precio-grande"
  );

  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      botones.forEach(b => b.classList.remove("activo"));
      boton.classList.add("activo");

      const { tamano, precio } =
        obtenerTamanoSeleccionado();

      if (tamano && precioElemento) {
        precioElemento.textContent =
          formatoPrecio(precio);
      }
    });
  });
}

// ==========================================
// GALERÍA DE IMÁGENES
// ==========================================

function configurarGaleriaProducto() {
  const imagenPrincipal = document.querySelector(
    ".producto-imagen-principal"
  );

  const miniaturas = document.querySelectorAll(
    ".miniaturas-producto img"
  );

  if (imagenPrincipal) {
    miniaturas.forEach(miniatura => {
      miniatura.addEventListener("click", () => {
        imagenPrincipal.src = miniatura.src;
      });
    });
  }
}

// ==========================================
// HU-03: PERSONALIZACIÓN DE PIZZAS
// ==========================================

// Obtener ingredientes retirados y observaciones.
function obtenerPersonalizacionPizza() {
  const ingredientesRetirados = Array.from(
    document.querySelectorAll(
      ".opciones-personalizacion input[type='checkbox']:checked"
    ),
    input => input.value
  ).sort();

  const observaciones =
    document.getElementById("observacionesPizza")
      ?.value.trim() || "";

  return {
    ingredientesRetirados,
    observaciones
  };
}

// Construir el producto personalizado.
function construirProductoPersonalizado(cantidad) {
  const nombre = document.querySelector(
    ".producto-info h1"
  )?.textContent.trim();

  const imagen = document.querySelector(
    ".producto-imagen-principal"
  )?.getAttribute("src");

  const { tamano, precio } =
    obtenerTamanoSeleccionado();

  if (!nombre || !imagen || !precio || !tamano) {
    return null;
  }

  return {
    nombre,
    imagen,
    tamano,
    precio,
    cantidad,
    ...obtenerPersonalizacionPizza()
  };
}

// Agregar el producto personalizado al carrito.
function configurarCompraProducto(obtenerCantidad) {
  const boton = document.getElementById(
    "agregarCarrito"
  );

  if (!boton) return;

  boton.addEventListener("click", evento => {
    evento.preventDefault();

    const producto = construirProductoPersonalizado(
      obtenerCantidad()
    );

    if (!producto) {
      alert("No se pudo agregar el producto.");
      return;
    }

    agregarProductoAlCarrito(producto);

    alert("Producto agregado al carrito correctamente.");
    window.location.href = "carrito.html";
  });
}

// ==========================================
// PROMOCIONES
// ==========================================

function configurarPromociones() {
  const botones = document.querySelectorAll(
    ".agregar-promo"
  );

  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      agregarPromocionAlCarrito({
        nombre: boton.dataset.nombre,
        descripcion: boton.dataset.descripcion,
        precio: Number(boton.dataset.precio),
        imagen: boton.dataset.imagen
      });

      alert("¡Promoción agregada al carrito!");
      window.location.href = "carrito.html";
    });
  });
}

// ==========================================
// INICIALIZACIÓN DEL CARRITO
// ==========================================

function inicializarCarrito() {
  const contenedor = document.getElementById(
    "carritoProductos"
  );

  if (contenedor) {
    renderizarCarrito();
  }
}

// ==========================================
// VALIDACIÓN ORIGINAL DEL CHECKOUT
// ==========================================

function configurarValidacionCheckout() {
  const boton = document.querySelector(
    ".checkout-container .btn-confirm"
  );

  if (!boton) return;

  boton.addEventListener("click", evento => {
    const inputs = document.querySelectorAll(
      ".checkout-form input"
    );

    let completo = true;

    inputs.forEach(input => {
      if (input.value.trim() === "") {
        completo = false;
        input.style.border = "2px solid red";
      } else {
        input.style.border = "1px solid #999";
      }
    });

    if (!completo) {
      evento.preventDefault();
      alert("Por favor completa los campos obligatorios.");
    }
  });
}

// ==========================================
// FUNCIONES COMPARTIDAS
// ==========================================

function obtenerNumero(texto) {
  return Number(texto.replace(/[^0-9]/g, ""));
}

function formatoPrecio(numero) {
  return "$ " + numero.toLocaleString("es-CO");
}

// ==========================================
// INICIALIZACIÓN GENERAL DE LA APLICACIÓN
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  const obtenerCantidad = configurarContadorProducto();

  configurarPromociones();
  configurarTamanosProducto();
  configurarGaleriaProducto();
  configurarCompraProducto(obtenerCantidad);
  inicializarCarrito();
  configurarValidacionCheckout();
});