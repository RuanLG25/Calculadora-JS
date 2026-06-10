function calcular() {
    // 1. Capturar os valores dos inputs e o tipo de operação
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operacao = document.getElementById('operacao').value;
    const elementoResultado = document.getElementById('resultado');

    // Validação simples para caso o usuário esqueça de digitar um número
    if (isNaN(num1) || isNaN(num2)) {
        elementoResultado.innerText = "Por favor, insira números válidos.";
        elementoResultado.style.color = "red";
        return;
    }

    let resultadoFinal = 0;

    // 2. Executar a lógica matemática baseada na seleção
    switch (operacao) {
        case 'soma':
            resultadoFinal = num1 + num2;
            break;
        case 'subtracao':
            resultadoFinal = num1 - num2;
            break;
        case 'multiplicacao':
            resultadoFinal = num1 * num2;
            break;
        case 'divisao':
            if (num2 === 0) {
                elementoResultado.innerText = "Não é possível dividir por 0";
                elementoResultado.style.color = "red";
                return;
            }
            resultadoFinal = num1 / num2;
            break;
        default:
            resultadoFinal = 0;
    }

    // 3. Exibir o resultado na tela com a cor verde original
    elementoResultado.innerText = resultadoFinal;
    elementoResultado.style.color = "green";
}