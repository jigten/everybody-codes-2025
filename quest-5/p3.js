import {read} from '../utils.js';

const swords = read().split('\n');
const swordData = [];

swords.forEach((sword) => {
    const splitData = sword.split(':');
    const [id, data] = [Number(splitData[0]), splitData[1].split(',').map(Number)];
    const stack = [];
    stack.push([undefined, data[0], undefined]);

    for (let i = 1; i < data.length; i++) {
        const curr = data[i];
        let assigned = false;
        for (let j = 0; j < stack.length; j++) {
            if (stack[j][1] > curr && stack[j][0] === undefined) {
                stack[j][0] = curr;
                assigned = true;
                break;
            } else if (stack[j][1] < curr && stack[j][2] === undefined) {
                stack[j][2] = curr;
                assigned = true;
                break;
            }
        }

        if (!assigned) {
            stack.push([undefined, curr, undefined]);
        }
    }

    const quality = Number(stack.map(level => level[1]).join(''));
    
    const levels = stack.map(level => {
        const levelParts = [];
        if (level[0] !== undefined) levelParts.push(level[0]);
        levelParts.push(level[1]);
        if (level[2] !== undefined) levelParts.push(level[2]);
        return Number(levelParts.join(''));
    });

    swordData.push({id, quality, levels});
});

swordData.sort((a, b) => {
    if (a.quality !== b.quality) {
        return b.quality - a.quality;
    }
    
    const maxLevels = Math.max(a.levels.length, b.levels.length);
    for (let i = 0; i < maxLevels; i++) {
        const aLevel = a.levels[i] || 0;
        const bLevel = b.levels[i] || 0;
        if (aLevel !== bLevel) {
            return bLevel - aLevel;
        }
    }
    
    return b.id - a.id;
});

let answer = 0;
swordData.forEach((sword, index) => {
    answer += sword.id * (index + 1);
});

console.log(`Answer: ${answer}`);