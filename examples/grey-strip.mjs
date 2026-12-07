import { createHash } from 'node:crypto';
import { Image } from '../lib/index.js';

const sample = new Image(8, 1, {
  colorModel: 'GREY',
  data: new Uint8Array([0, 128, 128, 255, 10, 10, 200, 40]),
});
const guide = new Image(8, 1, {
  colorModel: 'GREY',
  data: new Uint8Array([0, 10, 200, 200, 0, 10, 200, 200]),
});
const followed = sample.followStrip(guide);
const cells = [];
for (let column = 0; column < followed.width; column++) {
  cells.push(String(followed.getValue(column, 0, 0)));
}
console.log(cells.join(' '));

const width = 48;
const height = 32;
const source = new Uint8Array(width * height);
const reference = new Uint8Array(width * height);
for (let i = 0; i < source.length; i++) {
  source[i] = (i * 17 + 3) & 255;
  reference[i] = (i * 9 + 1) & 255;
}
const plate = new Image(width, height, { colorModel: 'GREY', data: source });
const bar = new Image(width, height, { colorModel: 'GREY', data: reference });
const laid = plate.followStrip(bar);
const view = laid.getRawImage().data;
const raw = Buffer.from(view.buffer, view.byteOffset, view.byteLength);
console.log('strip', createHash('sha256').update(raw).digest('hex'));
