// pega o botão
const botao = document.getElementById("btn");

// evento de clique
botao.addEventListener("click", () => {

    // contadores do exercício
    let menor18 = 0;
    let maior65 = 0;
    let entre18e64 = 0;
    let masculino = 0;
    let feminino = 0;

    // repetir para 20 pessoas
    for (let i = 1; i <= 20; i++) {

        // pegar dados do HTML
        let nome = document.getElementById("nome").value;
        let idade = Number(document.getElementById("idade").value);
        let sexo = document.getElementById("sexo").value.toUpperCase();

        // classificação por idade
        if (idade < 18) {
            menor18++;
        } else if (idade > 65) {
            maior65++;
        } else {
            entre18e64++;
        }

        // classificação por sexo
        if (sexo === "F") {
            feminino++;
        } else if (sexo === "M") {
            masculino++;
        }

        // limpa campos para próxima pessoa
        document.getElementById("nome").value = "";
        document.getElementById("idade").value = "";
        document.getElementById("sexo").value = "";
    }

    // mostra resultado final
    document.getElementById("resultado").innerHTML =
        "<h3>Resultado Final</h3>" +
        "<p>Menores de 18: " + menor18 + "</p>" +
        "<p>Maiores de 65: " + maior65 + "</p>" +
        "<p>Entre 18 e 64: " + entre18e64 + "</p>" +
        "<p>Masculino: " + masculino + "</p>" +
        "<p>Feminino: " + feminino + "</p>";
});