const fs = require('fs');
const wav = require('node-wav');

const inputFile = 'input.wav';
const outputFile = 'stego.wav';
const secretText = "This is the secret message";

// Read WAV file
const buffer = fs.readFileSync(inputFile);
const result = wav.decode(buffer);
const samples = result.channelData[0]; // Float32Array

// Convert text to bits
function textToBits(text){
    let bits = [];
    for(let i=0; i<text.length; i++){
        let bin = text.charCodeAt(i).toString(2).padStart(8,'0');
        for(let b of bin) bits.push(Number(b));
    }
    return bits;
}

const bits = textToBits(secretText);

// Embed bits into audio samples LSB
for(let i=0; i<bits.length; i++){
    let s = samples[i] * 32768; // Convert to int16
    s = (Math.floor(s) & ~1) | bits[i]; // Set LSB
    samples[i] = s / 32768; // back to float
}

// Encode WAV
const encoded = wav.encode([samples], {sampleRate: result.sampleRate, float: true, bitDepth: 16});
fs.writeFileSync(outputFile, encoded);

console.log("Message embedded successfully!");
