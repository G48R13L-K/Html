// init();
// function init() {       // chamada da função nomeada
//     console.log("init");
// }

// const anonima =() => {   // função anônima atribuída a uma variável
//     console.log("função anônima");
// }
function click(){
    console.log("click");
}
let contador = 0;
function init() {
    const button = document.querySelector("button");
    
    button.addEventListener("click",() => {
        console.log("Click");
        contador++;
        const texto = document.querySelector("p");
        texto.innerText = contador;
    })
    console.log(button);
}
init();