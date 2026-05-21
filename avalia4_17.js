let temp = 0;
while (temp < 180) {
    temp = parseInt(prompt("Digite a temperatura:"));
    if (temp < 180){
        alert(`a temperatura de ${temp} é insuficiente`);
    }
}

alert(`Temperatura estável de operação atingida. Iniciar processo químico`);