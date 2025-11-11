import { read } from "../utils.js";

const data = read();

const lines = data.split('\n').filter((l) => l);

let [names, instructions] = lines;


names = names.split(',');
instructions = instructions.split(',');

let pos = 0;

instructions.forEach((ins) => {
    const [dir, val] = ins.split('');

    if (dir == 'L') {
        pos = Math.max(0, pos - Number(val));
    } else {
        pos = Math.min(names.length - 1, pos + Number(val));
    }
});

console.log(`Answer: ${names[pos]}`);