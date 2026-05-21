let idade = prompt("Digite a sua idade:");
let certificacao = prompt('Você tem Certificação Técnica de Segurança ativa? (S/N)');
let idadeNecessaria = 18;

if(idade >= idadeNecessaria){
    if (certificacao == "S"){
        alert(`Você pode entrar!`);
    }
} else if (idade >= idadeNecessaria){
    if(certificacao = 'n'){
        alert(`Você não possuí a certificação técnica para entrar!`);
    }
} else if (idade < idadeNecessaria){
    if(certificacao == "S"){
        alert(`Você tem ${idade} anos e precisa de ${idadeNecessaria} anos para entrar!`);
    }
} else if (idade < idadeNecessaria){
    if(certificacao = 'n'){
        alert(`Você não possuí nenhum dos requisitos para entrar!`);
    }
}
