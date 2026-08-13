<script>

/* =========================================================
   NUTRI+ - JAVASCRIPT
========================================================= */

const productos = [

    {
        id: 1,
        nombre: "Cafe Negro",
        categoria: "Bebidas",
        precio: 3.57,
        stock: 1000,
        descripcion: "Café negro, sabor intenso y la energía que necesitas para empezar bien el día.",
        imagen: "img/cafenegro.png",
        estrellas: 5,
        etiqueta: "Popular"
    },

    {
        id: 2,
        nombre: "Cafe Con Leche",
        categoria: "Bebidas",
        precio: 3.57,
        stock: 1100,
        descripcion: "Cremoso, delicioso y con el toque perfecto de café. ¡Un café con leche que te alegra el día!.",
        imagen: "img/cafeconleche.png",
        estrellas: 5,
        etiqueta: "Oferta"
    },

    {
        id: 3,
        nombre: "Cafe Cremora",
        categoria: "Bebidas",
        precio: 4.46,
        stock: 1000,
        descripcion: "Café con Cremora: suave, cremoso y delicioso. ¡El sabor perfecto para consentirte en cada sorbo!.",
        imagen: "img/cafecremora.png",
        estrellas: 5,
        etiqueta: "Oferta"
    },

    {
        id: 4,
        nombre: "Cafe Frio",
        categoria: "Bebidas",
        precio: 4.46,
        stock: 1000,
        descripcion: "El sabor que necesitas, bien frío. ¡Prueba nuestro café frío y despierta tus sentidos!.",
        imagen: "img/cafefrio.png",
        estrellas: 4,
        etiqueta: "2x1"
    },

    {
        id: 5,
        nombre: "Cafe Vainilla",
        categoria: "Bebidas",
        precio: 5.36,
        stock: 720,
        descripcion: "Café de vainilla: suave, aromático y delicioso. ¡Un toque dulce que hace cada sorbo irresistible!.",
        imagen: "img/cafevainilla.png",
        estrellas: 5,
        etiqueta: "Oferta"
    },

    {
        id: 6,
        nombre: "Pan De Manteca",
        categoria: "Granolas",
        precio: 2,
        stock: 1350,
        descripcion: "Suave, esponjoso y con ese sabor casero que encanta.",
        imagen: "img/pandemanteca.jpg",
        estrellas: 5,
        etiqueta: "Nuevo"
    },

    {
        id: 7,
        nombre: "SubMarino",
        categoria: "Snacks",
        precio: 4,
        stock: 950,
        descripcion: "Suave, delicioso y lleno de sabor.",
        imagen: "img/submarino.jpg",
        estrellas: 4,
        etiqueta: ""
    },

    {
        id: 8,
        nombre: "Pan Frances",
        categoria: "Cereales",
        precio: 2,
        stock: 820,
        descripcion: "Dorado, crujiente y perfecto para tu café.",
        imagen: "img/panfrances.jfif",
        estrellas: 5,
        etiqueta: ""
    },

    {
        id: 9,
        nombre: "Pan Tostado",
        categoria: "Granolas",
        precio: 2,
        stock: 500,
        descripcion: "Crujiente, doradito y perfecto con tu café.",
        imagen: "img/tostadas.jpg",
        estrellas: 5,
        etiqueta: "Premium"
    },

    {
        id: 10,
        nombre: "Pie",
        categoria: "Snacks",
        precio: 4.46,
        stock: 430,
        descripcion: "El acompañamiento perfecto para tu café.",
        imagen: "img/panpie.jpg",
        estrellas: 4,
        etiqueta: ""
    },

    {
        id: 11,
        nombre: "Chocolate",
        categoria: "Barras",
        precio: 1.50,
        stock: 680,
        descripcion: "Chocolate Kisses para disfrutar.",
        imagen: "img/kisseschocolates.png",
        estrellas: 5,
        etiqueta: ""
    },

];

let carrito =
    JSON.parse(
        localStorage.getItem("nutri_carrito")
    ) || [];

