import {read} from '../utils.js';

const data = read();

let crates = data.split(',').map(Number).sort((a, b) => a - b);

let answer = 0;
let cratesLeft = crates.length;
const packed = new Array(cratesLeft).fill(0);

while (cratesLeft > 0) {
    let last = -Infinity;

    for (let i = 0; i <= crates.length; i++) {
        if (!packed[i] && crates[i] > last) {
            packed[i] = 1;
            cratesLeft--;
            last = crates[i];
        }
    }
    answer++;
}

console.log(`Answer: ${answer}`);