
document.addEventListener("DOMContentLoaded", () => {
  const cantidadInput = document.getElementById("cantidadComboFamiliar");
  const totalElemento = document.getElementById("totalComboFamiliar");
  const boton = document.getElementById("agregarComboFamiliar");

  if (!cantidadInput || !totalElemento || !boton) return;

  const precioUnitario = Number(boton.dataset.precio);

  // Límites permitidos para la compra.
  const CANTIDAD_MINIMA = 1;
  const CANTIDAD_MAXIMA = 20;

  // Validar la cantidad seleccionada.
  function esCantidadValida(cantidad) {
    return (
      Number.isInteger(cantidad) &&
      cantidad >= CANTIDAD_MINIMA &&
      cantidad <= CANTIDAD_MAXIMA
    );
  }

  // Calcular el precio total.
  function calcularTotalCombo(cantidad) {
    return precioUnitario * cantidad;
  }

  // Formatear valores en pesos colombianos.
  function formatoCOP(valor) {
    return "$ " + valor.toLocaleString("es-CO");
  }

  // Actualizar el total mostrado al usuario.
  function actualizarTotal() {
    cantidadInput.setCustomValidity("");

    const cantidad = Number(cantidadInput.value);

    totalElemento.textContent = esCantidadValida(cantidad)
      ? formatoCOP(calcularTotalCombo(cantidad))
      : "Selecciona de 1 a 20 combos";
  }

  cantidadInput.addEventListener("input", actualizarTotal);

  // Agregar la cantidad seleccionada al carrito.
  boton.addEventListener("click", () => {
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
      const guardado = JSON.parse(
        localStorage.getItem("carrito") || "[]"
      );

      carrito = Array.isArray(guardado) ? guardado : [];
    } catch (error) {
      alert("No se pudo leer el carrito.");
      return;
    }

    const nombre = boton.dataset.nombre;

    const existente = carrito.find(
      producto =>
        producto.nombre === nombre &&
        producto.tamano === "Promoción"
    );

    if (existente) {
      existente.cantidad = Number(existente.cantidad) + cantidad;
    } else {
      carrito.push({
        id: Date.now(),
        nombre,
        descripcion: boton.dataset.descripcion,
        tamano: "Promoción",
        precio: precioUnitario,
        imagen: boton.dataset.imagen,
        cantidad
      });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert(`${cantidad} combo(s) familiar(es) agregado(s) al carrito.`);
    window.location.href = "carrito.html";
  });
});