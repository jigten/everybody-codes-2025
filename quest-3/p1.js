import {read} from '../utils.js';

const data = read();

const crates = data.split(',').map(Number).sort((a, b) => a - b);

let answer = 0;
let last = -Infinity;

for (let i = 0; i < crates.length; i++) {
    const size = crates[i];
    if (size > last) {
        last = size;
        answer += size;
    }
}

console.log(`Answer: ${answer}`);