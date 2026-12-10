
/**
 * Utilidades compartidas para los resúmenes de pedidos.
 * Actividad 6 - Reingeniería de Vikingos Pizza.
 */

function formatoCOP(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(Number(valor));
}

function crearElementoResumen(producto) {
  const articulo = document.createElement("div");
  articulo.className = "summary-item";

  const imagen = document.createElement("img");
  imagen.src = producto.imagen || "img/logo.png";
  imagen.alt = String(producto.nombre || "Producto");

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

  return articulo;
}

function calcularTotales(productos) {
  const subtotal = productos.reduce(
    (suma, producto) =>
      suma + Number(producto.precio) * Number(producto.cantidad),
    0
  );

  const domicilio = productos.length ? 3500 : 0;
  const descuento = productos.length ? 2000 : 0;
  const total = subtotal + domicilio - descuento;

  return {
    subtotal,
    domicilio,
    descuento,
    total
  };
}


window.VikingosResumen = Object.freeze({
  formatoCOP,
  crearElementoResumen,
  calcularTotales
});
