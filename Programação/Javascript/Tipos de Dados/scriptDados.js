// Todos são primitivos exceto os OBJETOS.

var nome = 'Eduardo'; // String
var idade = 21; // Number
var possuiFaculdade = false; // Boolean
var time; // Undefined
var comida = null; // Null
var simbolo = Symbol() // Symbol
var novoObjeto = {} // Object

// Primitivos são dados imutáveis.

var nome = 'Eduardo';
console.log(typeof nome);

var idade = 21;
console.log(typeof idade);

var possuiFaculdade = false;
console.log(typeof possuiFaculdade);

var time;
console.log(typeof time);

var comida = null;
console.log(typeof comida);

var simbolo = Symbol()
console.log(typeof simbolo);

var novoObjeto = {}
console.log(typeof novoObjeto);

// Checando o tipo de dado ^^

// Somando strings

var sobrenome = 'Martins de Souza';
var nomeCompleto = nome + ' ' + sobrenome;

console.log(nomeCompleto);

var gols = 1000;
var frase = 'Cristiano Ronaldo fez ' + gols + ' gols'; //somar string com number finaliza em string.
console.log(frase);

var ano = '2018';
var mes = 8;
console.log(ano + mes); //concatenação ao inves de somar.

// Template String

var gols = 1000;
var frase = `Cristiano Ronaldo fez ${gols * 2} gols`;
console.log(frase);

// Exercicios.

// Declare uma variável contendo uma string
var nome = 'Eduardo';
console.log(nome);

// Declare uma variável contendo um número dentro de uma string
var numero = '32';
console.log(numero);

// Declare uma variável com a sua idade
var idade = 21;
console.log(idade);

// Declare duas variáveis, uma com seu nome
// e outra com seu sobrenome e some as mesmas
var nome = 'Eduardo ';
var sobrenome = 'Martins de Souza';
var nomeCompletao = `${nome} ${sobrenome}`;

// Coloque a seguinte frase em uma variável: It's time
var fraseExercicio = `It's time`;
console.log(fraseExercicio);

// Verifique o tipo da variável que contém o seu nome
var verifyTipoNome = typeof nome; 
console.log(verifyTipoNome);
