import {read} from '../utils.js';

const data = read();
const gears = data.split('\n').map(Number);

let gearRatio = gears[0] / gears[1];

for (let i = 2; i < gears.length; i++) {
    gearRatio /= gears[i] / gears[i - 1];
}

console.log(`Answer: ${Math.trunc(2025 * gearRatio)}`);