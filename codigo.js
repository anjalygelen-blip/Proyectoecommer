
const productos = [
  { id: 1, nombre: "Mochila guajira Valle", precio: 450000, imagen: "imagenes/2.webp", categoria: "Bisutería y accesorios" },
  { id: 2, nombre: "Mochila guajira Agua", precio: 145000, imagen: "imagenes/3.jpg", categoria: "Bisutería y accesorios" },
  { id: 3, nombre: "Mochila guajira Dule", precio: 700000, imagen: "imagenes/4.jpg", categoria: "Bisutería y accesorios" },
  { id: 4, nombre: "Mochila guajira Gira", precio: 250000, imagen: "imagenes/21.jpg", categoria: "Bisutería y accesorios" },
  { id: 5, nombre: "Sombrero cachemira", precio: 350000, imagen: "imagenes/som1.jpg", categoria: "Bisutería y accesorios" },
  { id: 6, nombre: "Collar en filigrana", precio: 150000, imagen: "imagenes/collar1.webp", categoria: "Bisutería y accesorios" },
  { id: 7, nombre: "Sombrero cachemira", precio: 500000, imagen: "imagenes/som2.webp", categoria: "Bisutería y accesorios" },
  { id: 8, nombre: "Collar artesanal Melli", precio: 600000, imagen: "imagenes/collar2.jpg", categoria: "Bisutería y accesorios" },
  { id: 9, nombre: "Hamaca Truzz", precio: 300000, imagen: "imagenes/ham1.webp", categoria: "Decoración del hogar" },
  { id: 10, nombre: "Hamaca Rlluy", precio: 400000, imagen: "imagenes/ham2.webp", categoria: "Decoración del hogar" },
  { id: 11, nombre: "Artesanías de Boyacá", precio: 250000, imagen: "imagenes/hogar3.jpg", categoria: "Decoración del hogar" },
  { id: 12, nombre: "Estera artesanal", precio: 100000, imagen: "imagenes/hogar2.jpg", categoria: "Decoración del hogar" },
  { id: 13, nombre: "Tortuga en madera Sangre", precio: 150000, imagen: "imagenes/hogar1.jpg", categoria: "Decoración del hogar" },
  { id: 14, nombre: "Set de cucharas rusticas", precio: 50000, imagen: "imagenes/cocina5.webp", categoria: "Mesa y cocina" },
  { id: 15, nombre: "Olla Terracota", precio: 100000, imagen: "imagenes/cocina2.webp", categoria: "Mesa y cocina" },
  { id: 16, nombre: "Mortero", precio: 30000, imagen: "imagenes/cocina1.jpg", categoria: "Mesa y cocina" },
  { id: 17, nombre: "Wok en madera", precio: 120000, imagen: "imagenes/cocina3.webp", categoria: "Mesa y cocina" },

];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function actualizarCarrito() {
  const contenedor = document.getElementById("carrito");
  const total = document.getElementById("total");
  if (!contenedor) return;

  contenedor.innerHTML = "";
  carrito.forEach(p => {
    const item = document.createElement("div");
    item.innerHTML = `
      <span>${p.nombre} - $${p.precio.toLocaleString()}</span>
      <button onclick="eliminarDelCarrito(${p.id})">❌</button>
    `;
    contenedor.appendChild(item);
  });

  if (total) total.textContent = carrito.reduce((acc, p) => acc + p.precio, 0).toLocaleString();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(p => p.id !== id);
  guardarCarrito();
  actualizarCarrito();
}

function mostrarProductos() {
  const contenedor = document.getElementById("lista-productos");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  // Obtener categoría desde URL
  const urlParams = new URLSearchParams(window.location.search);
  const categoriaSeleccionada = urlParams.get('categoria');

  // Filtrar productos según la categoría
  const productosFiltrados = categoriaSeleccionada 
    ? productos.filter(p => p.categoria === categoriaSeleccionada)
    : productos;

  productosFiltrados.forEach(p => {
    const item = document.createElement("div");
    item.classList.add("producto");
    item.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}" width="200">
      <h3>${p.nombre}</h3>
      <p>Precio: $${p.precio.toLocaleString()}</p>
      <button onclick="agregarAlCarrito(${p.id})">Agregar al carrito</button>
    `;
    contenedor.appendChild(item);
  });
}

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  carrito.push(producto);
  guardarCarrito();
  actualizarCarrito();
  alert(`${producto.nombre} agregado al carrito 🛍️`);
}

window.onload = () => {
  mostrarProductos();
  actualizarCarrito();
};
