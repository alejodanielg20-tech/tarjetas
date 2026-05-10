function crearTarjetas() {
    let contenido = "";
    let divTarjetas = document.getElementById("divTarjetas");
    for (let i = 1; i <= 5; i++) {
        contenido = contenido + "<div class='item'>Tarjeta " + i + "</div>";
    }
    divTarjetas.innerHTML = contenido;
}