let favoritos =
    JSON.parse(
        localStorage.getItem("nutri_favoritos")
    ) || [];

let pedidos =
    JSON.parse(
        localStorage.getItem("nutri_pedidos")
    ) || [];

let categoriaActual = "Todos";
let descuentoActual = 0;
let ultimoPedido = null;


/* =========================================================
   INICIO
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        renderizarProductos();
        renderizarCarrito();
        renderizarFavoritos();
        renderizarPedidos();
        actualizarContador();
        iniciarContadorOferta();

    }
);


/* =========================================================
   GUARDAR DATOS
========================================================= */

function guardarDatos() {

    localStorage.setItem(
        "nutri_carrito",
        JSON.stringify(carrito)
    );

    localStorage.setItem(
        "nutri_favoritos",
        JSON.stringify(favoritos)
    );

    localStorage.setItem(
        "nutri_pedidos",
        JSON.stringify(pedidos)
    );

}


/* =========================================================
   MENSAJES
========================================================= */

function mostrarMensaje(texto) {

    const mensaje =
        document.getElementById("mensaje");

    mensaje.textContent = texto;
    mensaje.style.display = "block";

    clearTimeout(window.mensajeTimeout);

    window.mensajeTimeout =
        setTimeout(
            function() {

                mensaje.style.display = "none";

            },
            3000
        );

}


/* =========================================================
   PRODUCTOS
========================================================= */

function renderizarProductos(lista = productos) {

    const contenedor =
        document.getElementById(
            "listaProductos"
        );

    const sinResultados =
        document.getElementById(
            "sinResultados"
        );

    contenedor.innerHTML = "";

    if (lista.length === 0) {

        sinResultados.style.display = "block";
        return;

    }

    sinResultados.style.display = "none";

    lista.forEach(producto => {

        const favorito =
            favoritos.includes(producto.id);

        let claseStock = "alto";
        let textoStock = "Disponible";

        if (producto.stock < 300) {

            claseStock = "bajo";
            textoStock = "Pocas unidades";

        }

        else if (producto.stock < 700) {

            claseStock = "medio";
            textoStock = "Disponibilidad media";

        }

        const estrellas =
            "★".repeat(producto.estrellas) +
            "☆".repeat(
                5 - producto.estrellas
            );

        const card =
            document.createElement("div");

        card.className = "card";

        card.innerHTML = `

            <div class="imagen-producto">

                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                >

                ${
                    producto.etiqueta
                    ?
                    `<span class="etiqueta">
                        ${producto.etiqueta}
                    </span>`
                    :
                    ""
                }

                <button
                    class="favorito"
                    onclick="toggleFavorito(${producto.id})"
                    title="Agregar a favoritos"
                >
                    ${favorito ? "❤️" : "🤍"}
                </button>

            </div>

            <div class="contenido-card">

                <h3>
                    ${producto.nombre}
                </h3>

                <p class="descripcion">
                    ${producto.descripcion}
                </p>

                <div class="estrellas">
                    ${estrellas}
                </div>

                <div class="precio">
                    Q${producto.precio.toFixed(2)}
                </div>

                <div class="stock ${claseStock}">
                    ${textoStock}
                    (${producto.stock} unidades)
                </div>

                <div>

                    <input
                        type="number"
                        class="cantidad"
                        id="cantidad-${producto.id}"
                        min="1"
                        max="${producto.stock}"
                        value="1"
                    >

                    <button
                        class="btn-comprar"
                        onclick="agregarAlCarrito(${producto.id})"
                    >
                        🛒 Agregar
                    </button>

                </div>

            </div>

        `;

        contenedor.appendChild(card);

    });

}


/* =========================================================
   FILTROS
========================================================= */

function seleccionarCategoria(
    categoria,
    boton
) {

    categoriaActual = categoria;

    document
        .querySelectorAll(".categoria-btn")
        .forEach(btn => {

            btn.classList.remove("activa");

        });

    boton.classList.add("activa");

    aplicarFiltros();

}


