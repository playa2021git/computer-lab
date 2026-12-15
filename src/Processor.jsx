import { Material } from "./Material";
import React, { useRef, useState, useEffect } from "react";
import { Range, Tabs, tone } from "./ui";

export function PixelLab() {
  const canvas = useRef(),
    original = useRef(),
    [v, set] = useState(35),
    [ms, time] = useState(null),
    [source, ready] = useState(false);
  function load(e) {
    const ctx = canvas.current.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(e.target, 0, 0, 960, 720);
    original.current = ctx.getImageData(0, 0, 960, 720);
    ready(true);
  }
  useEffect(() => {
    if (!source) return;
    const start = performance.now(),
      ctx = canvas.current.getContext("2d"),
      pixels = ctx.createImageData(960, 720);
    const raw = original.current.data;
    for (let i = 0; i < raw.length; i += 4) {
      for (let c = i; c < i + 3; c++)
        pixels.data[c] = Math.min(255, Math.max(0, raw[c] + v));
      pixels.data[i + 3] = 255;
    }
    ctx.putImageData(pixels, 0, 0);
    time((performance.now() - start).toFixed(1));
  }, [source, v]);
  return (
    <>
      <div className="labPair">
        <div className="pixelFrame">
          <img hidden onLoad={load} src="./photos/desktop.jpg" alt="" />
          <canvas
            ref={canvas}
            width="960"
            height="720"
            aria-label="明るさを変えたパソコンの写真"
          />
          <span>960 × 720</span>
        </div>
        <div>
          赤・緑・青の値を１つずつ計算
          <p>
            例　120 {v >= 0 ? "＋" : "−"} {Math.abs(v)} →{" "}
            <b>{Math.max(0, Math.min(255, 120 + v))}</b>（0〜255）
          </p>
          <h2>
            １枚で <b>2,073,600</b> 個
          </h2>
          960 × 720 画素 × ３色
          <p>
            この端末での処理時間　<b>{ms ?? "…"} ms</b>
          </p>
        </div>
      </div>
      <div className="wrap">
        <Range name="明るさ" min={-150} max={150} v={v} set={set} />
        <button onClick={() => set(0)}>元の写真</button>
      </div>
      <em>
        1 ms
        は千分の1秒。ブラウザでの計算と描画の実測で、端末や負荷で変わります。
      </em>
    </>
  );
}

