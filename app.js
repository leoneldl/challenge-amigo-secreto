let amigos = [];

function agregarAmigo() {
  const campoAmigo = document.getElementById("amigo");
  const nombreAmigo = campoAmigo.value.trim();

  if (nombreAmigo === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }

  // Actualizar
  amigos.push(nombreAmigo);

  campoAmigo.value = "";

  visualizarAmigos();
}

function visualizarAmigos() {
  const lista = document.getElementById("listaAmigos");

  lista.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement("li");
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

function sortearAmigo() {
  // amigos disponibles
  if (amigos.length === 0) {
    alert("No hay amigos en la lista para sortear.");
    return;
  }

  // índice aleatorio
  const indiceAleatorio = Math.floor(Math.random() * amigos.length);

  const amigoSorteado = amigos[indiceAleatorio];

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = `<li>El amigo secreto sorteado es: ${amigoSorteado}</li>`;
}