function aplicarFiltros() {

    const busqueda =
        document
            .getElementById("buscador")
            .value
            .toLowerCase()
            .trim();

    const orden =
        document.getElementById(
            "orden"
        ).value;

    const filtroPrecio =
        document.getElementById(
            "filtroPrecio"
        ).value;

    let lista =
        productos.filter(producto => {

            const coincideCategoria =
                categoriaActual === "Todos" ||
                producto.categoria === categoriaActual;

            const coincideBusqueda =
                producto.nombre
                    .toLowerCase()
                    .includes(busqueda) ||

                producto.descripcion
                    .toLowerCase()
                    .includes(busqueda) ||

                producto.categoria
                    .toLowerCase()
                    .includes(busqueda);

            let coincidePrecio = true;

            if (filtroPrecio === "0-10") {

                coincidePrecio =
                    producto.precio < 10;

            }

            if (filtroPrecio === "10-20") {

                coincidePrecio =
                    producto.precio >= 10 &&
                    producto.precio <= 20;

            }

            if (filtroPrecio === "20-30") {

                coincidePrecio =
                    producto.precio > 20 &&
                    producto.precio <= 30;

            }

            if (filtroPrecio === "30") {

                coincidePrecio =
                    producto.precio > 30;

            }

            return (
                coincideCategoria &&
                coincideBusqueda &&
                coincidePrecio
            );

        });

    if (orden === "menor") {

        lista.sort(
            (a,b) =>
                a.precio - b.precio
        );

    }

    if (orden === "mayor") {

        lista.sort(
            (a,b) =>
                b.precio - a.precio
        );

    }

    if (orden === "nombre") {

        lista.sort(
            (a,b) =>
                a.nombre.localeCompare(
                    b.nombre
                )
        );

    }

    if (orden === "stock") {

        lista.sort(
            (a,b) =>
                b.stock - a.stock
        );

    }

    renderizarProductos(lista);

}


/* =========================================================
   CARRITO
========================================================= */

function agregarAlCarrito(id) {

    const producto =
        productos.find(
            p => p.id === id
        );

    if (!producto) return;

    const input =
        document.getElementById(
            `cantidad-${id}`
        );

    let cantidad =
        parseInt(input.value) || 1;

    if (cantidad < 1) {
        cantidad = 1;
    }

    if (cantidad > producto.stock) {

        cantidad = producto.stock;

        mostrarMensaje(
            "No hay suficiente stock disponible."
        );

    }

    const existente =
        carrito.find(
            item => item.id === id
        );

    if (existente) {

        if (
            existente.cantidad +
            cantidad >
            producto.stock
        ) {

            existente.cantidad =
                producto.stock;

        }

        else {

            existente.cantidad += cantidad;

        }

    }

    else {

        carrito.push({

            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: cantidad

        });

    }

    guardarDatos();
    renderizarCarrito();
    actualizarContador();

    mostrarMensaje(
        `${producto.nombre} agregado al carrito.`
    );

}


function agregarDirecto(
    nombre,
    precio,
    stock
) {

    const producto =
        productos.find(
            p => p.nombre === nombre
        );

    if (producto) {

        agregarAlCarrito(
            producto.id
        );

        return;

    }

    const existente =
        carrito.find(
            item => item.nombre === nombre
        );

    if (existente) {

        if (
            existente.cantidad < stock
        ) {

            existente.cantidad++;

        }

    }

    else {

        carrito.push({

            id: Date.now(),
            nombre: nombre,
            precio: precio,
            cantidad: 1

        });

    }

    guardarDatos();
    renderizarCarrito();
    actualizarContador();

    mostrarMensaje(
        `${nombre} agregado al carrito.`
    );

}


