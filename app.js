// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// CHALLENGE AMIGO SECRETO
let amigosSecretos = [];
let numeroAmigos = 0;

function agregarAmigo (){
    if(document.getElementById("amigo").value == ""){
        alert("Por favor inserta un nombre");
  } else {amigosSecretos.push(document.getElementById("amigo").value);
    console.log(amigosSecretos);
    document.getElementById("amigo").value == "";
    agregarElemento ();
  }
}

function agregarElemento(){
    document.getElementById("listaAmigos").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
    numeroAmigos = amigosSecretos.length;
    for(let i=0;i<numeroAmigos;i++){
        document.getElementById("listaAmigos").innerHTML += `<li>${amigosSecretos[i]}</li>`;
    }
}

function sortearAmigo(){
    if (amigosSecretos.length === 0){
        alert("No hay amigos para sortear");
    }else{
        numeroAmigos = amigosSecretos.length;
        let = numeroGenerado =Math.floor(Math.random()*numeroAmigos);
        document.getElementById("listaAmigos").innerHTML = "";
        document.getElementById("resultado").innerHTML = "";
        documento.getElementById("resultado").innerHTML = `<li>El amigo secreto es:
        ${amigosSecretos[numeroGenerado]} </li>`;
        console.log(numeroGenerado);
    }
}