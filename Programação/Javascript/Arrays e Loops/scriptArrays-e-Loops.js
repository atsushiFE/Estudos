// Array
// É um grupo de valores geralmente relacionados. Servem para guardarmos diferentes valores em um única variável.

var videoGames = ['Switch', 'PS5', 'Xbox'];

videoGames[0] // Switch
videoGames[2] // Xbox

// Para acessar um elemento do array: []

// Métodos e Propriedades de uma Array

var videoGames = ['Switch', 'PS5', 'Xbox'];

videoGames.pop(); // Remove o último item e retorna ele
videoGames.push('3DS'); // Adiciona ao final da array
videoGames.length; // 3

// For Loop
// Fazem algo repetidamente até que uma condição seja atingida.

for (var numero = 1; numero <= 10; numero ++) {
  console.log(numero);
}

// While Loop

var i = 0;
while (i < 10) {
  console.log(i);
  i++;
}

var videoGames = ['Switch', 'PS5', '3DS', 'Xbox'];
for (var i = 0; i < videoGames.length; i++) {
  console.log(videoGames[i]);
}

// Break
// O loop irá parar caso encontre a palavra BREAK

var videoGames = ['Switch', 'PS5', '3DS', 'Xbox'];
for (var i = 0; i < videoGames.length; i++) {
  console.log(videoGames[i]);
  if(videoGames[i] === 'PS5') {
    break;
  }
}

//forEach
// forEach é um método que executa uma função para cada item da Array. É uma forma mais simples de utilizarmos um loop com arrays(ou array-like).

var videoGames = ['Switch', 'PS5', '3DS', 'Xbox'];
videoGames.forEach(function(item, index) {
  console.log(item, index);
});
// O argumento item será atribuido dinamicamente.
// Podemos passar os parametros: item, index e array.'

// Exercicios

// Crie uma array com os anos que o Brasil ganhou a copa
// 1959, 1962, 1970, 1994, 2002

var brasilCampeao = [1959, 1962, 1970, 1994, 2002];

// Interaja com a array utilizando um loop, para mostrar
// no console a seguinte mensagem, `O brasil ganhou a copa de ${ano}`

for (var i = 0; i < brasilCampeao.length; i++) {
  console.log('O brasil ganhou a copa de ' + brasilCampeao[i]);
}

// Interaja com um loop nas frutas abaixo e pare ao chegar em Pera
var frutas = ['Banana', 'Maçã', 'Pera', 'Uva', 'Melância'];
for (var i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
  if(frutas[i] === 'Pera') {
    break;
  }
}

// Coloque a última fruta da array acima em uma variável,
// sem remover a mesma da array.

var ultimaFruta = frutas[frutas.length - 1];
