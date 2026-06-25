const lista = document.getElementById("listaProductos");

let productos = [];
let carrito = [];

// Cargar productos desde la API
async function cargarProductos() {

    try {

        const respuesta = await fetch("https://dummyjson.com/products/category/laptops");

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar los productos.");
        }

        const datos = await respuesta.json();

        productos = datos.products;

        mostrarProductos(productos);

    } catch (error) {

        lista.innerHTML = `
            <h2>Error al cargar los productos.</h2>
            <p>${error.message}</p>
        `;

        console.error(error);

    }

}

// Mostrar productos
function mostrarProductos(listaProductos) {

    lista.innerHTML = "";

    listaProductos.forEach(producto => {

        lista.innerHTML += `

        <div class="card">

            <img src="${producto.thumbnail}" alt="${producto.title}">

            <h3>${producto.title}</h3>

            <p>$${producto.price}</p>

            <button onclick="agregarCarrito(${producto.id})">
                Agregar al carrito
            </button>

        </div>

        `;

    });

}

// Agregar al carrito
function agregarCarrito(id) {

    const producto = productos.find(p => p.id === id);

    carrito.push(producto);

    alert(producto.title + " agregado al carrito");

}

// Buscar productos
document.getElementById("searchBtn").addEventListener("click", () => {

    const texto = document
        .getElementById("search")
        .value
        .toLowerCase();

    const resultado = productos.filter(producto =>
        producto.title.toLowerCase().includes(texto)
    );

    mostrarProductos(resultado);

});

// Ir al catálogo
document.getElementById("btnCatalogo").addEventListener("click", () => {

    document.getElementById("productos").scrollIntoView({
        behavior: "smooth"
    });

});

// Formulario
document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    alert("Mensaje enviado correctamente.");

});

// Cargar API al iniciar
document.addEventListener("DOMContentLoaded", cargarProductos);
const listaCarrito = document.getElementById("listaCarrito");
const total = document.getElementById("total");

function actualizarCarrito(){

    listaCarrito.innerHTML="";

    let suma=0;

    carrito.forEach((producto,index)=>{

        suma+=producto.price;

        listaCarrito.innerHTML+=`

        <div class="item-carrito">

            <span>${producto.title}</span>

            <span>$${producto.price}</span>

            <button onclick="eliminarProducto(${index})">
                Eliminar
            </button>

        </div>

        `;

    });

    total.textContent=suma;

}

function agregarCarrito(id){

    const producto=productos.find(p=>p.id===id);

    carrito.push(producto);

    actualizarCarrito();

}

function eliminarProducto(index){

    carrito.splice(index,1);

    actualizarCarrito();

}

document.getElementById("vaciarCarrito").addEventListener("click",()=>{

    carrito=[];

    actualizarCarrito();

});