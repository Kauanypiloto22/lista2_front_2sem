const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite a temperatura atual: ', (temperatura) => {

    let tempAtual = Number(temperatura);

    if (temperatura <= 15) {
        console.log("Está frio!");

    } else if (temperatura => 30) {
        console.log("Está quente!")

    } else {
        (temperatura <= 16 >= 29)
        console.log("O clima está agradável!")
    }

    rl.close();

});

