let salarioBruto = parseInt(prompt("Digite o seu salário bruto:"));
let tempo = parseInt(prompt("Digite o seu tempo de empresa:"));
let bonus1 = salarioBruto * 0.10;
let salarioFinal1 = (salarioBruto + bonus1);
let bonus2 = salarioBruto * 0.05;
let salarioFinal2 = salarioBruto + bonus2;

if (tempo > 5){
    alert(`O seu salário Bruto é de ${salarioBruto} e o seu tempo de empresa é de ${tempo}, então você recebeu um bônus de R$${bonus1}, o valor final vai ser de R$${salarioFinal1}`);
}
else{
    if(tempo <= 5);
    alert(`O seu salário Bruto é de ${salarioBruto} e o seu tempo de empresa é de ${tempo}, então você recebeu um bônus de R$${bonus2}, o valor final vai ser de R$${salarioFinal2}`)
}