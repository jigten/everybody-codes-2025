import {read} from '../utils.js';

const data = read();

let [names, instructions] = data.split('\n').filter(l => l);

names = names.split(',');
instructions = instructions.split(',');

instructions.forEach(ins => {
    const dir = ins[0];
    const val = Number(ins.slice(1));
    let swapPos = 0;

    if (dir === 'L') {
        swapPos = (names.length - (val % names.length)) % names.length;
    } else {
        swapPos = val % names.length;
    }

    [names[0], names[swapPos]] = [names[swapPos], names[0]];
})


console.log(`Answer: ${names[0]}`);
