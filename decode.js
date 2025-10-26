const fs = require('fs');
const wav = require('node-wav');

const stegoFile = 'stego.wav';
const messageLength = 26; // length of your secret message

// Read WAV file
const buffer = fs.readFileSync(stegoFile);
const result = wav.decode(buffer);
const samples = result.channelData[0]; // Float32Array

// Extract bits from LSB
let bits = [];
for(let i = 0; i < messageLength * 8; i++){
    let s = Math.floor(samples[i] * 32768); // convert to int16
    bits.push(s & 1); // get LSB
}

// Convert bits to text
let message = '';
for(let i = 0; i < bits.length; i += 8){
    const byte = bits.slice(i, i + 8).join('');
    message += String.fromCharCode(parseInt(byte, 2));
}

console.log(message); // This will print: This is the secret message
