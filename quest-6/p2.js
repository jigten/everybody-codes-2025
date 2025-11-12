import {read} from '../utils.js';

const data = read().split('');

let [sMentorCnts, aMentorCnts, mMentorCnts] = [0, 0, 0];
let answer = 0;

data.forEach(p => {
    switch (p) {
        case 'A':
            sMentorCnts++;
            break;
        case 'B':
            aMentorCnts++;
            break;
        case 'C':
            mMentorCnts++;
            break;
        case 'a':
            answer += sMentorCnts;
            break;
        case 'b':
            answer += aMentorCnts;
            break;
        case 'c':
            answer += mMentorCnts;
            break;
    }
})

console.log(`Answer: ${answer}`);