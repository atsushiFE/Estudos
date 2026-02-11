// Objetos
// Conjunto de variáveis e funções, que são chamadas de propiedades e métodos.

var pessoa = {
  nome: 'Eduardo',
  idade: 21,
  profissao: 'Técnico Mecânico' ,
  }

  // Métodos
  // É uma propriedade que possui uma função no local do seu valor

  var quadrado = {
    lados: 4,
    area: function(lado) {
      return lado * lado;
    },
    perimetro: function(lado) {
      return this.lados * lado;
    },
  }

quadrado.lados; // 4
quadrado.area(5); // 25
quadrado.perimetro(5); // 20

// Abreviação de area: function() {} para area () {}, no ES6+
// This vai sempre fazer referencia ao objeto.

var quadrado = {
  lados: 4,
  area(lado) {
    return lado * lado;
  },
  perimetro(lado) {
    return this.lados * lado;
  },
}

// Também servem para organizar o código em pequenas partes reutilizaveis.

Math.PI; // 3.14
Math.random(); // número aleatório

var pi= Math.PI;
console.log(pi); // 3.14

// Math é um objeto nativo de JavaScript.
// Para criar um objeto devemos utilizar {}.

// Dot Notation Get
// Para acessar as propriedades utilizamso o Ponto(.)

var menu = {
  width: 800,
  height: 50,
  backgroundColor: '#84E',
}

menu.backgroundColor = '#000';
menu.color = 'blue';

menu.esconder = function() {
  console.log('Escondi')
}

var bg = menu.backgroundColor;

// Crie um objeto com os seus dados pessoais
// Deve possui pelo menos duas propriedades nome e sobrenome
var eu = {
  nome: 'Edson Eduardo' ,
  sobrenome: 'Martins de Souza' ,
  idade: 21,
  cidade: 'Rio de Janeiro' ,
  genero: 'Masculino' ,
}

// Crie um método no objeto anterior, que mostre o seu nome completo

eu.nomeCompleto = function() {
  return `${this.nome} ${this.sobrenome}`;
}

// Modifique o valor da propriedade preco para 3000
var carro = {
  preco: 1000,
  portas: 4,
  marca: 'Audi',
}

menu.preco = 3000

// Crie um objeto de um cachorro que represente um labrador,
// preto com 10 anos, que late ao ver um homem

var cachorro = {
  raca: 'Labrador' ,
  cor: 'Preto' ,
  idade: 10,
  latir(pessoa) {
    if(pessoa === 'homem') {
      return 'Latir';
    } else {
      return 'Nada';
    }
  }
}


