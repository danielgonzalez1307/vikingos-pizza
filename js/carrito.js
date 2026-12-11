// CARRITO: gestión del almacenamiento
function obtenerCarrito() {
    return JSON.parse(localStorage.getItem("carrito")) || [];
    }

    function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    }

    function renderizarCarrito() {
    const contenedor = document.getElementById("carritoProductos");
    if (!contenedor) return;

    const carrito = obtenerCarrito();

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
        if (producto.cantidad > 1) {
            producto.cantidad--;
            guardarYActualizar(carrito);
        }
        });

        botones[1].addEventListener("click", () => {
        producto.cantidad++;
        guardarYActualizar(carrito);
        });

        item.querySelector(".eliminar").addEventListener("click", () => {
        const actualizados = carrito.filter(p => p.id !== producto.id);
        guardarCarrito(actualizados);
        renderizarCarrito();
        });

        contenedor.appendChild(item);
    });

    actualizarTotalCarrito(carrito);
    }

    function guardarYActualizar(carrito) {
    guardarCarrito(carrito);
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
