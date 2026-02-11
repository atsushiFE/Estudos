// FUNÇÕES
// Bloco de código que pode ser executado e reutilizado. Valores podem ser passados por uma função e a mesma retorna outro valor.

function areaQuadrado(lado) {
  return lado * lado;
}

areaQuadrado(4) // 16
areaQuadrado(5) // 25
areaQuadrado(2) // 4

// Parênteses () executam uma função.

function pi() {
  return 3.14;
}

var total = 5 * pi(); // 15.7

console.log(pi());

// Parâmetros e Argumentos
//Ao criar uma função, você pode definir parâmetros.
//Ao executar uma função, você pode passar argumentos.

// peso e altura são os parâmetros

function imc(peso, altura) {
  var imc = peso / (altura * altura);
  return imc;
}

console.log(imc(57, 1.76)); // 57 e 1.76 são os argumentos.

// Parênteses executa a função

function corFavorita(cor) {
  if(cor === 'azul') {
    return 'Eu gosto do céu';
  } else if (cor === 'verde') {
    return 'Eu gosto de mato';
  } else {
    return 'Eu não gosto de cores';
  }
}

// Argumentos podem ser funções
// Chamadas de Callback, geralmente são funções que ocorrem após algum evento.

addEventListener('click', function(){console.log('Oi') });

// Valores retornados
// Uma função pode retornar qualquer tipo de dado e até outras funções.

function terceiraIdade(idade) {
  console.log(typeof idade);
  if(typeof idade !== 'number') {
    return 'Por favor preencha um número'
  } else if(idade >= 80) {
    return true;
  } else {
    return false;
  }
    console.log('testando')
}

console.log(terceiraIdade('oi'))

// Escopo
// Variáveis e funções definidas dentro de um bloco {}, não são visíveis fora dele.

var totalPaises = 193;
function faltaVisitar(paisesVisitados) {
  return `Faltam visitar ${totalPaises - paisesVisitados} paises`;
}

console.log(totalPaises)

// Escopo Léxico
// Funções conseguem acessar variáveis que foram criadas no contexto pai

var profissao = 'Tecnico Mecanico'

function dados() {
  var nome = 'Eduardo';
  var idade = 21;
  function outrosDados() {
    var endereco = 'Rio de Janeiro';
    var idade = 29;
    return `${nome}, ${idade}, ${endereco}, ${profissao}`
  }
  return outrosDados();
}

console.log(dados());

