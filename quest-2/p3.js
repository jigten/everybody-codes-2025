import { read } from "../utils.js";

const data = read();

const match = data.match(/\[(-?\d+),(-?\d+)\]/);
if (!match) {
    throw new Error('No complex number found in input');
}

const BOUNDARY_LIMIT = 1000000;
const [x1, y1] = match.slice(1).map(Number);
const [x2, y2] = [x1 + 1000, y1 + 1000];

let res = 0;

const xStep = (x2 - x1) / 1000;
const yStep = (y2 - y1) / 1000;

for (let x = x1; x <= x2; x += xStep) {
    for (let y = y1; y <= y2; y += yStep) {
        if (shouldEngrave(x, y)) {
            res++;
        }
    }
}

console.log(`Answer: ${res}`);

function shouldEngrave(x, y) {
    let [c1, c2] = [0, 0];

    for (let i = 0; i < 100; i++) {
        [c1, c2] = [c1 * c1 - c2 * c2, 2 * c1 * c2];
        [c1, c2] = [Math.trunc(c1 / 100000), Math.trunc(c2 / 100000)];
        [c1, c2] = [c1 + x, c2 + y];
        
        if (Math.abs(c1) > BOUNDARY_LIMIT || Math.abs(c2) > BOUNDARY_LIMIT) {
            return false;
        }
    }

    return true;
}