import Art from "./Art";
import React, { useEffect, useRef, useState } from "react";
import {
  Laptop,
  Monitor,
  Tablet,
  Smartphone,
  Watch,
  Gamepad2,
  Glasses,
  Server,
  Cpu,
  CircuitBoard,
  ServerCog,
  Camera,
  Mic,
  Thermometer,
  Sun,
  MoveHorizontal,
  Axis3D,
  Keyboard,
  Mouse,
  Speaker,
  Printer,
  MemoryStick,
  HardDrive,
  Usb,
  CardSim,
  Fan,
  Lightbulb,
  RotateCw,
  Vibrate,
  Box,
  Calculator,
  Clock,
  Music,
  Refrigerator,
  WashingMachine,
  CookingPot,
  ArrowUpDown,
  Scale,
  Bot,
  AirVent,
  Tv,
  Pencil,
  Flame,
  ScanBarcode,
  File,
  Database,
  AppWindow,
  Layers,
  BookOpen,
  User,
  ClipboardPen,
} from "lucide-react";
const icons = [
  Laptop,
  Monitor,
  Tablet,
  Smartphone,
  Watch,
  Gamepad2,
  Glasses,
  Server,
  Cpu,
  CircuitBoard,
  ServerCog,
  Camera,
  Mic,
  Thermometer,
  Sun,
  MoveHorizontal,
  Axis3D,
  Keyboard,
  Mouse,
  Speaker,
  Printer,
  MemoryStick,
  HardDrive,
  Usb,
  CardSim,
  Fan,
  Lightbulb,
  RotateCw,
  Vibrate,
  Box,
  Calculator,
  Clock,
  Music,
  Refrigerator,
  WashingMachine,
  CookingPot,
  ArrowUpDown,
  Scale,
  Bot,
  AirVent,
  Tv,
  Pencil,
  Flame,
  ScanBarcode,
  File,
  Database,
  AppWindow,
  Layers,
  BookOpen,
  User,
  ClipboardPen,
];
export function Pic({ i, size = 6 }) {
  if (i < 8 || i === 10) return <Art i={i} size={size} />;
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
export function Gallery({ items }) {
  const [k, K] = useState(-1);
  return (
    <>
      <div className="wrap gallery">
        {items.map(([i, x], j) => (
          <button
            className={j === k ? "active" : ""}
            style={{ animationDelay: j * 0.09 + "s" }}
            key={x}
            onClick={() => K(j)}
          >
            <Pic i={i} size={items.length < 4 ? 7 : 4} />
            {x}
          </button>
        ))}
      </div>
      <h2 key={k} className="appear">
        {items[k]?.[2] || "機器を選んで働きを調べよう"}
      </h2>
      <button onClick={() => K((k + 1) % items.length)}>次の機器 →</button>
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
