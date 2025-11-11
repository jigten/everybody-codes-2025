import {read} from '../utils.js';

const data = read();

const match = data.match(/\[(-?\d+),(-?\d+)\]/);
if (!match) {
    throw new Error('No complex number found in input');
}

const [a1, a2] = match.slice(1).map(Number);

let [res1, res2] = [0, 0];

for (let i = 0; i < 3; i++) {
    // Multiply by itself
    [res1, res2] = [res1 * res1 - res2 * res2, 2 * res1 * res2];
    
    // Divide by [10,10] with integer division
    [res1, res2] = [Math.trunc(res1 / 10), Math.trunc(res2 / 10)];
    
    // Add A
    [res1, res2] = [res1 + a1, res2 + a2];
}

console.log(`Answer: [${res1},${res2}]`);