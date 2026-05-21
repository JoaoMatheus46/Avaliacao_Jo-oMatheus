let quantidade;
let soma = 0;

for (i=1; i<= 5; i++){
    let quantidade = parseInt(prompt("Digite a quantidade de peças produzidas"));
    soma += quantidade
}

let media = soma/5;
alert(`A média de produção é de ${media}`);