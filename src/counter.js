// Work off the UI thread. Include the time between batches, excluding pauses.
let count = 0,
  remaining = 10000,
  running = false,
  timer,
  last;
// Independent answer key: rows correspond to left operands 1 to 9.
const key = Uint8Array.from(
  { length: 81 },
  (_, i) => 2 + (i % 9) + Math.floor(i / 9),
);
function run() {
  const start = performance.now();
  remaining -= start - last;
  const budget = Math.min(35, remaining);
  while (performance.now() - start < budget) {
    let index = 0;
    for (let a = 1; a <= 9; a++)
      for (let b = 1; b <= 9; b++) if (a + b === key[index++]) count++;
  }
  last = performance.now();
  remaining = Math.max(0, remaining - (last - start));
  postMessage({ count, remaining });
  if (remaining) timer = setTimeout(run, 0);
}
onmessage = ({ data }) => {
  if (data === running) return;
  running = data;
  if (running) {
    last = performance.now();
    run();
  } else clearTimeout(timer);
};
