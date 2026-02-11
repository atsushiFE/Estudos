// Boolean
// Existem dois valores para Booleans TRUE ou FALSE.
var x = 10;
var possuiGraduacao = true;
var possuiDoutorado = false;

// Condicionais IF e ELSE
// Verificar se uma expressão é verdadeira com IF, caso contrário o ELSE será ativado.

var possuiGraduacao = true;

if(possuiGraduacao) {
  console.log('É Verdadeiro');
  var x = 10;
} else {
  console.log('É Falso');
}

// Condicionais Else If
// Se o if não for verdadeiro, ele testa o Else If

var possuiGraduacao = true;
var possuiDoutorado = false;

if(possuiDoutorado) {
  console.log('Possui graduação e doutorado');
} else if(possuiGraduacao) { // Se for verdadeira vai executar e caso não for vai passar para as de baixo
  console.log('Possui graduação, mas não possui doutorado');
} else {
  console.log('Não possui graduação');
}

// Retorna Possui Graduação, mas não possui doutorado.

// Truthy e Falsy
// Existem valores que retornam TRUE e outros que retornam FALSE quando verificados em uma expressão booleana.

// FALSY
// if(false)
// if(0) // ou -0
// if(NaN)
// if(null)
// if(undefined)
// if('') ou "" ou ``
// Todo resto é TRUTHY

var nome = '';

if(nome) {
  console.log(nome);
} else {
  console.log('Nome não existe');
}

// Operador Lógico de Negação !
// O operador (!), nega uma operação booleana. Ou seja, !true = False.

// TRUTHY
// if(!true) = False
// if(!1) = False
// if(!'') = True
// if(!undefined) = True
// if(!!' ') = True
// if(!!'') = False
// DICA: podemos utilizar o (!!) para verificar se uma expressão é TRUTHY ou FALSY.

// Operadores de Comparação
// Vão sempre retornar um valor booleano

10 > 5; // True
5 < 10; // False
20 < 10; // False
10 <= 10; // True
10 >= 11; // False

// O == faz uma comparação não tão estrita e o === faz uma comparação estrita, ou seja, o tipo de dado deve ser o mesmo quando usamos ===

10 == '10'; // true
10 == 10; // true
10 === '10'; // false
10 === 10 // true
10 != 15 // true
10 != '10' // false
10 !== '10' // true

// Operadores Lógicos &&
// && Compara se uma expressão e a outra é verdadeira.

true && true; // true
true && false; // false
false && true; // false
'Gato' && 'Cão'; // 'Cão'
(5 - 5) && (5 + 5); // 0
'Gato' && false; // false
(5 >= 5) && (3 < 6); // true
//Se ambos os valores forem true ele irá retornar o último valor verificado Se algum valor for false ele irá retornar o mesmo e não irá continuar a verificar os próximos.

// Operadores Lógicos ||
// || Compara se uma expressão ou outra é verdadeira.

true || true; // true
true || false; // true
false || true; // true
'Gato' || 'Cão'; // 'Gato'
(5 - 5) || (5 + 5); // 10
'Gato' || false; // Gato
(5 >= 5) || (3 < 6); // true
// Retorna o primeiro valor true que encontrar.

// SWITCH
// Com o switch você pode verificar se uma variável é igual à diferentes valores utilizando o case. Caso ela seja igual, você pode fazer alguma coisa e utilizar a palavra chave break; para cancelar a continuação. O valor de default ocorrerá caso nenhuma das anteriores seja verdadeira.

var corFavorita = 'Azul';

switch (corFavorita) {
  case 'Azul':
    console.log('Olhe para o céu.');
    break;
  case 'Vermelho':
    console.log('Olhe para rosas.');
    break;
  case 'Amarelo':
    console.log('Olhe para o sol.');
    break;
  default:
    console.log('Feche os olhos');
}

// EXERCICIOS

// Verifique se a sua idade é maior do que a de algum parente
// Dependendo do resultado coloque no console 'É maior', 'É igual' ou 'É menor'
var minhaIdade = 21;
var idadePai = 65;

if(minhaIdade > idadePai) {
  console.log('É Maior');
} else if(minhaIdade === idadePai) {
  console.log('É Igual');
} else {
  console.log('É menor');
}

// Qual valor é retornado na seguinte expressão?
var expressao = (5 - 2) && (5 - ' ') && (5 - 2);
console.log(expressao);

// Verifique se as seguintes variáveis são Truthy ou Falsy
var nome = 'Andre';
var idade = 28;
var possuiDoutorado = false;
var empregoFuturo;
var dinheiroNaConta = 0;

console.log(!!nome, !!idade, !!possuiDoutorado, !!empregoFuturo, !!dinheiroNaConta);

// Compare o total de habitantes do Brasil com China (valor em milhões)
var brasil = 207;
var china = 1340;

if(brasil > china) {
  console.log('Brasil tem mais habitantes');
} else {
  console.log('Brasil tem menos habitantes');
}

// O que irá aparecer no console?
if(('Gato' === 'gato') && (5 > 2)) {
  console.log('Verdadeiro');
} else {
  console.log('Falso');
}

// O que irá aparecer no console?
if(('Gato' === 'gato') || (5 > 2)) {
  console.log('Gato' && 'Cão');
} else {
  console.log('Falso');
}