// pega o botão
const botao = document.getElementById("btn");

// contador de pessoas
let contador = 0;

// contadores de resultado
let podeDoar = 0;
let naoPodeDoar = 0;

// pega a div onde vai aparecer tudo
const resultado = document.getElementById("resultado");

// clique no botão
botao.addEventListener("click", (evt) => {

    // pega valores do HTML
    let idade = Number(document.getElementById("idade1").value);
    let peso = Number(document.getElementById("peso1").value);

    // conta pessoa
    contador++;

    // verifica regra de doação
    if (idade >= 12 && idade <= 60 && peso > 50) {
        podeDoar++;
        resultado.innerHTML += ` pode doar sangue`;
    } else {
        naoPodeDoar++;
        resultado.innerHTML += ` não pode doar sangue`;
    }

    // mostra resumo atualizado
    resultado.innerHTML =
        resultado.innerHTML +
        `<hr>
        <p><b>Total avaliados:</b> ${contador}</p>
        <p><b>Podem doar:</b> ${podeDoar}</p>
        <p><b>Não podem doar:</b> ${naoPodeDoar}</p>`;
});