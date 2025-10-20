// Desafío 3 Función que cambia el color de un elemento


function pintar(elemento, color = 'green') {
  elemento.style.backgroundColor = color;
}


const ele = document.getElementById("ele1");


ele.addEventListener("click", () => pintar(ele, 'yellow'));
