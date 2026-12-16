import { Classroom } from "./Classroom";
import React from "react";

// Keep each generated sheet intact. Display just the requested square.
const sheets = {
  parts: ["ram", "ssd", "hdd", "sd", "intel", "amd", "soc", "board", "inside"],
  equipment: [
    "webcam",
    "mic",
    "display",
    "speakers",
    "printer",
    "climate",
    "blower",
    "control",
    "apps",
  ],
  store: [
    "register",
    "scanner",
    "registerBoard",
    "receipt",
    "tv",
    "pencils",
    "scale",
    "fan",
    "lift",
  ],
  daily: [
    "grill",
    "fridge",
    "vacuum",
    "dvd",
    "processor",
    "mobile",
    "registerMemory",
    "keys",
    "barcode",
  ],
};
const cells = new Map(
  Object.entries(sheets).flatMap(([name, list]) =>
    list.map((key, i) => [key, { name, i }]),
  ),
);
export function Material({ src, alt = "", className = "", style, ...props }) {
  const local = React.useContext(Classroom)[src];
  if (local)
    return (
      <img
        src={local}
        alt={alt}
        style={style}
        className={
          className +
          " localPhoto " +
          (["inside", "ssd"].includes(src) ? "pdfPhoto" : "")
        }
        {...props}
      />
    );
  const product = {
    ssd: "ssd.png",
    display: "monitor-hero.png",
    apps: "launcher.png",
  }[src];
  if (product)
    return (
      <img
        src={"./lesson/" + product}
        alt={alt}
        style={style}
        className={className}
        {...props}
      />
    );
  const cell = cells.get(src);
  if (!cell)
    return (
      <img src={src} alt={alt} style={style} className={className} {...props} />
    );
  const { name, i } = cell;
  return (
    <span className={"generated " + className} style={style} {...props}>
      <span>
        <img
          src={"./lesson/" + name + ".png"}
          alt={alt}
          draggable="false"
          style={{
            left: -(i % 3) * 100 + "%",
            top: -Math.floor(i / 3) * 100 + "%",
          }}
        />
      </span>
    </span>
  );
}
