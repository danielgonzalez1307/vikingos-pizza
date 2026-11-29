
document.addEventListener("DOMContentLoaded", () => {

  // PRODUCTO: cantidad
  const contador = document.querySelector(".contador-producto");
  let cantidadProducto = 1;

  if (contador) {
    const botones = contador.querySelectorAll("button");
    const numero = contador.querySelector("span");

    botones[0].addEventListener("click", () => {
      if (cantidadProducto > 1) cantidadProducto--;
      numero.textContent = cantidadProducto;
    });

    botones[1].addEventListener("click", () => {
      cantidadProducto++;
      numero.textContent = cantidadProducto;
    });
  }


  // PROMOCIONES: agregar al carrito
  const botonesPromo = document.querySelectorAll(".agregar-promo");

  botonesPromo.forEach(boton => {
    boton.addEventListener("click", () => {
      const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

      const nombre = boton.dataset.nombre;
      const descripcion = boton.dataset.descripcion;
      const precio = Number(boton.dataset.precio);
      const imagen = boton.dataset.imagen;

      const existente = carrito.find(p => p.nombre === nombre);

      if (existente) {
        existente.cantidad++;
      } else {
        carrito.push({
          id: Date.now(),
          nombre,
          descripcion,
          tamano: "Promoción",
          precio,
          imagen,
          cantidad: 1
        });
      }

      localStorage.setItem("carrito", JSON.stringify(carrito));

      alert("¡Promoción agregada al carrito!");
      window.location.href = "carrito.html";
    });
  });


  // PRODUCTO: tamaños y precios
  const botonesTamano = document.querySelectorAll(".tamanos-producto button");
  const precioProducto = document.querySelector(".precio-grande");

  const precios = {
    "PEQUEÑA": 28900,
    "MEDIANA": 33900,
    "GRANDE": 39900
  };

  botonesTamano.forEach(boton => {
    boton.addEventListener("click", () => {
      botonesTamano.forEach(b => b.classList.remove("activo"));
      boton.classList.add("activo");

      const tamano = boton.textContent.toUpperCase();
      const seleccionado = Object.keys(precios).find(t => tamano.includes(t));

      if (seleccionado && precioProducto) {
        precioProducto.textContent = formatoPrecio(precios[seleccionado]);
      }
    });
  });

  // PRODUCTO: miniaturas
  const imagenPrincipal = document.querySelector(".producto-imagen-principal");
  const miniaturas = document.querySelectorAll(".miniaturas-producto img");

  if (imagenPrincipal) {
    miniaturas.forEach(mini => {
      mini.addEventListener("click", () => {
        imagenPrincipal.src = mini.src;
      });
    });
  }

  // PRODUCTO: agregar al carrito
  const agregarCarrito = document.getElementById("agregarCarrito");

  if (agregarCarrito) {
    agregarCarrito.addEventListener("click", evento => {
      evento.preventDefault();

      const nombre = document.querySelector(".producto-info h1")?.textContent.trim();
      const imagen = imagenPrincipal?.getAttribute("src");
      const tamanoBoton = document.querySelector(".tamanos-producto button.activo");

      const textoTamano = tamanoBoton?.textContent.toUpperCase() || "";

      const tamano = Object.keys(precios).find(t =>
        textoTamano.includes(t)
      );

      const precio = precios[tamano];

      if (!nombre || !imagen || !precio || !tamano) {
        alert("No se pudo agregar el producto.");
        return;
      }


const ingredientesRetirados = Array.from(
  document.querySelectorAll(
    ".opciones-personalizacion input[type='checkbox']:checked"
  ),
  input => input.value
).sort();

const observaciones =
  document.getElementById("observacionesPizza")?.value.trim() || "";

const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const existente = carrito.find(p =>
  p.nombre === nombre &&
  p.tamano === tamano &&
  JSON.stringify([...(p.ingredientesRetirados || [])].sort()) ===
    JSON.stringify(ingredientesRetirados) &&
  (p.observaciones || "") === observaciones
);

if (existente) {
  existente.cantidad += cantidadProducto;
} else {
  carrito.push({
    id: Date.now(),
    nombre,
    imagen,
    tamano,
    precio,
    cantidad: cantidadProducto,
    ingredientesRetirados,
    observaciones
  });
}

      localStorage.setItem("carrito", JSON.stringify(carrito));
      alert("Producto agregado al carrito correctamente.");
      window.location.href = "carrito.html";
    });
  }

  // CARRITO: mostrar productos guardados
  const contenedorCarrito = document.getElementById("carritoProductos");

  if (contenedorCarrito) {
    renderizarCarrito();
  }

  // CHECKOUT: validar campos
  const btnConfirmar = document.querySelector(".checkout-container .btn-confirm");

  if (btnConfirmar) {
    btnConfirmar.addEventListener("click", evento => {
      const inputs = document.querySelectorAll(".checkout-form input");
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
});

// FUNCIONES DEL CARRITO

function obtenerNumero(texto) {
  return Number(texto.replace(/[^0-9]/g, ""));
}

function formatoPrecio(numero) {
  return "$ " + numero.toLocaleString("es-CO");
}

function renderizarCarrito() {
  const contenedor = document.getElementById("carritoProductos");
  if (!contenedor) return;

  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>Tu carrito está vacío. ¡Agrega productos!</p>";
  }

  carrito.forEach(producto => {
    const item = document.createElement("div");
    item.className = "carrito-item";

    item.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <div>
        <strong>${producto.nombre}</strong>
        <p>${producto.descripcion || "Tamaño: " + producto.tamano}</p>
      </div>
      <div class="precio">${formatoPrecio(producto.precio)}</div>
      <div class="cantidad">
        <button class="menos" type="button">-</button>
        <span>${producto.cantidad}</span>
        <button class="mas" type="button">+</button>
      </div>
      <div class="subtotal">${formatoPrecio(producto.precio * producto.cantidad)}</div>
      <button class="eliminar" type="button">🗑️</button>
    `;

    // HU-03: mostrar personalizacion del producto
    const detallesPersonalizacion = [];

    if (
      Array.isArray(producto.ingredientesRetirados) &&
      producto.ingredientesRetirados.length > 0
    ) {
      detallesPersonalizacion.push(
        "Sin: " + producto.ingredientesRetirados.join(", ")
      );
    }

    if (producto.observaciones) {
      detallesPersonalizacion.push(
        "Indicaciones: " + producto.observaciones
      );
    }

    if (detallesPersonalizacion.length > 0) {
      const informacion = item.querySelector("div");
      const detalle = document.createElement("p");

      detalle.textContent = detallesPersonalizacion.join(" | ");
     detalle.style.fontSize = "14px";
      detalle.style.color = "#555555";
      detalle.style.marginTop = "6px";
      detalle.style.whiteSpace = "normal";

      informacion.appendChild(detalle);
    }

    const botones = item.querySelectorAll(".cantidad button");

    botones[0].addEventListener("click", () => {
      if (producto.cantidad > 1) producto.cantidad--;
      guardarYActualizar();
    });

    botones[1].addEventListener("click", () => {
      producto.cantidad++;
      guardarYActualizar();
    });

    item.querySelector(".eliminar").addEventListener("click", () => {
      const actualizados = carrito.filter(p => p.id !== producto.id);
      localStorage.setItem("carrito", JSON.stringify(actualizados));
      renderizarCarrito();
    });

    contenedor.appendChild(item);
  });

  actualizarTotalCarrito(carrito);
}

function guardarYActualizar() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  localStorage.setItem("carrito", JSON.stringify(carrito));
  renderizarCarrito();
}

function actualizarTotalCarrito(carrito) {
  const subtotal = carrito.reduce(
    (total, producto) => total + producto.precio * producto.cantidad, 0
  );

  const domicilio = carrito.length > 0 ? 3500 : 0;
  const descuento = carrito.length > 0 ? 2000 : 0;
  const total = subtotal + domicilio - descuento;

  const lineas = document.querySelectorAll(".carrito-resumen .price-line strong");
  const totalResumen = document.querySelector(".carrito-resumen .price-total strong");

  if (lineas.length >= 3 && totalResumen) {
    lineas[0].textContent = formatoPrecio(subtotal);
    lineas[1].textContent = formatoPrecio(domicilio);
    lineas[2].textContent = "- " + formatoPrecio(descuento);
    totalResumen.textContent = formatoPrecio(total);
  }
}
