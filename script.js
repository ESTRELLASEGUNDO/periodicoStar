const piezas = document.querySelectorAll("#puzzle button");

const boton = document.getElementById("resolver");

function mezclar(){

  const numeros = [1,2,3,4];

  numeros.sort(()=>Math.random()-0.5);

  piezas.forEach((btn,i)=>{

    btn.textContent = numeros[i];

  });

}

mezclar();

boton.addEventListener("click", ()=>{

  let correcto = true;

  piezas.forEach((btn,i)=>{

    if(parseInt(btn.textContent)!==i+1){

      correcto = false;

    }

  });

  if(correcto){

    alert("¡Correcto! ");

  }else{

    alert("Intenta otra vez ");

  }

});

function abrirMenu(){

  const menu = document.getElementById("menuLinks");

  menu.classList.toggle("activo");

}