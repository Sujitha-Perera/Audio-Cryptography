# Audio Steganography (WAV LSB)

This project demonstrates how to hide a secret text message inside a WAV audio file using **Least Significant Bit (LSB) encoding**, and then retrieve it.

## Files

- `encode.js` – Script to embed a secret message into `input.wav`.
- `stego.wav` – Output WAV file containing the hidden message.
- `decode.js` – Script to extract the secret message from `stego.wav`.

## Dependencies

- [Node.js](https://nodejs.org/)
- [`node-wav`](https://www.npmjs.com/package/node-wav)

Install dependencies with:

```bash
npm install node-wav
