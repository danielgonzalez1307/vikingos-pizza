
document.addEventListener("DOMContentLoaded", () => {
  let pedido = null;

  try {
    pedido = JSON.parse(
      sessionStorage.getItem("vikingosPedido") || "null"
    );
  } catch (error) {
    console.error("No se pudo recuperar el pedido.");
  }

  const mensaje = document.querySelector(".success-message");
  const titulo = mensaje?.querySelector("h2");
  const descripcion = mensaje?.querySelector("p");

  // Evitar mostrar una confirmación ficticia sin pedido.
  if (!pedido?.cliente || !Array.isArray(pedido.productos)
      || pedido.productos.length === 0) {
    if (titulo) titulo.textContent = "NO HAY UN PEDIDO PREPARADO";
    if (descripcion) {
      descripcion.textContent =
        "Regresa al menú y prepara un pedido de prueba.";
    }

    const panel = document.querySelector(".confirmacion-grid");
    if (panel) panel.style.display = "none";
    return;
  }

  if (titulo) titulo.textContent = "¡PEDIDO DE PRUEBA PREPARADO!";
  if (descripcion) {
    descripcion.textContent =
      "Esta es una simulación académica. No se ha enviado ni cobrado el pedido.";
  }

  const formatoCOP = (valor) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(Number(valor));

  // Mostrar número, fecha y forma de pago.
  const ticket = document.querySelector(".pedido-card .ticket");

  if (ticket) {
    const numero = ticket.querySelector(".orange");
    if (numero) numero.textContent = "#" + pedido.numero;

    const parrafos = ticket.querySelectorAll("p");
    const fecha = new Date(pedido.fecha);

    if (!Number.isNaN(fecha.getTime())) {
      if (parrafos[2]) {
        parrafos[2].textContent =
          "FECHA: " + fecha.toLocaleDateString("es-CO");
      }

      if (parrafos[3]) {
        parrafos[3].textContent =
          "HORA: " + fecha.toLocaleTimeString("es-CO", {
            hour: "2-digit",
            minute: "2-digit"
          });
      }
    }

    const metodoPago = document.createElement("p");
    metodoPago.textContent = "PAGO SIMULADO: " + pedido.metodoPago;
    ticket.appendChild(metodoPago);
  }

  // Reemplazar los productos de ejemplo por los del carrito.
  const resumen = document.querySelector(".resumen-confirmacion");

  if (resumen) {
    resumen.querySelectorAll(".summary-item").forEach(
      (elemento) => elemento.remove()
    );

    const separador = resumen.querySelector("hr");

    pedido.productos.forEach((producto) => {
      const articulo = document.createElement("div");
      articulo.className = "summary-item";

      const imagen = document.createElement("img");
      imagen.src = producto.imagen || "img/logo.png";
      imagen.alt = String(producto.nombre || "Producto");

      const detalles = document.createElement("div");

      const nombre = document.createElement("strong");
      nombre.textContent = producto.nombre;

      const descripcionProducto = document.createElement("p");
      descripcionProducto.textContent =
        `${producto.tamano || producto.descripcion || ""} - Cantidad: ${producto.cantidad}`;

      detalles.append(nombre, descripcionProducto);

      const precio = document.createElement("span");
      precio.textContent = formatoCOP(
        Number(producto.precio) * Number(producto.cantidad)
      );

      articulo.append(imagen, detalles, precio);

      if (separador) {
        separador.before(articulo);
      } else {
        resumen.appendChild(articulo);
      }
    });

    const precios = resumen.querySelectorAll(".price-line strong");

    if (precios[0]) precios[0].textContent = formatoCOP(pedido.subtotal);
    if (precios[1]) precios[1].textContent = formatoCOP(pedido.domicilio);
    if (precios[2]) {
      precios[2].textContent = "- " + formatoCOP(pedido.descuento);
    }

    const total = resumen.querySelector(".price-total strong");
    if (total) total.textContent = formatoCOP(pedido.total);
  }

  // Mostrar la dirección proporcionada por el comprador.
  const direccion = document.querySelector(".estado-box.orange-box p");

  if (direccion) {
    direccion.textContent = [
      pedido.cliente.nombre,
      pedido.cliente.direccion,
      pedido.cliente.barrio,
      "Referencia: " + pedido.cliente.referencia,
      "Teléfono: " + pedido.cliente.telefono
    ].join("\n");

    direccion.style.whiteSpace = "pre-line";
  }

  const estado = document.querySelector(".estado-box.green p");

  if (estado) {
    estado.textContent =
      "Pedido preparado para demostración. No se ha enviado al establecimiento.";
  }

  const subtitulo = document.querySelector(".page-title p");
  if (subtitulo) {
    subtitulo.textContent = "Resumen de tu pedido simulado";
  }
});
