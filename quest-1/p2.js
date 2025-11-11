import { read } from "../utils.js";

const data = read();

let [names, instructions] = data.split('\n').filter(l => l);

names = names.split(',');
instructions = instructions.split(',');

let pos = 0;

instructions.forEach(ins => {
    const dir = ins[0];
    const val = Number(ins.slice(1));

    if (dir === 'L') {
        pos = (pos - val + names.length) % names.length;
    } else {
        pos = (pos + val) % names.length;
    }
});

console.log(`Answer: ${names[pos]}`);