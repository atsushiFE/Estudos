var idade = 21;
var pi = 3.14; // ponto para decimal.
var exp = 2e10 // 20000000000 (precisão para até 15 digitos).

// Operadores Aritméticos

var soma = 100 + 10; // + também serve para concatenar. (110)
var subtracao = 100 - 10; // 90
var multiplicacao = 100 * 2; // 200
var divisao = 100 / 2; // 50
var expoente = 2 ** 2; // 4
var modulo = 14 % 5; // 4

// Operadores Aritméticos em Strings

var soma = '100' + 10; // Concatenação (10010 e continua sendo string)
var subtracao = '100' - 10; // Converte para número
var multiplicacao = '100' * '2' // Converte em número
var divisao = 'Comprei 10' / 2; // NaN (Not a Number)

//NaN = Not a Number

var testeNaN = 'Isso é 100' / 2;
console.log(testeNaN);
console.log(isNaN(testeNaN));

var numero = 80;
var unidade = 'kg';
var peso = numero + unidade; // '80kg' (String)
var pesoPorDois = peso / 2 // NaN (Not a Number) 

// A ordem importa.

var total1 = 20 + 5 * 2; // 30
var total2 = (20 + 5) * 2; // 50 (Parênteses para priorizar uma expressão).
var total3 = 20 / 2 * 5; // 50
var total4 = 10 + 10 * 2 + 20 / 2; //40

// Operadores Aritméticos Unários 

//(Incremento++ e Decremento--)

var incremento = 5;
console.log(incremento++); // 5 (Não retorna o valor incrementado)
console.log(incremento); // 6 

var incremento2 = 6;
console.log(++incremento2); // 6 (Já retorna o valor incrementado)
console.log(incremento2); // 7

// O + e o - tenta transformar o valor seguinte em número

var idade = '21'; // Se tiver uma letra o resultado sera NaN pois ele não vai conseguir transformar em número
+idade; // 21 (número) 
-idade; // -21 (número)
console.log(+idade + 5); // 26

var possuiFaculdade = true;
console.log(+possuiFaculdade); //1

// EXERCICIOS

// Qual o resultado da seguinte expressão?
var total = 10 + 5 * 2 / 2 + 20;

// Crie duas expressões que retornem NaN

var exp1 = +'21s';
console.log(exp1);

var exp2 = 'Fiz um bolo';
console.log(+exp2);

// Somar a string '200' com o número 50 e retornar 250

var numero1 = '200';
var somaNumero1 = 50;
console.log(+numero1 + 50);

// Incremente o número 5 e retorne o seu valor incrementado

var exeIncrementado = 5;
console.log(++exeIncrementado); 

// Como dividir o peso por 2?
var numero = +'80' / 2;
var unidade = 'kg';
var peso = numero + unidade; // '80kg'

console.log(peso);


