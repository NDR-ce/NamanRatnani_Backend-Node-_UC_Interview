const readline = require('readline/promises');
const r1 = readline.createInterface({ input: process.stdin, output: process.stdout });
const surnames = ["White", "Pinkman", "Fring", "Schrader", "Salamanca", "Ehrmantraut", "Goodman"];
let lastIndex = -1;

async function slicing() {
    const a = await r1.question("What is your name? ");
    const c = await r1.question("How many characters to use? ");
    const b = a.split(" ")[0];
    const d = b.slice(0, Number(c));
   
    for (let i = 0; i < 3; i++) {
        let randomIndex = Math.floor(Math.random() * surnames.length);

        while (randomIndex === lastIndex) {
            randomIndex = Math.floor(Math.random() * surnames.length);
        }

        lastIndex = randomIndex;
        console.log(d, surnames[randomIndex]);
    }
    r1.close();
}
slicing();