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
          写真の小さな点（画素）ごとに、赤・緑・青の値を変える。
          <p>
            例　120 {v >= 0 ? "＋" : "−"} {Math.abs(v)} ＝ <b>{120 + v}</b>
            {120 + v < 0 ? " → 0にする" : 120 + v > 255 ? " → 255にする" : ""}
          </p>
          <h2>
            色の値を <b>2,073,600個</b> 調整
          </h2>
          横960 × 縦720 × 3色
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
        色の値は0〜255の範囲に収めます。1
        msは1000分の1秒。処理時間には描画も含みます。
      </em>
    </>
  );
}

export function Control({ S, id }) {
  const [tab, select] = useState(id === 702 ? 3 : id === 704 ? 4 : 0),
    [screen, setScreen] = useState(90),
    [light, setLight] = useState(90),
    [hue, setHue] = useState(185),
    [speed, setSpeed] = useState(360),
    [text, write] = useState("放課後 3:30"),
    [volume, level] = useState(30),
    [hz, pitch] = useState(440),
    [print, send] = useState(false);
  const [zoom, setZoom] = useState(true);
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
        毎秒約 <b>{Number((speed / 60).toFixed(1))}回転</b>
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
        音を鳴らす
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
  const tabs = [0, 1, 2];
  return (
    <>
      {id === 503 && (
        <Tabs
          labels={tabs.map(
            (t) =>
              ["ディスプレイ", "LED", "モーター", "スピーカー", "プリンター"][
                t
              ],
          )}
          v={tabs.indexOf(tab)}
          set={(i) => select(tabs[i])}
        />
      )}
      <div className="labPair">
        <div className="hardware" style={{ "--rgb": color }}>
          {tab < 3 ? (
            <div className={"pcView" + (tab && zoom ? " closeUp" : "")}>
              <img
                src="./photos/desktop.jpg"
                alt="モニターと冷却ファンが付いたPC"
              />
              <>
                <div
                  className="monitorFace"
                  style={{ filter: "brightness(" + screen + "%)" }}
                >
                  <span>{text}</span>
                </div>
                <div className="caseFan">
                  <div className="rgbRing" style={{ opacity: light / 100 }} />
                  <div
                    className="rotor"
                    style={{
                      animation: speed
                        ? "spin " + 600 / speed + "s infinite linear"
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
              </>
            </div>
          ) : (
            <>
              <Material
                src={tab === 3 ? "speakers" : "printer"}
                alt={tab === 3 ? "スピーカー" : "プリンター"}
              />
              {tab === 4 && print && <div className="printSheet">{text}</div>}
            </>
          )}
          {(tab === 1 || tab === 2) && (
            <button className="zoomPC" onClick={() => setZoom(!zoom)}>
              {zoom ? "全体を見る" : "本体を拡大"}
            </button>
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
            "文字を入力したり、画面の明るさを変えたりしてみよう。",
            "赤・緑・青の光の強さを変えて色を作る。",
            "モーターが冷却ファンを回す。羽根の動きは実際の10分の1の速さで表示。",
            "振動が速いほど、高い音が出る。",
            "画面の文字が紙に残る。",
          ][tab]
        }
      </p>
      <em>
        {tab === 1 || tab === 2
          ? "本体の冷却ファンを操作しています。"
          : "出力のしくみを体験できます。"}
        制御回路がCPUの指示を受けて働きます。
      </em>
    </>
  );
}

export function Vending() {
  const [yen, add] = useState(0),
    [sale, sell] = useState(null);
  const done = sale !== null;
  const products = [
    ["天然水", 100],
    ["緑茶", 150],
    ["ソーダ", 180],
  ];
  const available = products.filter(([, price]) => yen >= price);
  const next = products[available.length];
  return (
    <div className="labPair vending">
      <div className="machine">
        <div className="shelf">
          {products.map(([label, price], i) => {
            const can = yen >= price && !done;
            return (
              <div key={label}>
                <div className={"drink can" + i}>{label}</div>
                <button
                  className={can ? "litPrice" : ""}
                  disabled={!can}
                  aria-label={label + price + "円"}
                  onClick={() => sell({ label, i, price, change: yen - price })}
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
        <b>② 演算　{done ? "おつりを計算する" : "入れた金額と値段を比べる"}</b>
        <p>
          {done
            ? yen + "円 − " + sale.price + "円 ＝ " + sale.change + "円"
            : next
              ? next[0] + "を買うには、あと" + (next[1] - yen) + "円。"
              : "どの商品も買える金額だね。"}
        </p>
        <b>③ 制御　{done ? "商品を出す" : "買える商品のボタンを光らせる"}</b>
        <p aria-live="polite">
          {done
            ? sale.label + "が出た！ おつりは" + sale.change + "円"
            : !available.length
              ? yen
                ? "まだボタンは光らないね。"
                : "まず100円入れてみよう。"
              : "光ったボタンを押してみよう。"}
        </p>
        <button
          onClick={() => {
            sell(null);
            add(0);
          }}
        >
          {done ? "もう一度" : "お金を戻す"}
        </button>
      </div>
    </div>
  );
}
