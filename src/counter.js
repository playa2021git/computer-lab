// Work off the UI thread. Include the time between batches, excluding pauses.
let count = 0,
  checksum = 0,
  remaining = 10000,
  running = false,
  timer,
  last;
function run() {
  const start = performance.now();
  remaining -= start - last;
  do {
    for (let i = 0; i < 81; i++)
      checksum += 1 + (i % 9) + (1 + Math.floor(i / 9));
    count += 81;
  } while (performance.now() - start < Math.min(35, remaining));
  last = performance.now();
  remaining = Math.max(0, remaining - (last - start));
  postMessage({ count, remaining, checksum });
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
