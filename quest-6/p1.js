import {read} from '../utils.js';

const data = read().split('');

const swordFighters = data.filter(a => a === 'A' | a === 'a');

let mentorCounts = 0;
let answer = 0;

swordFighters.forEach(sf => {
    if (sf === 'A') {
        mentorCounts++;
    } else {
        answer += mentorCounts;
    }
})

console.log(`Answer: ${answer}`);