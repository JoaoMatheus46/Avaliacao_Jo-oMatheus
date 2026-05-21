let nomeInsumo = (prompt("Digite o nome do Insumo Industrial:"));
let qtd = (prompt("Digite a quantidade atual em estoque"));
let qtdMin = prompt("Digite a quantidade mínima");

let conta = qtdMin - qtd;

if (qtd >= qtdMin){
    alert(`A quantidade mínima de ${nomeInsumo} ja foi atingida`);
} else{
    if (qtd < qtdMin){
    alert(`Faltam ${conta} ${nomeInsumo} para chegar a quantidade mínima`);
}
}
