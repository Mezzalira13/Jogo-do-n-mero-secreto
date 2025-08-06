
let limiteNumerosSorteados = 10;
let listaDeNumerosSorteados = [];
let numeroSecreto = gerarNumeroAleatorio ();
let tentativas = 1;


//let titulo = document.querySelector ('h1');
//titulo.innerHTML = 'Jogo do número secreto 2';
//let paragrafo = document.querySelector ('p');
//paragrafo.innerHTML = 'Escolha um número de 1 a 10';

//Função com parâmetro

function exibirTextoNaTela (tag, texto) {
    let campo = document.querySelector (tag);
    campo.innerHTML = texto;
    responsiveVoice.speak (texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial (){
exibirTextoNaTela ('h1', 'jogo do número secreto2');
exibirTextoNaTela ('p', `Escolha um número entre 1 e ${limiteNumerosSorteados}`); 
}
exibirMensagemInicial ();

function verificarChute () {
    let chute = document.querySelector ('input').value;
    console.log (chute == numeroSecreto);
    limparCampo ('input');
        if (chute == numeroSecreto) {
            let palavraTentativa = tentativas > 1? 'tentativas' : 'tentativa';
             let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela ('h1', 'Acertou!');
        exibirTextoNaTela ('p', mensagemTentativas);
        document.getElementById ('reiniciar'). removeAtribute ('disabled');
    }
    else if (chute > numeroSecreto) {
        exibirTextoNaTela ('p', 'O número secreto é menor');
    } else {
      exibirTextoNaTela ('p', 'O número secreto é maior');
    }
    tentativas++;
       }
        
function gerarNumeroAleatorio () {
let numeroSecretoEscolhido = parseInt(Math.random () * limiteNumerosSorteados + 1);
let quantidadeDeNumerosLista = listaDeNumerosSorteados.length;

if (quantidadeDeNumerosLista == limiteNumerosSorteados){
    listaDeNumerosSorteados = []
}
if (listaDeNumerosSorteados.includes(numeroSecretoEscolhido)) {
    return gerarNumeroAleatorio ();
} else {
listaDeNumerosSorteados.push(numeroSecretoEscolhido);
console.log (listaDeNumerosSorteados)
return numeroSecretoEscolhido;
}
}
function limparCampo() {
    let chute = document.querySelector('input');
    chute.value = '';
}
function reiniciarJogo() {  
 numeroSecreto = gerarNumeroAleatorio ();
    limparCampo ('input');
    tentativas = 1;
    exibirMensagemInicial ();
    document.getElementById ('reiniciar'). removeAttribute ('disabled', true);
}
 

