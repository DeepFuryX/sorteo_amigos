// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
const listamigos = []

function agregarAmigo() {
  const Amigo = document.getElementById('amigo').value.trim().toLowerCase()
  if (Amigo === '') {
    document.getElementById('resultado').innerHTML = 'Por favor, ingresa un nombre.'
    return
  } else {
    if (Amigo.length < 3) {
      document.getElementById('resultado').innerHTML = 'El nombre debe tener al menos 3 caracteres.'
      return
    } else if (listamigos.includes(Amigo)) {
      document.getElementById('resultado').innerHTML = 'Esta persona ya está en la lista.'
      return
    }

    listamigos.push(Amigo)
    document.getElementById('amigo').value = ''
    document.getElementById('resultado').innerHTML = '¡Nombre agregado!'
  }
}

function sortearAmigo() {
  const totalAmigos = listamigos.length

  if (totalAmigos < 2) {
    document.getElementById('resultado').innerHTML = 'Necesitas al menos dos nombres para sortear.'
    return
  }
  const indiceSorteado = Math.floor(Math.random() * totalAmigos)
  const amigoSorteado = listamigos[indiceSorteado]

  document.getElementById('resultado').innerHTML = 'El amigo ganador es: ' + amigoSorteado.toUpperCase()
}
