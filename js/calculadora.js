const numero1 = document.getElementById('num1');
const numero2 = document.getElementById('num2');
const resultado = document.getElementById('result');

function verificaMaior() {
    if (Number(numero1.value) > Number(numero2.value)) {
        resultado.textContent = "Número 1 é maior";
    }
}
function verificaPar() {
    if (Number(numero1.value) % 2 == 0 || Number(numero2.value) % 2 == 0) {
        resultado.textContent = "Os números são pares";
    }
}
function verificaMultiplo() {
    if (Number(numero1.value) % Number(numero2.value) == 0) {
        resultado.textContent = "Os números são multiplos";
    } else {
        resultado.textContent = "Os números não são multiplos";
    }
}
function verificaIgual() {
    if (Number(numero1.value) == Number(numero2.value)) {
        resultado.textContent = "Os números são iguais";
    } else {
        resultado.textContent = "Os números não são iguais";
    }
}
function verificaParImpar() {
    if ((Number(numero1.value) + Number(numero2.value)) % 2 == 0) {
        resultado.textContent = "O resultado é par";
    } else {
        resultado.textContent = "O resultado é ímpar";
    }
}
function verificaSoma() {
    if ((Number(numero1.value) + Number(numero2.value)) > 10) {
        resultado.textContent = "O valor é maior que 10";
    } else {
        resultado.textContent = "O valor é menor que 10";
    }
}
function verificaValor() {
    if (Number(numero1.value) % 2 == 0) {
        resultado.textContent = " Número 1 é Par ";
    } else {
        resultado.textContent = " Número 1 é Ímpar ";
    } 
    if (Number(numero2.value) % 2 == 1) {
        resultado.textContent += " Número 2 é Ímpar ";
    } else  {
        resultado.textContent += " Número 2 é Par ";
    }
}
function verificaNegativo() {
    if (Number(numero1.value) < 0) {
        resultado.textContent = "O primeiro número é negativo";
    } else {
        resultado.textContent = "O primeiro número é positivo";
    }
}

function Limpar() {
    numero1.value = "";
    numero2.value = "";
    resultado.innerHTML = "";
}