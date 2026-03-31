const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite um número de 1 a 12: ", (mes) => {
    mes = Number(mes);

    switch (mes) {
        case 1:
            console.log("Verão");
            break;
        case 2:
            console.log("Outono");
            break;
        case 3:
            console.log("Inverno");
            break;
        case 4:
            console.log("Primavera");
            break;

        default:
            console.log("Mês inválido");
    }
    rl.close();
});