// Tudo é objeto
// Strings, Números, Boolean, Objetos e mais, possuem propriedades e métodos. Por isso são objetos.

var nome = 'Eduardo';

nome.length; // 7
nome.charAt(1); // d
nome.replace('do', 'd'); // 'Eduard'
nome; // 'Eduardo'

// Uma string herda propriedades e métodos do construtor.

// Números

var altura = 1.9

altura.toString(); // '1.9'
altura.toFixed(); // '2'

// Funções

function areaQuadrado(lado) {
  return lado * lado;
}

areaQuadrado.toString();
areaQuadrado.length; // 1

// nomeie 3 propriedades ou métodos de strings
var carro = 'Onix';
fixed 
lenght 
slice 

// nomeie 5 propriedades ou métodos de elementos do DOM
var btn = document.querySelector('.btn');
addEventListener 
appendChild 
innerHtml 
id 
outerHtml 


// busque na web um objeto (método) capaz de interagir com o clipboard, 
// clipboard é a parte do seu computador que lida com o CTRL + C e CTRL + V

navigator.clipboard.writeText(string)
