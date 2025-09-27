let tela = document.getElementById('tela');

function adicionarValor(valor) {
  tela.textContent += valor; // Adiciona o valor na tela ao apertar uma tecla.
}

function calcular() {
  try {
    tela.textContent = eval(tela.textContent); // Realiza o cálculo da expressão
  } catch (e) {
    tela.textContent = "Erro!";
  }
}
//function removerValor(valor) {
  //  tela.textContent -= valor; // apagar um numero
 // }
 function removerValor() {
    tela.textContent = tela.textContent.slice(0, -1); // Remove o último caractere
  } //essa parte e interessante para apagar o último número digitado, com um processo de manipulação de string
  

function limpar() {
  tela.textContent = ''; // Limpa a tela
}

console.log(tela.textContent); // Exibe o conteúdo da tela no console
console.log(tela); // Exibe o elemento tela no console

