let productos = [
    { nombre: "Vestido minimalista", precio: 25000 },
    { nombre: "Blazer", precio: 30000 },
    { nombre: "Pantalón", precio: 20000 },
    { nombre: "Camisa blanca", precio: 18000 },
    { nombre: "Trench", precio: 45000 },
    { nombre: "Cartera de cuero", precio: 35000 },
    { nombre: "Zapatos italianos", precio: 40000 },
    { nombre: "Anteojos de sol", precio: 15000 }
];
let carrito = [];
const CLAVE_CARRITO = "carrito";

function guardarCarrito() {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}
function cargarCarrito() {
    let guardado = localStorage.getItem(CLAVE_CARRITO);

    if (guardado) {
        carrito = JSON.parse(guardado);
    }
}
function agregarProducto(producto) {
    carrito.push(producto);
    console.log(producto.nombre + " agregado al carrito");

    actualizarCarrito();
}
function calcularTotal() {
    let total = 0;

    for (let producto of carrito) {
        total += producto.precio;
    }

    return total;
}
function mostrarProductos() {
    let lista = document.getElementById("lista-productos");
    lista.innerHTML = "";

    for (let i = 0; i < productos.length; i++) {
        let producto = productos[i];

        let item = document.createElement("li");

        item.innerHTML =
            producto.nombre +
            " - $" + producto.precio +
            " <button class='btn-agregar' data-indice='" + i + "'>Agregar</button>";

        lista.appendChild(item);
    }

    let botones = document.querySelectorAll(".btn-agregar");

    for (let boton of botones) {
        boton.addEventListener("click", function () {
            let indice = boton.getAttribute("data-indice");
            agregarProducto(productos[indice]);
        });
    }
}
function quitarProducto(indice) {
    let producto = carrito[indice];

    carrito.splice(indice, 1);

    console.log(producto.nombre + " quitado del carrito");

    actualizarCarrito();
}
function vaciarCarrito() {
    carrito = [];

    console.log("Carrito vaciado");

    actualizarCarrito();
}
function actualizarCarrito() {

    let listaCarrito = document.getElementById("items-carrito");
    let totalTexto = document.getElementById("total-carrito");
    let cantidadTexto = document.getElementById("cantidad-carrito");

    listaCarrito.innerHTML = "";

        if (carrito.length === 0) {

        listaCarrito.innerHTML =
            "<li>Tu carrito está vacío.</li>";

    } else {
        for (let i = 0; i < carrito.length; i++) {

    let producto = carrito[i];

    let item = document.createElement("li");

    item.innerHTML =
        "<span>" + producto.nombre + "</span>" +
        "<span> $" + producto.precio + "</span>" +
        "<button class='btn-quitar' data-indice='" + i + "'>✕</button>";

    listaCarrito.appendChild(item);
}
let botonesQuitar = document.querySelectorAll(".btn-quitar");

for (let boton of botonesQuitar) {
    boton.addEventListener("click", function () {
        let indice = boton.getAttribute("data-indice");
        quitarProducto(indice);
    });
}
    }

totalTexto.textContent = "$" + calcularTotal();
cantidadTexto.textContent = carrito.length;

guardarCarrito();

mostrarCarrito();

}
function mostrarCarrito() {
    console.log("Productos del carrito:");

    for (let producto of carrito) {
        console.log(producto.nombre + " - $" + producto.precio);
    }
}
function finalizarCompra() {

    if (carrito.length === 0) {

        Swal.fire({
            icon: "info",
            title: "Tu carrito está vacío",
            text: "Agregá productos antes de pagar.",
            confirmButtonColor: "#7f532a"
        });

        return;
    }

    Swal.fire({
        icon: "success",
        title: "¡Gracias por tu compra!",
        html:
            "Total a pagar: <strong>$" +
            calcularTotal().toLocaleString("es-AR") +
            "</strong><br><br>" +
            "<small>El pago es solo una demostración.</small>",
        confirmButtonText: "Cerrar",
        confirmButtonColor: "#7f532a"
    });

    vaciarCarrito();
}
document.addEventListener("DOMContentLoaded", function () {
    cargarCarrito();

    mostrarProductos();
    actualizarCarrito();

    let botonVaciar = document.getElementById("btn-vaciar");
    let botonPagar = document.getElementById("btn-pagar");

    botonVaciar.addEventListener("click", vaciarCarrito);
    botonPagar.addEventListener("click", finalizarCompra);
});
