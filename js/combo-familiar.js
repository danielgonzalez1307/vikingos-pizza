
document.addEventListener("DOMContentLoaded", () => {
  const cantidadInput = document.getElementById("cantidadComboFamiliar");
  const totalElemento = document.getElementById("totalComboFamiliar");
  const boton = document.getElementById("agregarComboFamiliar");

  if (!cantidadInput || !totalElemento || !boton) return;

  const precioUnitario = Number(boton.dataset.precio);

  const formatoCOP = (valor) =>
    "$ " + valor.toLocaleString("es-CO");

  // Actualizar el precio según la cantidad elegida.
  cantidadInput.addEventListener("input", () => {
    cantidadInput.setCustomValidity("");

    const cantidad = Number(cantidadInput.value);

    if (Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= 20) {
      totalElemento.textContent = formatoCOP(precioUnitario * cantidad);
    } else {
      totalElemento.textContent = "Selecciona de 1 a 20 combos";
    }
  });

  // Agregar la cantidad seleccionada al carrito.
  boton.addEventListener("click", () => {
    const cantidad = Number(cantidadInput.value);

    if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 20) {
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
