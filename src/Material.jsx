import { Classroom } from "./Classroom";
import React from "react";

// Keep each generated sheet intact. Display just the requested square.
// Display the product area only. Coordinates are percentages of the source sheet.
const frames = {
  // The display and chassis belong to the same opened phone in parts.png.
  phoneFace: ["parts", 69.4, 69.4, 12.8, 27.9],
  phoneBody: ["parts", 83.3, 68.9, 13.9, 28.6],
  laptop: ["computers", 0, 3, 50, 44],
  mouse: ["computers", 1, 57, 48, 38],
  console: ["computers", 50, 62, 50, 26],
  tablet: ["portable", 1, 2, 49, 44],
  watch: ["portable", 55, 0, 43, 47.8],
  handset: ["portable", 13, 47.8, 26, 52.2],
  analog: ["portable", 51, 48, 47, 52],
};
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
  if (src === "fugaku" || src === "keyboard")
    return (
      <img
        src={
          src === "keyboard" ? "./lesson/blank-keys.png" : "./lesson/fugaku.png"
        }
        className={"aiScene " + className}
        alt={alt}
        style={style}
        {...props}
      />
    );
  if (frames[src]) {
    const [sheet, x, y, w, h] = frames[src];
    return (
      <span
        className={"cutout " + className}
        data-product={src}
        style={style}
        {...props}
      >
        <span
          style={{
            width: "min(100cqw, " + (100 * w) / h + "cqh)",
            aspectRatio: w + "/" + h,
          }}
        >
          <img
            src={"./lesson/" + sheet + ".png"}
            alt={alt}
            draggable={false}
            style={{
              width: 10000 / w + "%",
              height: 10000 / h + "%",
              left: (-100 * x) / w + "%",
              top: (-100 * y) / h + "%",
            }}
          />
        </span>
      </span>
    );
  }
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
