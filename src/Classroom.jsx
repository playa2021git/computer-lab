import React, { useState, createContext } from "react";
export const Classroom = createContext({});
// JPEG streams in this specific edition. Validate the whole document before slicing.
const ranges = {
  fugaku: [956587, 32951],
  ios: [5456589, 4594],
  windows: [5461355, 42226],
  android: [5548259, 56577],
  inside: [2008626, 71224],
  mic: [2122982, 13113],
  webcam: [2136267, 20090],
  intel: [2197050, 96388],
  amd: [2293610, 13204],
  sd: [2312273, 35007],
  ram: [2354710, 55267],
  ssd: [2472248, 55672],
  soc: [2760178, 1048626],
  display: [4611395, 74478],
  printer: [4687006, 9494],
  speakers: [4696672, 81179],
  climate: [4865092, 167115],
  blower: [5032379, 46119],
  control: [5078670, 47466],
  apps: [5605983, 33718],
  register: [5640853, 110312],
  registerBoard: [5869015, 50023],
  receipt: [5952288, 103783],
  scale: [6057932, 30377],
  fan: [6112218, 91869],
  lift: [6282782, 22286],
  grill: [6328977, 49854],
  fridge: [6380022, 34977],
};
export function SourcePicker({ loaded, replace }) {
  const [message, set] = useState("");
  async function load(e) {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = "";
    try {
      if (file.size !== 6558746) throw Error();
      const hash = await crypto.subtle.digest(
        "SHA-256",
        await file.arrayBuffer(),
      );
      if (
        Array.from(new Uint8Array(hash), (b) =>
          b.toString(16).padStart(2, "0"),
        ).join("") !==
        "b34e4bca5f52ad0adcae1194512ac47a2a45d539a937a80b1b623f5ca89cb374"
      )
        throw Error();
      replace(
        Object.fromEntries(
          Object.entries(ranges).map(([k, [start, length]]) => [
            k,
            URL.createObjectURL(
              file.slice(start, start + length, "image/jpeg"),
            ),
          ]),
        ),
      );
      set("");
    } catch {
      set(
        "元の「2023コンピュータの仕組み.pdf」を選んでください。再保存したPDFには対応していません。",
      );
    }
  }
  return (
    <div className="pdfPicker">
      <b>授業用の写真</b>
      <p>
        元PDFから{Object.keys(ranges).length}
        点をこのタブだけで読み込みます。共有先には送られません。
      </p>
      {loaded ? (
        <button onClick={() => replace({})}>元PDFの使用を終了</button>
      ) : (
        <label className="referenceFile">
          元PDFを選ぶ
          <input type="file" accept=".pdf" onChange={load} />
        </label>
      )}
      <p role="status">{message}</p>
    </div>
  );
}
