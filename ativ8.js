const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o primeiro número: ", (n1) => {
    rl.question("Digite o segundo número: ", (n2) => {
        rl.question("Digite a operação (+, -, *, /): ", (op) => {
            n1 = Number(n1);
            n2 = Number(n2);
            let resultado;

            if (op === "+") {
                resultado = n1 + n2;
            } else if (op === "-") {
                resultado = n1 - n2;
            } else if (op === "*") {
                resultado = n1 * n2;
            } else if (op === "/") {
                resultado = n1 / n2;
            } else {
                console.log("Operação inválida");
                rl.close();
                return;
            }

            console.log("Resultado:", resultado);
            rl.close();
        });
    });
});