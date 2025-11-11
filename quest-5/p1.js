import {read} from '../utils.js';

const data = read().split(':')[1].split(',').map(Number);

const stack = [];
stack.push([undefined, data[0], undefined]);

for (let i = 1; i < data.length; i++) {
    const curr = data[i];
    let assigned = false;
    for (let j = 0; j < stack.length; j++) {
        if (stack[j][1] > curr && stack[j][0] === undefined) {
            stack[j][0] = curr;
            assigned = true;
        } else if (stack[j][1] < curr && stack[j][2] === undefined) {
            stack[j][2] = curr;
            assigned = true;
        }

        if (assigned) {
            break;
        }
    }

    if (!assigned) {
        stack.push([undefined, curr, undefined]);
    }
}

console.log(`Answer: ${stack.reduce((prev, curr) => prev + curr[1], '')}`)