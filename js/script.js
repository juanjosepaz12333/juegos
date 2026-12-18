// Carrito simple: acumula cantidad y total en memoria
let cantidad = 0;
let total = 0;

const contador = document.getElementById("contadorCarrito");
const avisoEl = document.getElementById("avisoCompra");
const avisoTexto = document.getElementById("avisoTexto");
const aviso = bootstrap.Toast.getOrCreateInstance(avisoEl);

document.querySelectorAll(".btn-comprar").forEach(function (boton) {
  boton.addEventListener("click", function () {
    const nombre = boton.dataset.nombre;
    const precio = Number(boton.dataset.precio);

    cantidad += 1;
    total += precio;
    contador.textContent = cantidad;

    avisoTexto.innerHTML =
      "<strong>" + nombre + "</strong> (Bs " + precio + ")<br>" +
      "Juegos en el carrito: " + cantidad + "<br>" +
      "Total acumulado: Bs " + total;
    aviso.show();

    // Cambia el botón temporalmente
    const textoOriginal = "Comprar";
    boton.textContent = "Agregado";
    boton.classList.add("agregado");
    setTimeout(function () {
      boton.textContent = textoOriginal;
      boton.classList.remove("agregado");
    }, 1500);
  });
});
