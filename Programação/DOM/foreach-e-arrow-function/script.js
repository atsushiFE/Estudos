const imgs = document.querySelectorAll('img');
//console.log(imgs);

let i = 0;
imgs.forEach(function(item, index, array){
  // console.log(item, index, array)
});

const titulos = document.getElementsByClassName('titulo');
const titulosArray = Array.from(titulos);

titulosArray.forEach(function(item, index, array){
  // console.log(item, index, array)
});

imgs.forEach((item, index) => {
  console.log(item, index)
});