function cambiarCantidad(
    index,
    cambio
) {

    if (!carrito[index]) return;

    const producto =
        productos.find(
            p =>
                p.id ===
                carrito[index].id
        );

    carrito[index].cantidad += cambio;

    if (
        producto &&
        carrito[index].cantidad >
        producto.stock
    ) {

        carrito[index].cantidad =
            producto.stock;

        mostrarMensaje(
            "Has alcanzado el máximo de stock disponible."
        );

    }

    if (
        carrito[index].cantidad <= 0
    ) {

        carrito.splice(
            index,
            1
        );

    }

    guardarDatos();
    renderizarCarrito();
    actualizarContador();

}


function eliminarDelCarrito(index) {

    if (!carrito[index]) return;

    const nombre =
        carrito[index].nombre;

    carrito.splice(
        index,
        1
    );

    guardarDatos();
    renderizarCarrito();
    actualizarContador();

    mostrarMensaje(
        `${nombre} eliminado del carrito.`
    );

}


function renderizarCarrito() {

    const contenedor =
        document.getElementById(
            "listaCarrito"
        );

    if (carrito.length === 0) {

        contenedor.innerHTML = `

            <p style="text-align:center;">
                Tu carrito está vacío.
            </p>

        `;

        actualizarTotales();

        return;

    }

    contenedor.innerHTML = "";

    carrito.forEach(
        (item, index) => {

            const total =
                item.precio *
                item.cantidad;

            const div =
                document.createElement("div");

            div.className =
                "producto-carrito";

            div.innerHTML = `

                <div>

                    <h4>
                        ${item.nombre}
                    </h4>

                    <p>
                        Q${item.precio.toFixed(2)}
                        por unidad
                    </p>

                </div>

                <div class="controles">

                    <button
                        onclick="cambiarCantidad(${index}, -1)"
                    >
                        −
                    </button>

                    <strong>
                        ${item.cantidad}
                    </strong>

                    <button
                        onclick="cambiarCantidad(${index}, 1)"
                    >
                        +
                    </button>

                    <button
                        class="eliminar"
                        onclick="eliminarDelCarrito(${index})"
                    >
                        🗑️
                    </button>

                </div>

                <strong>
                    Q${total.toFixed(2)}
                </strong>

            `;

            contenedor.appendChild(div);

        }
    );

    actualizarTotales();

}


function actualizarContador() {

    const cantidad =
        carrito.reduce(
            (total, item) =>
                total + item.cantidad,
            0
        );

    document.getElementById(
        "contador"
    ).textContent = cantidad;

}


function calcularSubtotal() {

    return carrito.reduce(
        (total, item) =>
            total +
            item.precio *
            item.cantidad,
        0
    );

}


function calcularDescuento(
    subtotal
) {

    return (
        subtotal *
        descuentoActual
    );

}


function actualizarTotales() {

    const subtotal =
        calcularSubtotal();

    const descuento =
        calcularDescuento(
            subtotal
        );

    const baseIVA =
        subtotal - descuento;

    const iva =
        baseIVA * 0.12;

    const total =
        baseIVA + iva;

    document.getElementById(
        "subtotal"
    ).textContent =
        subtotal.toFixed(2);

    document.getElementById(
        "descuento"
    ).textContent =
        descuento.toFixed(2);

    document.getElementById(
        "iva"
    ).textContent =
        iva.toFixed(2);

    document.getElementById(
        "total"
    ).textContent =
        total.toFixed(2);

}


/* =========================================================
   CUPONES
========================================================= */

function aplicarCupon() {

    const codigo =
        document
            .getElementById(
                "codigoCupon"
            )
            .value
            .trim()
            .toUpperCase();

    if (!codigo) {

        mostrarMensaje(
            "Ingresa un código de cupón."
        );

        return;

    }

    if (codigo === "NUTRI10") {

        descuentoActual = 0.10;

        mostrarMensaje(
            "Cupón NUTRI10 aplicado: 10% de descuento."
        );

    }

    else if (codigo === "NUTRI20") {

        descuentoActual = 0.20;

        mostrarMensaje(
            "Cupón NUTRI20 aplicado: 20% de descuento."
        );

    }

    else if (codigo === "NUTRIPLUS") {

        descuentoActual = 0.15;

        mostrarMensaje(
            "Cupón NUTRIPLUS aplicado: 15% de descuento."
        );

    }

    else {

        descuentoActual = 0;

        mostrarMensaje(
            "El código ingresado no es válido."
        );

    }

    actualizarTotales();

}


