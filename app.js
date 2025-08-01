let listaDeAmigos = [];

function agregarAmigo() {
    let nombre = document.getElementById("amigo").value.trim();

    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    if (listaDeAmigos.includes(nombre)) {
        alert("Ese nombre ya fue ingresado.");
        return;

    }    
    listaDeAmigos.push(nombre);
    document.getElementById("amigo").value = "";
    mostrarNombres();
}

function mostrarNombres() {
    let listaHTML = document.getElementById("listaAmigos");
    listaHTML.innerHTML = "";

    for (let i = 0; i < listaDeAmigos.length; i++) {
        let item = document.createElement("li");
        item.textContent = listaDeAmigos[i];
        listaHTML.appendChild(item);
    }
}

function sortearAmigo() {
    if (listaDeAmigos.length === 0) {
        alert("No hay nombres para sortear.");
        return;
    }

    let indice = Math.floor(Math.random() * listaDeAmigos.length);
    let amigoSorteado = listaDeAmigos[indice];

    document.getElementById("resultado").innerHTML = (`🎉 El amigo secreto es: " ${amigoSorteado}"!`);
}
