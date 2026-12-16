import { Material } from "./Material";
import React, { useEffect, useRef } from "react";
import { Calculator, Clock, Music } from "lucide-react";
const icons = { 30: Calculator, 31: Clock, 32: Music };
const photos = {
  0: "../photos/laptop.jpg",
  1: "display",
  3: "../photos/iphone.jpg",
  4: "../photos/watch.jpg",
  5: "../photos/game.jpg",
  7: "../photos/super.jpg",
  8: "intel",
  9: "board",
  11: "webcam",
  12: "mic",
  13: "mcp9808.jpg",
  17: "keyboard.jpg",
  18: "../photos/mouse.jpg",
  19: "speakers",
  20: "printer",
  21: "ram",
  25: "fan",
  33: "fridge",
  36: "lift",
  37: "scale",
  38: "vacuum",
  39: "climate",
  40: "tv",
  41: "pencils",
  42: "grill",
  43: "barcode",
  47: "apps",
  51: "android.svg",
};
export function Pic({ i, size = 6 }) {
  const file = photos[i];
  if (file)
    return (
      <Material
        className="partPhoto"
        style={{ width: size * 1.32 + "em", height: size + "em" }}
        src={file.includes(".") ? "./lesson/" + file : file}
      />
    );
  let Icon = icons[i];
  return (
    <Icon
      className="pic"
      style={{ width: size + "em", height: size + "em" }}
      strokeWidth={1.1}
    />
  );
}
export function Tabs({ labels, v, set }) {
  return (
    <div className="wrap tabs">
      {labels.map((x, i) => (
        <button
          key={i}
          aria-pressed={v === i}
          className={v === i ? "active" : ""}
          onClick={() => set(i)}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
export function Range({ name, v, set, max = 100, min = 0, unit = "" }) {
  return (
    <label>
      {name}
      <input
        aria-label={name}
        type="range"
        min={min}
        max={max}
        value={v}
        onChange={(e) => set(+e.target.value)}
      />
      <b>
        {v}
        {unit}
      </b>
    </label>
  );
}
export function useTick(fn, ms) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    if (!ms) return;
    const t = setInterval(() => {
      if (!document.hidden) ref.current();
    }, ms);
    return () => clearInterval(t);
  }, [ms]);
}
export function Reveal({ steps, n, N, label = "次のステップ" }) {
  return (
    <>
      <div className="stack">
        {steps.slice(0, n).map((x, i) => (
          <div className="appear" key={i}>
            {x}
          </div>
        ))}
      </div>
      {n < steps.length && (
        <button className="primary" onClick={() => N(n + 1)}>
          {label}
        </button>
      )}
    </>
  );
}
export function tone(hz = 440, volume = 30) {
  const a = new AudioContext(),
    o = a.createOscillator(),
    g = a.createGain();
  o.frequency.value = hz;
  g.gain.value = volume / 800;
  o.connect(g).connect(a.destination);
  o.start();
  o.stop(a.currentTime + 0.35);
  o.onended = () => a.close();
}
