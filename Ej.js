// Variables.
const userText = document.getElementById("tareas");
const userTextContainer = document.getElementById("lista-tareas");

// Función que añadirá cada tarea con sus botones correspondientes en la lista.
function agregar() {

    // Verificams si ha escrito algo antes de agregar.
    if(userText.value === '') {
        alert("Debes de introducir la tarea antes!!");
        return;
    }

  // Para la lista.
  let li = document.createElement("li");

  // Para el contenido del texto y añade un espacio para los botones a la derecha.
  li.textContent = userText.value + " ";

  // Boton PARA agreagar.
  let botonC = document.createElement("button");
  botonC.textContent = "Completar";
  botonC.onclick = function() {
    li.style.textDecoration = "line-through";
  };

  // Boton PARA eliminar.
  let botonE = document.createElement("button");
  botonE.textContent = "Eliminar";
  botonE.onclick = function() {
     userTextContainer.removeChild(li);
  };

  // Los agregamos.
  li.appendChild(botonC);
  li.appendChild(botonE);

  userTextContainer.appendChild(li);
  userText.value = "";
}

async function descargar() {

  const url = "https://jsonplaceholder.typicode.com/todos";
  try{
    const response = await fetch(url);
    const result = await response.json();

    const first10 = result.slice(0, 10);
    
    first10.forEach(todo => {
      let li = document.createElement("li");
      li.textContent = todo.title + " ";

      // Boton de completar.
      let botonD = document.createElement("button");
      botonD.textContent = "Completar";
      botonD.onclick = function() {
        li.style.textDecoration = "line-through";
      };

      // Boton para eliminar.
      let botonE = document.createElement("button");
      botonE.textContent = "Eliminar";
      botonE.onclick = function() {
        userTextContainer.removeChild(li);
      };

      // Agregamos los botones.
      li.appendChild(botonD);
      li.appendChild(botonE);
      userTextContainer.appendChild(li);
    });

  } catch (error) {
    console.error("ERROR", error);
  }
}