const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite o valor do saldo: ', (saldo) => {

    let s = Number(saldo);

    if (s > 1) {
        console.log("Seu saldo é positivo!");

    } else {
        console.log("Seu saldo é negativo")

    }

    rl.close();

});