function vaciarCarrito() {

    if (carrito.length === 0) {

        mostrarMensaje(
            "El carrito ya está vacío."
        );

        return;

    }

    const confirmar =
        confirm(
            "¿Seguro que deseas vaciar el carrito?"
        );

    if (!confirmar) return;

    carrito = [];
    descuentoActual = 0;

    document.getElementById(
        "codigoCupon"
    ).value = "";

    guardarDatos();
    renderizarCarrito();
    actualizarContador();

    mostrarMensaje(
        "Carrito vaciado."
    );

}


/* =========================================================
   FAVORITOS
========================================================= */

function toggleFavorito(id) {

    const posicion =
        favoritos.indexOf(id);

    if (posicion === -1) {

        favoritos.push(id);

        mostrarMensaje(
            "Producto agregado a favoritos ❤️"
        );

    }

    else {

        favoritos.splice(
            posicion,
            1
        );

        mostrarMensaje(
            "Producto eliminado de favoritos."
        );

    }

    guardarDatos();

    renderizarProductos();
    renderizarFavoritos();

}


function renderizarFavoritos() {

    const contenedor =
        document.getElementById(
            "listaFavoritos"
        );

    if (favoritos.length === 0) {

        contenedor.innerHTML = `

            <p style="text-align:center;">
                Todavía no tienes productos favoritos.
            </p>

        `;

        return;

    }

    contenedor.innerHTML = "";

    favoritos.forEach(id => {

        const producto =
            productos.find(
                p => p.id === id
            );

        if (!producto) return;

        const div =
            document.createElement("div");

        div.className =
            "favorito-item";

        div.innerHTML = `

            <div>

                <strong>
                    ❤️ ${producto.nombre}
                </strong>

                <p>
                    Q${producto.precio.toFixed(2)}
                </p>

            </div>

            <div>

                <button
                    onclick="agregarDirecto(
                        '${producto.nombre.replace(/'/g, "\\'")}',
                        ${producto.precio},
                        ${producto.stock}
                    )"
                >
                    🛒 Agregar
                </button>

                <button
                    onclick="toggleFavorito(${producto.id})"
                >
                    ❌
                </button>

            </div>

        `;

        contenedor.appendChild(div);

    });

}


/* =========================================================
   PEDIDOS
========================================================= */

function renderizarPedidos() {

    const contenedor =
        document.getElementById(
            "listaPedidos"
        );

    if (pedidos.length === 0) {

        contenedor.innerHTML = `

            <p style="text-align:center;">
                Todavía no tienes pedidos registrados.
            </p>

        `;

        return;

    }

    contenedor.innerHTML = "";

    [...pedidos]
        .reverse()
        .forEach(pedido => {

            const div =
                document.createElement("div");

            div.className =
                "pedido";

            const productosTexto =
                pedido.productos
                    .map(
                        item =>
                            `${item.nombre} x${item.cantidad}`
                    )
                    .join(", ");

            const pedidoRecibido =
                pedido.estado ===
                "Pedido recibido";

            div.innerHTML = `

                <div class="pedido-header">

                    <strong>
                        Pedido #${pedido.numero}
                    </strong>

                    <span class="${
                        pedidoRecibido
                        ?
                        "pedido-recibido"
                        :
                        "estado"
                    }">

                        ${pedido.estado}

                    </span>

                </div>

                <p>
                    <strong>Fecha del pedido:</strong>
                    ${pedido.fecha}
                </p>

                <p>
                    <strong>Cliente:</strong>
                    ${pedido.cliente.nombre}
                </p>

                <p>
                    <strong>Retiro:</strong>
                    Punto de venta
                </p>

                <p>
                    <strong>Pago:</strong>
                    ${pedido.cliente.metodoPago}
                </p>

                <p>
                    <strong>Productos:</strong>
                    ${productosTexto}
                </p>

                <p>
                    <strong>Total:</strong>
                    Q${pedido.total.toFixed(2)}
                </p>

                ${
                    pedidoRecibido &&
                    pedido.fechaRecibido
                    ?
                    `
                    <p>
                        <strong>Fecha de recepción:</strong>
                        ${pedido.fechaRecibido}
                    </p>
                    `
                    :
                    ""
                }

                ${
                    !pedidoRecibido
                    ?
                    `
                    <button
                        class="btn-recibido"
                        onclick="confirmarPedidoRecibido('${pedido.numero}')"
                    >
                        ✅ Confirmar pedido recibido
                    </button>
                    `
                    :
                    `
                    <div class="confirmacion-recibido">
                        ✅ Este pedido ya fue confirmado como recibido.
                    </div>
                    `
                }

            `;

            contenedor.appendChild(div);

        });

}


