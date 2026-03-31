const readline = require('readline')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite o número inteiro do dia da semana, de modo a começar no Domingo(1) e acabando Sábado(7): ', (diasem) => {

let diaDaSemana = Number(diasem);

switch (diasem) {
case 1:
console.log(" Hoje é Domingo");
break;
case 2:
console.log("Hoje é Segunda-feira");
break;
case 3:
console.log("Hoje é Terça-feira");
break;
case 4:
console.log("Hoje é Quarta-feira");
break;
case 5:
console.log("Hoje é Quinta-feira");
break;
case 6:
console.log("Hoje é Sexta-feira");
break;
case 7:
console.log("Hoje é Sábado");
break;

rl.close

};
});


