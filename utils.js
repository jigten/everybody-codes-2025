import fs from 'node:fs';

export const read = () => {
    return fs.readFileSync(0, 'utf8').trim();
};