/* =========================================================
   CONFIRMAR PEDIDO RECIBIDO
========================================================= */

function confirmarPedidoRecibido(
    numeroPedido
) {

    const pedido =
        pedidos.find(
            p =>
                p.numero ===
                numeroPedido
        );

    if (!pedido) {

        mostrarMensaje(
            "No se encontró el pedido."
        );

        return;

    }

    if (
        pedido.estado ===
        "Pedido recibido"
    ) {

        mostrarMensaje(
            "Este pedido ya fue confirmado."
        );

        return;

    }

    const confirmar =
        confirm(
            `¿Confirmas que recibiste el pedido #${numeroPedido}?`
        );

    if (!confirmar) {
        return;
    }

    pedido.estado =
        "Pedido recibido";

    pedido.fechaRecibido =
        new Date().toLocaleString(
            "es-GT"
        );

    guardarDatos();

    renderizarPedidos();

    mostrarMensaje(
        "✅ Pedido confirmado como recibido."
    );

}


/* =========================================================
   DATOS DEL CLIENTE
========================================================= */

function obtenerDatosCliente() {

    const nombre =
        document
            .getElementById(
                "nombreCliente"
            )
            .value
            .trim();

    const nit =
        document
            .getElementById(
                "nitCliente"
            )
            .value
            .trim();

    const telefono =
        document
            .getElementById(
                "telefonoCliente"
            )
            .value
            .trim();

    const correo =
        document
            .getElementById(
                "correoCliente"
            )
            .value
            .trim();

    const metodoPago =
        document
            .getElementById(
                "metodoPago"
            )
            .value;

    if (!nombre) {

        mostrarMensaje(
            "Ingresa el nombre completo."
        );

        return null;

    }

    if (!nit) {

        mostrarMensaje(
            "Ingresa el NIT."
        );

        return null;

    }

    if (!telefono) {

        mostrarMensaje(
            "Ingresa el teléfono."
        );

        return null;

    }

    if (!metodoPago) {

        mostrarMensaje(
            "Selecciona la forma de pago."
        );

        return null;

    }

    return {

        nombre,
        nit,
        telefono,
        correo,
        puntoRetiro:
            "Punto de venta",
        metodoPago

    };

}


/* =========================================================
   GENERAR PEDIDO
========================================================= */

function generarFactura() {

    if (carrito.length === 0) {

        mostrarMensaje(
            "Tu carrito está vacío."
        );

        return;

    }

    const cliente =
        obtenerDatosCliente();

    if (!cliente) return;

    const subtotal =
        calcularSubtotal();

    const descuento =
        calcularDescuento(
            subtotal
        );

    const baseIVA =
        subtotal - descuento;

    const iva =
        baseIVA * 0.12;

    const total =
        baseIVA + iva;

    const numero =
        "NP-" +
        Date.now()
            .toString()
            .slice(-8);

    const fecha =
        new Date().toLocaleString(
            "es-GT"
        );

    const pedido = {

        numero,

        fecha,

        estado:
            "Pendiente de retiro",

        cliente,

        productos:
            JSON.parse(
                JSON.stringify(carrito)
            ),

        subtotal,

        descuento,

        iva,

        total,

        fechaRecibido: null

    };

    pedidos.push(pedido);

    ultimoPedido = pedido;

    guardarDatos();

    mostrarFactura(pedido);

    carrito = [];

    descuentoActual = 0;

    document.getElementById(
        "codigoCupon"
    ).value = "";

    guardarDatos();

    renderizarCarrito();

    actualizarContador();

    renderizarPedidos();

}


