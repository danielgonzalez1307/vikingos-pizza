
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
      const carrito = obtenerCarrito();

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

      guardarCarrito(carrito);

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

const carrito = obtenerCarrito();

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

      guardarCarrito(carrito);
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