export function Control({ S, id }) {
  const [tab, select] = useState(id === 702 ? 3 : 0),
    [screen, setScreen] = useState(90),
    [light, setLight] = useState(90),
    [hue, setHue] = useState(185),
    [speed, setSpeed] = useState(360),
    [text, write] = useState("放課後 3:30"),
    [volume, level] = useState(30),
    [hz, pitch] = useState(440),
    [print, send] = useState(false);
  const color = "hsl(" + hue + " 100% 58%)";
  const controls = [
    <>
      <label>
        画面に送る文字
        <input
          value={text}
          maxLength={12}
          onChange={(e) => write(e.target.value)}
        />
      </label>
      <Range name="画面の明るさ" v={screen} set={setScreen} unit="%" />
    </>,
    <>
      <Range name="色相" max={360} v={hue} set={setHue} unit="°" />
      <Range name="LEDの明るさ" v={light} set={setLight} unit="%" />
    </>,
    <>
      <Range name="回転数" max={900} v={speed} set={setSpeed} unit=" rpm" />
      <p>
        １秒間に <b>{(speed / 60).toFixed(1)} 回転</b>
      </p>
    </>,
    <>
      <Range
        name="音の高さ"
        v={hz}
        min={110}
        max={880}
        set={pitch}
        unit=" Hz"
      />
      <Range name="音量" v={volume} set={level} unit="%" />
      <button
        onClick={() => {
          S(true);
          tone(hz, volume);
        }}
      >
        音声ONで鳴らす
      </button>
    </>,
    <>
      <input
        aria-label="印刷する文字"
        value={text}
        maxLength={12}
        onChange={(e) => {
          write(e.target.value);
          send(false);
        }}
      />
      <button onClick={() => send(!print)}>
        {print ? "紙を取る" : "印刷する"}
      </button>
    </>,
  ];
  const tabs = id === 702 ? [3, 4, 0] : [0, 1, 2];
  return (
    <>
      <Tabs
        labels={tabs.map(
          (t) =>
            ["ディスプレイ", "LED", "モーター", "スピーカー", "プリンター"][t],
        )}
        v={tabs.indexOf(tab)}
        set={(i) => select(tabs[i])}
      />
      <div className="labPair">
        <div className="hardware" style={{ "--rgb": color }}>
          {tab < 3 ? (
            <>
              <img
                src="./photos/desktop.jpg"
                alt="モニターと冷却ファンが付いたPC"
              />
              {tab === 0 ? (
                <div
                  className="monitorFace"
                  style={{ filter: "brightness(" + screen + "%)" }}
                >
                  <span>{text}</span>
                </div>
              ) : (
                <div className="caseZoom">
                  <div className="rgbRing" style={{ opacity: light / 100 }} />
                  <div
                    className="rotor"
                    style={{
                      animation: speed
                        ? "spin " + 60 / speed + "s infinite linear"
                        : "none",
                    }}
                  >
                    {Array.from({ length: 9 }, (_, i) => (
                      <i
                        key={i}
                        style={{ transform: "rotate(" + i * 40 + "deg)" }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <Material
                src={tab === 3 ? "speakers" : "printer"}
                alt={tab === 3 ? "スピーカー" : "プリンター"}
              />
              {tab === 4 && print && <div className="printSheet">{text}</div>}
            </>
          )}
        </div>
        <div className="controller">
          <b>{id === 503 ? "CPUから送る指令" : "出力の設定"}</b>
          {controls[tab]}
        </div>
      </div>
      <p>
        {
          [
            "文字や明るさの指令で、表示が変わる。",
            "赤・緑・青の光の強さを変えて色を作る。",
            "モーターが冷却ファンを回す。",
            "振動が速いほど、高い音が出る。",
            "画面の文字が紙に残る。",
          ][tab]
        }
      </p>
      <em>
        {tab === 1 || tab === 2
          ? "右側は冷却ファンの拡大模型。"
          : "出力のシミュレーション。"}
        実際は制御回路などを通して動かす。
      </em>
    </>
  );
}

export function Vending() {
  const [yen, add] = useState(0),
    [sale, sell] = useState(null);
  const done = sale !== null;
  return (
    <div className="labPair vending">
      <div className="machine">
        <div className="shelf">
          {["天然水", "緑茶", "ソーダ"].map((label, i) => {
            const price = [100, 150, 180][i],
              can = yen >= price && !done;
            return (
              <div key={label}>
                <div className={"drink can" + i}>{label}</div>
                <button
                  className={can ? "litPrice" : ""}
                  disabled={!can}
                  aria-label={label + price + "円"}
                  onClick={() => sell({ label, i, change: yen - price })}
                >
                  {price}円
                </button>
              </div>
            );
          })}
        </div>
        <div className="balance">{done ? "おつり " + sale.change : yen} 円</div>
        <div className="tray">
          {done && <div className={"drink can" + sale.i}>{sale.label}</div>}
        </div>
      </div>
      <div>
        <b>① 入力　硬貨を入れる</b>
        <div className="wrap">
          {[10, 50, 100].map((num) => (
            <button
              key={num}
              disabled={done || yen >= 500}
              onClick={() => add(yen + num)}
            >
              {num}円
            </button>
          ))}
        </div>
        <b>② 演算　値段と比べる</b>
        <p>
          緑茶なら　{yen}円 {yen >= 150 ? "≧" : "＜"} 150円
        </p>
        <b>③ 制御　{done ? "商品を出す" : "買えるボタンを光らせる"}</b>
        <p aria-live="polite">
          {done
            ? sale.label + "が出た！ おつりは" + sale.change + "円"
            : yen < 100
              ? "まず100円入れてみよう。"
              : "光ったボタンを押してみよう。"}
        </p>
        <button
          onClick={() => {
            sell(null);
            add(0);
          }}
        >
          {done ? "もう一度" : "返金"}
        </button>
      </div>
    </div>
  );
}
