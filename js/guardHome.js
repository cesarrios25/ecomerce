// ---------- Llamamos la funcion dom para cargar todo desde el principio.
document.addEventListener("DOMContentLoaded", mostrarCompra);

const d = document;

// ---------- Guardamos la lista user del localstorage en usuario.
const usuario = JSON.parse(localStorage.getItem("user"));

// ---------- validamos si usuario existe o no.
if (!usuario) {
  window.location.href = "login.html";
}

// ---------- llamamos el id del link administrador, para verificar que si no esta en admin se esconda para otro usuario.
const linkAdministrador = d.getElementById("linkDelAdministrador");
if (usuario.role !== "admin") {
  linkAdministrador.style.display = "none";
}

// ---------- llamamos al id del html y mostramos a usuario logueado.
d.getElementById("userName").textContent = usuario.name;

// ---------- llamamos al boton, le asignamos el evento y removemos el usuario del localstorage.
d.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "login.html";
});
// --------------------------//-------------------------------//---------------------------

const contenedorCards = d.getElementById("contenedorProductos");
const CART_KEY = `cart_${usuario.id}`;

// ---------- cargamos los productos
async function cargarProductos() {

  const response = await fetch("http://localhost:3001/products");
  const productos = await response.json();

  productos.forEach(item => {

    const contenedorCardsMostrar = d.createElement("article");
    contenedorCardsMostrar.classList.add("card");

    contenedorCardsMostrar.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <div class="d-flex justify-content-between align-items-center">
        <p>$${item.price}</p>
        <div class="d-flex align-items-center gap-3 mb-4">
          <button class="btn btn-light btn-minus ms-5" data-id="${item.id}">−</button>
          <span class="qty" id="qty-${item.id}">1</span>
          <button class="btn btn-light btn-plus" data-id="${item.id}">+</button>
        </div>
      </div>
      <button class="btn btn-secondary mb-4" style="width:20rem" onclick="addToCart(${item.id})">Agregar al carrito</button>
    `;
    contenedorCards.appendChild(contenedorCardsMostrar);
  });
}
cargarProductos();
// -------------------------------//-------------------------------------//------------------------------

async function addToCart(id) {

  const response = await fetch(`http://localhost:3001/products/${id}`);
  const producto = await response.json();

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  // 🔍 Buscar si ya existe
  const existe = carrito.find(item => item.id === producto.id);

  if (existe) {
    existe.qty += 1;
  } else {
    carrito.push({
      id: producto.id,
      title: producto.title,
      price: producto.price,
      image: producto.image,
      description: producto.description,
      qty: 1
    });
  }

  localStorage.setItem("carrito", JSON.stringify(carrito));

  mostrarCompra();
}




function mostrarCompra() {

  const contenedorCarritoShop = d.getElementById("contenedor-carrito");
  contenedorCarritoShop.innerHTML = "";

  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  carrito.forEach(producto => {

    const card = d.createElement("article");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${producto.image}" alt="${producto.title}">
      <h3>${producto.title}</h3>
      <p>${producto.description}</p>

      <div class="d-flex justify-content-between align-items-center">
        <p>$${producto.price}</p>

        <div class="d-flex align-items-center gap-3 mb-4">
          <button class="btn btn-light" onclick="cambiarQty(${producto.id}, -1)">−</button>
          <span>${producto.qty}</span>
          <button class="btn btn-light" onclick="cambiarQty(${producto.id}, 1)">+</button>
        </div>
      </div>

      <button class="btn btn-secondary mb-2 w-100" onclick="eliminarProducto(${producto.id})">Eliminar</button>
    `;

    contenedorCarritoShop.appendChild(card);
  });
}


// function cambiarQty(id, cambio) {

//   let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

//   carrito = carrito.map(item => {
//     if (item.id === id) {
//       item.qty += cambio;
//       if (item.qty < 1) item.qty = 1;
//     }
//     return item;
//   });

//   localStorage.setItem("carrito", JSON.stringify(carrito));
//   pintarCarrito();
// }


// function eliminarProducto(id) {

//   let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
//   carrito = carrito.filter(item => item.id !== id);

//   localStorage.setItem("carrito", JSON.stringify(carrito));
//   pintarCarrito();
// }



