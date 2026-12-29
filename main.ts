import fs from 'node:fs';

const file = fs.readdirSync('/input')[0];
const input = fs.readFileSync('/input/' + file, 'utf8');
const output = input.replace(/([^\n])([^\n])/gu, '$2$1');
fs.writeFileSync('/output/' + file.replace(/\.in$/, '.out'), output);
