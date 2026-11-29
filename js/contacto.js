
document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formularioContacto");
  const estado = document.getElementById("estadoContacto");
  const vista = document.getElementById("vistaMensaje");
  const botonCopiar = document.getElementById("copiarMensaje");

  if (!formulario || !estado || !vista || !botonCopiar) return;

  const campoTelefono = formulario.elements.telefono;

  campoTelefono.addEventListener("input", () => {
    campoTelefono.setCustomValidity("");
  });

  // Preparar la consulta después de validar los datos.
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const datos = new FormData(formulario);

    const nombre = String(datos.get("nombre") || "").trim();
    const correo = String(datos.get("correo") || "").trim();
    const telefono = String(datos.get("telefono") || "").trim();
    const asunto = String(datos.get("asunto") || "").trim();
    const mensaje = String(datos.get("mensaje") || "").trim();

    if (!formulario.reportValidity()) return;

    if (!nombre || !correo || !asunto || !mensaje) {
      estado.textContent = "Completa todos los campos obligatorios.";
      return;
    }

    // Comprobar número colombiano de 10 dígitos.
    const soloNumeros = telefono.replace(/\D/g, "");

    if (!/^\d{10}$/.test(soloNumeros)) {
  campoTelefono.setCustomValidity(
    "Ingresa un teléfono válido de 10 dígitos."
  );

  campoTelefono.reportValidity();
  return;
}

    if (mensaje.length < 10) {
      estado.textContent = "El mensaje debe tener al menos 10 caracteres.";
      return;
    }

    const texto = [
      "CONSULTA - VIKINGOS PIZZA",
      "",
      `Nombre: ${nombre}`,
      `Correo: ${correo}`,
      `Teléfono: ${telefono}`,
      `Asunto: ${asunto}`,
      "",
      `Mensaje: ${mensaje}`
    ].join("\n");

    vista.value = texto;
    vista.hidden = false;
    botonCopiar.hidden = false;

    estado.textContent =
      "Consulta preparada. Puedes copiarla y enviarla por el canal de contacto que prefieras.";
  });

  // Copiar el mensaje preparado.
  botonCopiar.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(vista.value);
      estado.textContent = "Mensaje copiado correctamente.";
    } catch (error) {
      vista.focus();
      vista.select();
      estado.textContent =
        "Selecciona el texto y presiona Ctrl + C para copiarlo.";
    }
  });
});
