import {read} from '../utils.js';

const data = read();
const gears = data.split('\n');

const gearPairs = gears.map(line => {
    const [l, r] = line.split('|').map(Number);
    return { left: l, right: r};
});

let gearRatio = gearPairs[0].left / gearPairs[1].left;
    
for (let i = 1; i < gears.length - 1; i++) {
    gearRatio *= gearPairs[i].right / gearPairs[i + 1].left;
}

console.log(`Answer: ${Math.trunc(gearRatio * 100)}`);