import {read} from '../utils.js';

const data = read();

let crates = data.split(',').map(Number);
crates = new Array(...new Set([...crates])).sort((a, b) => a - b);

console.log(`Answer: ${crates.slice(0, 20).reduce((prev, curr) => prev + curr, 0)}`);