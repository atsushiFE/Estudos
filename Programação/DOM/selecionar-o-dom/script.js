// ID
// getElementById seleciona e retorna elementos do DOM.

// Seleciona pelo ID
const animaisSection = document.getElementById('animais');
const contatoSection = document.getElementById('contato');

console.log(animaisSection.innerText)


// Retorna null caso não exista
const naoExiste = document.getElementById('teste');

// Seleciona pela classe, retorna uma HTMLCollection
const gridSection = document.getElementsByClassName('grid-section');
const contato = document.getElementsByClassName('grid-section contato');

console.log(gridSection)

// Selectiona todas as UL's, retorna uma HTMLCollection
const ul = document.getElementsByTagName('ul');

// Retorna o primeiro elemento
console.log(gridSection[1]);

// querySelector retorna o primeiro elemento que combinar com o seu seletor CSS
const primeiraLi = document.querySelector('li');
console.log(primeiraLi)

const primeiraUl = document.querySelector('ul');
console.log(primeiraUl)

const linksInternos = document.querySelector('[href^="#"]');
console.log(linksInternos.href)

const animaisImg = document.querySelectorAll('.animais img'); 
console.log(animaisImg[1]);

// HTMLCollection vs NodeList

const gridSectionHTML = document.getElementsByClassName('grid-section');
const gridSectionNode = document.querySelectorAll('.grid-section');

primeiraUl.classList.add('grid-section');

console.log(gridSectionHTML[0]);
console.log(gridSectionNode[0]);

gridSectionNode.forEach(function(item, index){
  console.log(item);
});

