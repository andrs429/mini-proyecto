let bienvenida = document.querySelector("#bienvenida");
let cerrarSesion = document.querySelector("#cerrarSesion");


let usuario = JSON.parse(
    localStorage.getItem("usuarioActivo")
);


if (!usuario) {
    
    window.location.href = "index.html";

} else {
    bienvenida.textContent = usuario.nombre;

}


cerrarSesion.addEventListener("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";

});
