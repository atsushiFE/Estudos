const listaAnimais = document.querySelector('.animais-lista');

const height = listaAnimais.scrollHeight;
const animaisTop = listaAnimais.offsetTop;
console.log(animaisTop);

const raposah2 = document.querySelector('h2');
const h2left = raposah2.offsetLeft;

const rect = raposah2.getBoundingClientRect();


console.log(rect);

console.log(
  window.innerHeight,
  window.innerWidth,
  window.outerWidth,
  window.outerHeight,
  window.pageXOffset,
  window.pageYOffset,
);

const small = window.matchMedia('(max-width: 600px)');

if(small.matches) {
  console.log('Tela menor que 600px');
} else {
  console.log('Tela maior que 600px');
}


