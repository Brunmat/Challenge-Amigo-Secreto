let amigos = [];
let amigosdisp = [];

function adicionarAmigo(){
    let input = document.getElementById('amigo');
    let nome = input.value.trim();

    if(nome == ''){
        alert('Insira um nome válido.');
        return;
    }

    amigos.push(nome);
    amigosdisp = [...amigos];
    atualizarlista();
    input.value = "";
}

function atualizarlista(){
    let adicionar = document.getElementById('listaAmigos');
        adicionar.innerHTML = "";

        amigos.forEach(function (amigo) {
            let li = document.createElement("li");
            li.textContent = amigo;
            adicionar.appendChild(li);

        })

}

function sortearAmigo (){
if (amigos.length == 0){
    alert("Lista vazia, insira amigos para sortear.")
    return;
}
if(amigosdisp.length == 0 ){
    alert("Todos os amigos já foram sorteados.");
    amigosdisp = [...amigos];
    document.querySelector('ul').innerHTML = "";
    document.getElementById('resultado').innerHTML = "";
    amigos = [];


    return;

}
 let sortear = Math.floor(Math.random() * amigosdisp.length);
 const sorteado = amigosdisp[sortear];
 let resultado = document.getElementById('resultado');
    resultado.innerHTML = "";

  let li2 = document.createElement("li");
            li2.textContent = sorteado;
            resultado.appendChild(li2);


  const [amigosorteado] = amigosdisp.splice( sortear, 1);
}