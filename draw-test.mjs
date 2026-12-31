// Runs the draw function of a 0-9 colour practice game 10,000,000 times and checks it. Usage: node draw-test.mjs
import crypto from 'node:crypto';
let pool = new Uint8Array(65536), at = pool.length;
const byte = () => { if (at === pool.length) { crypto.getRandomValues(pool); at = 0; } return pool[at++]; };
// Uniform digit 0-9: bytes 250-255 are rejected, so every digit has exactly 25 of 250 values.
const drawDigit = () => { for (;;) { const b = byte(); if (b < 250) return b % 10; } };

const N = 10_000_000, count = Array(10).fill(0), pairs = Array(100).fill(0);
let prev = -1, run = 0, longest = 0, waits = 0, hits = 0;
for (let i = 0; i < N; i++) {
  const d = drawDigit(), green = d % 2 === 1;
  count[d]++; if (prev >= 0) pairs[prev * 10 + d]++;
  if (run >= 6) { waits++; if (green) hits++; }
  run = green ? 0 : run + 1; longest = Math.max(longest, run); prev = d;
}
const chi = (a, n) => a.reduce((s, x) => s + (x - n / a.length) ** 2 / (n / a.length), 0);
console.log({ count, digits: chi(count, N).toFixed(2) + ' (95% limit 16.92)', pairs: (chi(pairs, N - 1) - chi(count, N)).toFixed(1) + ' (95% limit 113.1)',
  greenAfterSixMisses: (hits / waits * 100).toFixed(2) + '%', longestRunWithoutGreen: longest });
