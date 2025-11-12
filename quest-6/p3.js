import {read} from '../utils.js';
import fs from 'node:fs';
import {Deque} from '@datastructures-js/deque';

// const data = read().split('');
let data = fs.readFileSync('everybody_codes_e2025_q06_p3.txt', 'utf-8');
data = data.split('');

const getChar = (idx) => data[idx % data.length];

const countMentorPairs = (data, mentor, novice, range = 1000, repeat = 1000) => {
    let cnt = 0;
    const totalLength = data.length * repeat;

    for (let i = 0; i < totalLength; i++) {
        if (getChar(i) === novice) {
            let mentorCnts = 0;

            for (let l = i - 1; l >= Math.max(0, i - range); l--) {
                if (getChar(l) === mentor) {
                    mentorCnts++;
                }
            }
            
            for (let r = i + 1; r <= Math.min(totalLength - 1, i + range); r++) {
                if (getChar(r) === mentor) {
                    mentorCnts++;
                }
            }

            cnt += mentorCnts;
        }
    }

    return cnt;
};

const countMentorPairsDeque = (data, mentor, novice, range = 1000, repeat = 1000) => {
    const totalLength = data.length * repeat;
    
    const mentorDeque = [];
    let cnt = 0;
    
    for (let center = 0; center < totalLength; center++) {
        while (mentorDeque.length > 0 && mentorDeque[0] < center - range) {
            mentorDeque.shift();
        }
        
        const rightBound = Math.min(totalLength - 1, center + range);
        
        if (center === 0) {
            for (let j = Math.max(0, center - range); j <= rightBound; j++) {
                if (getChar(j) === mentor) {
                    mentorDeque.push(j);
                }
            }
        } else {
            const prevRightBound = Math.min(totalLength - 1, (center - 1) + range);
            for (let j = prevRightBound + 1; j <= rightBound; j++) {
                if (getChar(j) === mentor) {
                    mentorDeque.push(j);
                }
            }
        }
        
        if (getChar(center) === novice) {
            cnt += mentorDeque.length;
        }
    }
    
    return cnt;
};

const mentorPairsDequeLib = (data, mentor, novice, range = 1000, repeat = 1000) => {
    const totalLength = data.length * repeat;

    let mentorDeque = new Deque();
    let cnt = 0;

    for (let center = 0; center < totalLength; center++) {
        while (mentorDeque.size() > 0 && mentorDeque.front() < center - range) {
            mentorDeque.popFront();
        }

        const rightBound = Math.min(totalLength - 1, center + range);

        if (center === 0) {
            for (let j = 0; j <= rightBound; j++) {
                if (getChar(j) === mentor) {
                    mentorDeque.pushBack(j);
                }
            }
        } else {
            const prevRightBound = Math.min(totalLength - 1, (center - 1) + range);

            for (let j = prevRightBound + 1; j <= rightBound; j++) {
                if (getChar(j) === mentor) {
                    mentorDeque.pushBack(j);
                }
            }
        }

        if (getChar(center) === novice) {
            cnt += mentorDeque.size();
        }
    }

    return cnt;
};

console.time('Nested Approach');
const originalResult = countMentorPairs(data, 'A', 'a') + countMentorPairs(data, 'B', 'b') + countMentorPairs(data, 'C', 'c');
console.timeEnd('Nested Approach');
console.log(`Nested Answer: ${originalResult}`);

console.time('Deque Approach');
const dequeResult = countMentorPairsDeque(data, 'A', 'a') + countMentorPairsDeque(data, 'B', 'b') + countMentorPairsDeque(data, 'C', 'c');
console.timeEnd('Deque Approach');
console.log(`Deque Answer: ${dequeResult}`);

console.time('Deque Lib Approach');
const dequeLibResult = mentorPairsDequeLib(data, 'A', 'a') + mentorPairsDequeLib(data, 'B', 'b') + mentorPairsDequeLib(data, 'C', 'c');
console.timeEnd('Deque Lib Approach');
console.log(`Deque Lib Answer: ${dequeLibResult}`);