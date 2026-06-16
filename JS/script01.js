
resul = document.querySelector('resultado')
let contador = 0 
for(let i = 1; i <=1000; i++){
    if( i % 7 === 0 ){
    contador++
    }
}
console.log("Quantidade de numeros" + contador)
// forma de mostrar no html pelo id 
document.getElementById("resultado").textContent =
    "Quantidade de números divisíveis por 7: " + contador;