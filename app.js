let amigos = [];

// Agregar amigos
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if(nombre === '') {
        alert("Por favor, escribe un nombre.");
        return;
    }

    amigos.push(nombre);
    mostrarAmigos();
    input.value = '';
}

// Mostrar amigos como cartas con figura
function mostrarAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    amigos.forEach((amigo, index) => {
        const card = document.createElement('div');
        card.className = 'card';

        // Círculo como figura de perfil
        const circle = document.createElement('div');
        circle.className = 'circle';

        // Nombre del amigo
        const nombre = document.createElement('p');
        nombre.textContent = amigo;

        // Botón eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = '❌';
        btnEliminar.onclick = () => eliminarAmigo(index);

        card.appendChild(circle);
        card.appendChild(nombre);
        card.appendChild(btnEliminar);

        lista.appendChild(card);
    });
}

// Eliminar amigo
function eliminarAmigo(index) {
    amigos.splice(index, 1);
    mostrarAmigos();
}

// Sortear un amigo secreto aleatorio
function sortearAmigo() {
    if(amigos.length === 0) {
        alert("Agrega al menos un amigo antes de sortear.");
        return;
    }

    const index = Math.floor(Math.random() * amigos.length);
    const seleccionado = amigos[index];

    mostrarResultado(seleccionado);
}

// Mostrar resultado
function mostrarResultado(nombre) {
    const lista = document.getElementById('resultado');
    lista.innerHTML = '';

    const li = document.createElement('li');
    li.textContent = `¡Tu amigo secreto es: ${nombre}!`;
    lista.appendChild(li);
}




