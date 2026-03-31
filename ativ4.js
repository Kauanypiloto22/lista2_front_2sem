const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite o dia da semana (onde dia 1 é sábado e dia 2 é domingo.)): ', (diasem) => {

    let diaSemana = Number(diasem);

    if (diasem = 1) {
        console.log("É fim de semana.")

    } else if (diasem = 2) {
        console.log("É fim de semana.")

    } else {
        (diasem = 3, 4, 5, 6, 7);
        console.log("É dia útil.")
    }

    rl.close();

});


