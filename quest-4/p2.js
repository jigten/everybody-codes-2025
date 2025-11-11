import {read} from '../utils.js';

const data = read();
const gears = data.split('\n').map(Number);

// Calculate the overall gear ratio (last gear turns per first gear turn)
let gearRatio = gears[0] / gears[1];

for (let i = 2; i < gears.length; i++) {
    gearRatio *= gears[i - 1] / gears[i];
}

// To find minimum first gear turns for last gear to turn at least 10^13 times:
// first_gear_turns * gearRatio >= 10^13
// first_gear_turns >= 10^13 / gearRatio
const minFirstGearTurns = Math.ceil(10000000000000 / gearRatio);

console.log(`Answer: ${minFirstGearTurns}`);