// Pega o botão do HTML através do id "btn"
const botao = document.getElementById("btn");

// Adiciona um evento de clique ao botão
botao.addEventListener("click", (evt) => {

    // Passo 1: Obtém o valor digitado no campo de entrada
    // e converte esse valor para o tipo Number
    let numero = Number(document.getElementById("numero").value);

    // Passo 2: Cria uma variável vazia para armazenar os divisores encontrados
    let divisores = "";

    // Passo 3: Percorre todos os números de 1 até o número digitado
    for (let i = 1; i <= numero; i++) {

        // Passo 4: Verifica se o número é divisível por i
        // O operador % retorna o resto da divisão
        // Se o resto for 0, então i é um divisor
        if (numero % i === 0) {

            // Passo 5: Adiciona o divisor encontrado à variável divisores
            divisores += i + " ";
        }
    }

    // Passo 6: Exibe todos os divisores encontrados na div "resultado"
    document.getElementById("resultado").textContent =
        "Divisores: " + divisores;
})