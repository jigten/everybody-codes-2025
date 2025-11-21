import {read} from '../utils.js';

const data = read();
let [names, rules] = data.split('\n\n');

names = names.split(',');

const rulesMap = {};

for (let rule of rules.split('\n')) {
    let [key, vals] = rule.split('>');
    key = key.trim()

    if (!rulesMap[key]) {
        rulesMap[key] = []
    }

    rulesMap[key].push(...vals.trim().split(','));
}

const canNameBeConstructed = (name, rulesMap) => {
    for (let i = 0; i < name.length - 1; i++) {
        const c = name[i];
        if (!rulesMap[c]) {
            return false;
        }

        if (!rulesMap[c].includes(name[i + 1])) {
            return false;
        }
    }

    return true;
}

let answer = 0;
for (const [i, name] of names.entries()) {
    if (canNameBeConstructed(name, rulesMap)) {
        answer += i + 1;
    }
}

console.log(`Answer: ${answer}`);