
document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formularioPedido");
  if (!formulario) return;

  const telefono = document.getElementById("telefonoPedido");

  telefono.addEventListener("input", () => {
    telefono.setCustomValidity("");
  });

  // HU-05: mostrar en checkout los productos reales del carrito.
  const resumen = document.querySelector(".order-summary");

  if (resumen) {
    let productos = [];

    try {
      const datosGuardados = JSON.parse(
        localStorage.getItem("carrito") || "[]"
      );
      if (Array.isArray(datosGuardados)) {
        productos = datosGuardados;
      }
    } catch (error) {
      console.error("No se pudo cargar el carrito.", error);
    }

    const formatoCOP = (valor) =>
      new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
      }).format(valor);

    resumen.querySelectorAll(".summary-item").forEach(
      (elemento) => elemento.remove()
    );

    const separador = resumen.querySelector("hr");

    productos.forEach((producto) => {
      const articulo = document.createElement("div");
      articulo.className = "summary-item";

      const imagen = document.createElement("img");
      imagen.src = producto.imagen || "img/logo.png";
      imagen.alt = producto.nombre || "Producto";

      const detalles = document.createElement("div");
      const nombre = document.createElement("strong");
      nombre.textContent = producto.nombre || "Producto";

      const descripcion = document.createElement("p");
      descripcion.textContent =
        `${producto.tamano || producto.descripcion || ""} - Cantidad: ${producto.cantidad}`;

      detalles.append(nombre, descripcion);

      const precio = document.createElement("span");
      precio.textContent = formatoCOP(
        Number(producto.precio) * Number(producto.cantidad)
      );

      articulo.append(imagen, detalles, precio);
      separador.before(articulo);
    });

    const subtotal = productos.reduce(
      (suma, producto) =>
        suma + Number(producto.precio) * Number(producto.cantidad),
      0
    );

    const domicilio = productos.length ? 3500 : 0;
    const descuento = productos.length ? 2000 : 0;
    const total = subtotal + domicilio - descuento;

    const lineas = resumen.querySelectorAll(".price-line strong");

    if (lineas[0]) lineas[0].textContent = formatoCOP(subtotal);
    if (lineas[1]) lineas[1].textContent = formatoCOP(domicilio);
    if (lineas[2]) {
      lineas[2].textContent = "- " + formatoCOP(descuento);
    }

    const totalVisible = resumen.querySelector(".price-total strong");
    if (totalVisible) {
      totalVisible.textContent = formatoCOP(total);
    }

    if (productos.length === 0 && separador) {
      const aviso = document.createElement("p");
      aviso.textContent = "Tu carrito está vacío.";
      separador.before(aviso);
    }
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!formulario.reportValidity()) return;

    const datos = new FormData(formulario);

    const nombre = String(datos.get("nombre") || "").trim();
    const numero = String(datos.get("telefono") || "").trim();
    const direccion = String(datos.get("direccion") || "").trim();
    const barrio = String(datos.get("barrio") || "").trim();
    const referencia = String(datos.get("referencia") || "").trim();
    const observaciones = String(
      datos.get("observaciones") || ""
    ).trim();
    const pago = String(datos.get("pago") || "").trim();

    const campoNombre = document.getElementById("nombrePedido");
    const campoDireccion = document.getElementById("direccionPedido");

    if (!nombre || !direccion || !referencia || !barrio || !pago) {
      alert("Completa correctamente los datos del pedido.");
      return;
    }

    if (nombre.length < 3) {
      campoNombre.focus();
      alert("Ingresa un nombre válido.");
      return;
    }

    if (direccion.length < 8) {
      campoDireccion.focus();
      alert("Ingresa una dirección válida.");
      return;
    }

    const soloNumeros = numero.replace(/\D/g, "");

    if (!/^\d{10}$/.test(soloNumeros)) {
      telefono.setCustomValidity(
        "Ingresa un teléfono válido de 10 dígitos."
      );
      telefono.reportValidity();
      return;
    }

    // Recuperar los productos existentes del carrito.
    let carrito = [];

    try {
      const guardado = JSON.parse(
        localStorage.getItem("carrito") || "[]"
      );

      if (Array.isArray(guardado)) {
        carrito = guardado;
      }
    } catch (error) {
      alert("No se pudo leer el carrito.");
      return;
    }

    if (carrito.length === 0) {
      alert("Agrega al menos un producto antes de confirmar.");
      return;
    }

    const subtotal = carrito.reduce((suma, producto) => {
      return suma +
        Number(producto.precio) * Number(producto.cantidad);
    }, 0);

    if (!Number.isFinite(subtotal) || subtotal <= 0) {
      alert("Los valores del carrito no son válidos.");
      return;
    }

    const domicilio = 3500;
    const descuento = 2000;
    const total = subtotal + domicilio - descuento;

    // Pedido académico simulado: no realiza cobros reales.
    const pedido = {
      numero: `VPZ-${Date.now()}`,
      fecha: new Date().toISOString(),
      cliente: {
        nombre,
        telefono: soloNumeros,
        direccion,
        barrio,
        referencia,
        observaciones
      },
      metodoPago: pago,
      productos: carrito,
      subtotal,
      domicilio,
      descuento,
      total
    };

    sessionStorage.setItem(
      "vikingosPedido",
      JSON.stringify(pedido)
    );

    window.location.href = "confirmacion.html";
  });
});
