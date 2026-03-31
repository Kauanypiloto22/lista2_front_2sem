const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o primeiro número: ", (n1) => {
    rl.question("Digite o segundo número: ", (n2) => {
        n1 = Number(n1);
        n2 = Number(n2);

        if (n1 > n2) {
            console.log("O primeiro número é maior");
        } else if (n2 > n1) {
            console.log("O segundo número é maior");
        } else {
            console.log("Os números são iguais");
        }
        rl.close();
    });
});