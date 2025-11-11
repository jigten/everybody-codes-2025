import {read} from '../utils.js';

const swords = read().split('\n');

const swordQualities = [];

swords.forEach((sword) => {
    const data = sword.split(':')[1].split(',').map(Number);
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

    swordQualities.push(stack.reduce((prev, curr) => prev + curr[1], ''));
})

swordQualities.map(Number);

console.log(`Answer: ${Math.max(...swordQualities) - Math.min(...swordQualities)}`)