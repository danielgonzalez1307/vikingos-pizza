document.addEventListener("DOMContentLoaded", () => {
  const cantidadInput = document.getElementById("cantidadComboFamiliar");
  const totalElemento = document.getElementById("totalComboFamiliar");
  const boton = document.getElementById("agregarComboFamiliar");

  if (!cantidadInput || !totalElemento || !boton) return;

  const precioUnitario = Number(boton.dataset.precio);

  const CANTIDAD_MINIMA = 1;
  const CANTIDAD_MAXIMA = 20;
  const TIPO_PROMOCION = "Promoción";

  function esCantidadValida(cantidad) {
    return (
      Number.isInteger(cantidad) &&
      cantidad >= CANTIDAD_MINIMA &&
      cantidad <= CANTIDAD_MAXIMA
    );
  }

  function calcularTotalCombo(cantidad) {
    return precioUnitario * cantidad;
  }

  function formatoCOP(valor) {
    return "$ " + valor.toLocaleString("es-CO");
  }

  function actualizarTotal() {
    cantidadInput.setCustomValidity("");

    const cantidad = Number(cantidadInput.value);

    totalElemento.textContent = esCantidadValida(cantidad)
      ? formatoCOP(calcularTotalCombo(cantidad))
      : "Selecciona de 1 a 20 combos";
  }

  // Reutilizar la gestión de almacenamiento del carrito.
  function leerCarritoCombo() {
    const carrito = obtenerCarrito();

    return Array.isArray(carrito) ? carrito : [];
  }

  // Construir el objeto del combo familiar.
  function crearComboFamiliar(cantidad) {
    return {
      id: Date.now(),
      nombre: boton.dataset.nombre,
      descripcion: boton.dataset.descripcion,
      tamano: TIPO_PROMOCION,
      precio: precioUnitario,
      imagen: boton.dataset.imagen,
      cantidad
    };
  }

  // Buscar un combo familiar existente.
  function buscarComboExistente(carrito) {
    return carrito.find(
      producto =>
        producto.nombre === boton.dataset.nombre &&
        producto.tamano === TIPO_PROMOCION
    );
  }

  // Incorporar el combo o actualizar su cantidad.
  function agregarComboAlCarrito(carrito, cantidad) {
    const existente = buscarComboExistente(carrito);

    if (existente) {
      existente.cantidad =
        Number(existente.cantidad) + cantidad;
    } else {
      carrito.push(crearComboFamiliar(cantidad));
    }

    guardarCarrito(carrito);
  }

  // Gestionar la solicitud de compra.
  function procesarCompraCombo() {
    const cantidad = Number(cantidadInput.value);

    if (!esCantidadValida(cantidad)) {
      cantidadInput.setCustomValidity(
        "Selecciona una cantidad entre 1 y 20 combos."
      );

      cantidadInput.reportValidity();
      return;
    }

    let carrito;

    try {
      carrito = leerCarritoCombo();
    } catch (error) {
      alert("No se pudo leer el carrito.");
      return;
    }

    agregarComboAlCarrito(carrito, cantidad);

    alert(
      `${cantidad} combo(s) familiar(es) agregado(s) al carrito.`
    );

    window.location.href = "carrito.html";
  }

  // Registrar eventos de la interfaz.
  cantidadInput.addEventListener("input", actualizarTotal);
  boton.addEventListener("click", procesarCompraCombo);
});