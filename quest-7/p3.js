import {read} from '../utils.js';

const data = read();
let [prefixes, rules] = data.split('\n\n');

prefixes = prefixes.split(',');

const rulesMap = {};

for (let rule of rules.split('\n')) {
    let [key, vals] = rule.split('>');
    key = key.trim()

    if (!rulesMap[key]) {
        rulesMap[key] = []
    }

    rulesMap[key].push(...vals.trim().split(','));
}

const canNameBeConstructed = (name) => {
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

const uniqueNames = new Set();

const findUniqueCounts = (prefix) => {
    if (uniqueNames.has(prefix)) {
        return; 
    }

    if (prefix.length === 11) {
        uniqueNames.add(prefix);
        return;
    }

    if (prefix.length >= 7) {
        uniqueNames.add(prefix);    
    }

    const currentChar = prefix[prefix.length - 1];
    const hasNextChars = rulesMap[currentChar] && rulesMap[currentChar].length > 0;
    
    if (hasNextChars && prefix.length < 11) {
        for (const nextChar of rulesMap[currentChar]) {
            findUniqueCounts(prefix + nextChar)
        }
    }

    return;
};

let answer = 0;

for (const prefix of prefixes) {
    if (canNameBeConstructed(prefix)) {
        findUniqueCounts(prefix);
    }
}

console.log(`Answer: ${uniqueNames.size}`);