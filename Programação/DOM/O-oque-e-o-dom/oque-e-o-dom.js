//Document Object Model (DOM)
//É uma interface que representa documentos HTML e XML através de objetos. Com ela é possível manipular a estrutura, estilo e conteúdo destes documentos.

//window.alert()

const href = window.location.href;

console.log(href);

if(href === 'http://127.0.0.1:5500/O-oque-e-o-dom/oque-e-o-dom.html') {
  console.log('É igual')
}

//Window e Document
//São os objetos principais do DOM, boa parte da manipulação é feita através dos seus métodos e propriedades.

const h1Selecionado = document.querySelector('h1');
const h1Classes = h1Selecionado.classList;

h1Selecionado.addEventListener('click', function(){
  console.log('Clicou em ', h1Selecionado.innerText);
})

// Retorne o url da página atual utilizando o objeto window

console.log(window.location.href);

// Seleciona o primeiro elemento da página que
// possua a classe ativo

const elementoAtivo = document.querySelector('.ativo');

// Retorne a linguagem do navegador

console.log(navigator.language);

// Retorne a largura da janela 

console.log(window.innerWidth);
