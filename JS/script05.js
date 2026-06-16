// botão
const botao = document.getElementById("btn");

// contadores gerais
let totalPessoas = 0;

// masculino
let somaSalarioMasc = 0;
let qtdMasc = 0;
let mascAcima2000 = 0;

// feminino
let qtdFem = 0;
let femEntre1000e3000 = 0;
let femAcima2000 = 0;

// clique no botão
botao.addEventListener("click", () => {

    // pega dados do HTML
    let idade = Number(document.getElementById("idade").value);
    let sexo = document.getElementById("sexo").value.toUpperCase();
    let renda = Number(document.getElementById("renda").value);

    // validação simples
    if (idade === 0 || sexo === "" || renda === 0) {
        document.getElementById("resultado").innerHTML +=
            "<p style='color:red;'>Preencha todos os campos!</p>";
        return;
    }

    // conta total de pessoas
    totalPessoas++;

    // SE FOR MASCULINO
    if (sexo === "M") {
        qtdMasc++;
        somaSalarioMasc += renda;

        if (renda >= 2000) {
            mascAcima2000++;
        }
    }

    // SE FOR FEMININO
    if (sexo === "F") {
        qtdFem++;

        if (renda >= 1000 && renda <= 3000) {
            femEntre1000e3000++;
        }

        if (renda >= 2000) {
            femAcima2000++;
        }
    }

    // limpa campos
    document.getElementById("idade").value = "";
    document.getElementById("sexo").value = "";
    document.getElementById("renda").value = "";

    // cálculo da média masculina
    let mediaMasc = qtdMasc > 0 ? somaSalarioMasc / qtdMasc : 0;

    // percentual masculino com renda >= 2000
    let percMasc2000 = totalPessoas > 0 ? (mascAcima2000 / totalPessoas) * 100 : 0;

    // percentual feminino com renda >= 2000
    let percFem2000 = totalPessoas > 0 ? (femAcima2000 / totalPessoas) * 100 : 0;

    // mostra resultado
    document.getElementById("resultado").innerHTML =
        "<h3>Resultado da Pesquisa</h3>" +

        "<p>Total de pessoas: " + totalPessoas + "</p>" +

        "<p>Média salário masculino: R$ " + mediaMasc.toFixed(2) + "</p>" +

        "<p>Mulheres com renda entre 1000 e 3000: " + femEntre1000e3000 + "</p>" +

        "<p>% homens com renda >= 2000: " + percMasc2000.toFixed(2) + "%</p>" +

        "<p>% mulheres com renda >= 2000: " + percFem2000.toFixed(2) + "%</p>";
});