/* =========================================================
   FACTURA
========================================================= */

function mostrarFactura(pedido) {

    document.getElementById(
        "numeroFactura"
    ).textContent =
        pedido.numero;

    document.getElementById(
        "facturaNombre"
    ).textContent =
        pedido.cliente.nombre;

    document.getElementById(
        "facturaNit"
    ).textContent =
        pedido.cliente.nit;

    document.getElementById(
        "facturaTelefono"
    ).textContent =
        pedido.cliente.telefono;

    document.getElementById(
        "facturaPago"
    ).textContent =
        pedido.cliente.metodoPago;

    document.getElementById(
        "facturaFecha"
    ).textContent =
        pedido.fecha;

    const detalle =
        document.getElementById(
            "detalleFactura"
        );

    detalle.innerHTML = "";

    pedido.productos.forEach(
        item => {

            const fila =
                document.createElement(
                    "tr"
                );

            const totalProducto =
                item.precio *
                item.cantidad;

            fila.innerHTML = `

                <td>
                    ${item.nombre}
                </td>

                <td>
                    ${item.cantidad}
                </td>

                <td>
                    Q${item.precio.toFixed(2)}
                </td>

                <td>
                    Q${totalProducto.toFixed(2)}
                </td>

            `;

            detalle.appendChild(fila);

        }
    );

    document.getElementById(
        "facturaSubtotal"
    ).textContent =
        pedido.subtotal.toFixed(2);

    document.getElementById(
        "facturaDescuento"
    ).textContent =
        pedido.descuento.toFixed(2);

    document.getElementById(
        "facturaIVA"
    ).textContent =
        pedido.iva.toFixed(2);

    document.getElementById(
        "facturaTotal"
    ).textContent =
        pedido.total.toFixed(2);

    document.getElementById(
        "modalFactura"
    ).style.display =
        "block";

}


function cerrarFactura() {

    document.getElementById(
        "modalFactura"
    ).style.display =
        "none";

}


/* =========================================================
   CERRAR MODAL
========================================================= */

document.addEventListener(
    "click",
    function(event) {

        const modal =
            document.getElementById(
                "modalFactura"
            );

        if (
            event.target === modal
        ) {

            cerrarFactura();

        }

    }
);


/* =========================================================
   CONTADOR DE OFERTA
========================================================= */

function iniciarContadorOferta() {

    function actualizar() {

        const ahora =
            new Date();

        const fin =
            new Date();

        fin.setHours(
            23,
            59,
            59,
            999
        );

        let diferencia =
            fin - ahora;

        if (diferencia < 0) {
            diferencia = 0;
        }

        const horas =
            Math.floor(
                diferencia /
                (1000 * 60 * 60)
            );

        const minutos =
            Math.floor(
                (
                    diferencia %
                    (1000 * 60 * 60)
                ) /
                (1000 * 60)
            );

        const segundos =
            Math.floor(
                (
                    diferencia %
                    (1000 * 60)
                ) /
                1000
            );

        document.getElementById(
            "contadorOferta"
        ).textContent =

            String(horas)
                .padStart(2,"0")
            + ":" +

            String(minutos)
                .padStart(2,"0")
            + ":" +

            String(segundos)
                .padStart(2,"0");

    }

    actualizar();

    setInterval(
        actualizar,
        1000
    );

}


/* =========================================================
   ESCAPE PARA CERRAR FACTURA
========================================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key ===
            "Escape"
        ) {

            cerrarFactura();

        }

    }
);

</script>