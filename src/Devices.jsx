import React, { useState } from "react";
import { Range, Tabs, Pic, useTick, tone } from "./ui";
const parts = [
  "ディスプレイ",
  "タッチセンサ",
  "カメラ",
  "マイク",
  "スピーカー",
  "振動モーター",
  "基板",
  "SoC",
  "RAM",
  "フラッシュメモリ",
  "バッテリー",
];
const roles = [
  "画像を表示",
  "指の位置を検出",
  "光を画像に変換",
  "音を取り込む",
  "音を出す",
  "振動で知らせる",
  "部品を接続",
  "CPUなどを集め、情報を処理",
  "作業中のデータを保持",
  "電源を切ってもデータを保持",
  "電力を供給",
];
function Inside() {
  const [v, V] = useState(80),
    [d, D] = useState(0),
    [k, K] = useState(7);
  const spec = [
    [0, 0, 140, 280, -308],
    [0, 0, 140, 280, -155],
    [9, 10, 48, 48, 167],
    [12, 253, 20, 15, 150],
    [42, 253, 80, 16, 180],
    [12, 208, 32, 32, 150],
    [6, 6, 128, 112, 0],
    [68, 16, 54, 48, 166],
    [68, 75, 54, 26, 170],
    [12, 69, 45, 34, 148],
    [48, 125, 80, 119, 170],
  ];
  return (
    <div className="wrap">
      <svg className="inside" viewBox="-322 -32 673 350">
        <defs>
          <linearGradient id="glass" x2="85%" y2="70%">
            <stop stopColor="#0ff" />
            <stop offset=".46" stopColor="#164fc1" />
            <stop offset="1" stopColor="#9919cf" />
          </linearGradient>
          <pattern
            id="pcb"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <path stroke="#4acebd" fill="none" d="M0 0v5l7 7v2M4 0l10 10" />
          </pattern>
        </defs>
        <rect
          width="140"
          height="280"
          fill="#152135"
          stroke="#a5cbea"
          strokeWidth="4"
          rx="18"
        />
        {[6, 10, 2, 3, 4, 5, 7, 8, 9, 1, 0].map((i) => {
          const [x, y, w, h, z] = spec[i];
          return (
            <g
              key={i}
              className="part"
              onClick={() => K(i)}
              transform={
                "translate(" +
                (x + (z * d) / 100) +
                " " +
                (y +
                  (i === 2 ? -1 : i === 6 || i === 10 ? 0 : i === 8 ? 1 : 0) *
                    d *
                    0.12) +
                ")"
              }
              style={{
                clipPath:
                  i < 2
                    ? "inset(0 " + v * (1 - d / 100) + "% 0 0) fill-box"
                    : undefined,
              }}
            >
              <rect
                width={w}
                height={h}
                rx={i < 2 ? 16 : 5}
                fill={
                  [
                    "url(#glass)",
                    "#58edff77",
                    "#080e18",
                    "#50647b",
                    "#111",
                    "#687789",
                    "#095045",
                    "#243043",
                    "#152033",
                    "#11192a",
                    "#38495c",
                  ][i]
                }
                stroke={k === i ? "#ffcb42" : "#93cbee"}
                strokeWidth={k === i ? 3 : 1}
              />
              {i === 6 && <rect width={w} height={h} fill="url(#pcb)" />}
              {i === 2 &&
                [14, 34].map((c) => (
                  <circle
                    key={c}
                    cx={c}
                    cy={c}
                    r="10"
                    fill="#233159"
                    stroke="#6cbfff"
                    strokeWidth="3"
                  />
                ))}
              {i === 0 && (
                <>
                  <rect x="48" y="6" width="44" height="8" rx="5" />
                  <text x="34" y="71" fill="white" fontSize="27">
                    10:08
                  </text>
                </>
              )}
              {i === 5 && <circle cx="16" cy="16" r="12" stroke="white" />}
              <text
                x={w / 2}
                y={h / 2 + 4}
                textAnchor="middle"
                fill="white"
                fontSize="10"
              >
                {
                  [
                    "",
                    "",
                    "",
                    "••",
                    "••••••••••",
                    "M",
                    "",
                    "SoC",
                    "RAM",
                    "Flash",
                    "+  ▰  −",
                  ][i]
                }
              </text>
            </g>
          );
        })}
      </svg>
      <div className="stack compact">
        <b>学習用模式図</b>
        <Range
          name="外観 → 内部"
          v={v}
          set={(z) => {
            V(z);
            D(0);
          }}
          unit="%"
        />
        <Range name="分解" v={d} set={D} unit="%" />
        <Tabs
          labels={parts}
          v={k}
          set={(i) => {
            K(i);
            V(i < 2 ? 0 : 100);
            D(i === 0 ? 0 : 100);
          }}
        />
        <p>
          {parts[k]}　{roles[k]}
        </p>
      </div>
    </div>
  );
}
const nodes = ["入力装置", "中央処理装置", "記憶装置", "出力装置"];
export function Flow({ step = 4, focus = -1 }) {
  return (
    <div className="flow">
      {nodes.slice(0, step).map((x, i) => (
        <div
          key={i}
          className={"node appear " + (focus === i ? "lit" : "")}
          style={{ color: ["#489dff", "#ff9b39", "#be81ff", "#31d891"][i] }}
        >
          <Pic i={[17, 8, 21, 1][i]} size={3} />
          <p>{x}</p>
        </div>
      ))}
      {step >= 4 && (
        <>
          <div className="wire" /> <div className="wire back" />
          <svg
            className="routes"
            viewBox="0 0 432 105"
            preserveAspectRatio="none"
          >
            <path className="dataRoute" d="M159 17V4H387V17" />
            <path
              className="command"
              d="M159 80V98H45V80M159 98H387V80M273 98V80"
            />
          </svg>
          <div className="control">制御の指令</div>
        </>
      )}
    </div>
  );
}
function Calc({ send }) {
  const [a, A] = useState(12),
    [b, B] = useState(35),
    [op, O] = useState(0),
    [r, R] = useState(null);
  return (
    <>
      <form
        className="wrap"
        onChange={() => R(null)}
        onSubmit={(e) => {
          e.preventDefault();
          let z = [+a + +b, a - b, a * b, +b ? a / b : "0では割れません"][op];
          if (send) send(z);
          else R(z);
        }}
      >
        <input
          aria-label="左の数"
          type="number"
          required
          value={a}
          onChange={(e) => A(e.target.value)}
        />
        <select aria-label="演算" onChange={(e) => O(+e.target.value)}>
          {[..."＋−×÷"].map((s, i) => (
            <option key={s} value={i}>
              {s}
            </option>
          ))}
        </select>
        <input
          type="number"
          required
          aria-label="右の数"
          value={b}
          onChange={(e) => B(e.target.value)}
        />
        <button className="primary">＝</button>
      </form>
      <b>{r}</b>
    </>
  );
}
function Phone({ pause, sound, S }) {
  const [a, A] = useState(0),
    [v, V] = useState(0),
    [time, T] = useState(new Date()),
    [playing, Play] = useState(false);
  useTick(
    () => {
      tone([262, 330, 392, 523, 392, 330][v % 6]);
      V(v + 1);
    },
    playing && !pause && sound ? 420 : null,
  );
  useTick(() => T(new Date()), a === 3 && !pause ? 1000 : null);
  return (
    <>
      <Tabs
        labels={["電卓", "カメラ", "ゲーム", "時計", "音楽"]}
        v={a}
        set={(i) => {
          A(i);
          V(0);
          Play(false);
        }}
      />
      <div className="phone stack">
        <Pic i={[30, 11, 5, 31, 32][a]} size={3} />
        {
          [
            <Calc />,
            <button onClick={() => V(v + 1)}>
              撮影 {v} 枚 <Pic i={0} size={2} />
              {v > 0 && (
                <span key={v} className="appear">
                  → 画像 {v}
                </span>
              )}
            </button>,
            <button
              style={{ transform: "translateX(" + ((v % 3) - 1) * 3 + "em)" }}
              onClick={() => V(v + 1)}
            >
              的　{v} 点
            </button>,
            <h2>{time.toLocaleTimeString()}</h2>,
            <button
              onClick={() => {
                S(true);
                Play(!playing || !sound);
              }}
            >
              ♪ {sound ? (playing ? "停止" : "再生") : "音声ONで再生"}　{v}
            </button>,
          ][a]
        }
      </div>
      同じ機械でも、アプリで働きが変わる。
    </>
  );
}
const outputs = [
  "ディスプレイ",
  "スピーカー",
  "LED",
  "モーター",
  "サーボモーター",
  "振動モーター",
  "プリンタ",
  "3Dプリンタ",
];
function Output({ id, sound, S }) {
  const [a, A] = useState(0),
    [v, V] = useState(40),
    [h, H] = useState(50),
    [t, T] = useState("こんにちは"),
    [n, N] = useState(0);
  return (
    <>
      <Tabs
        labels={outputs.slice(0, id === 503 ? 4 : 8)}
        v={a}
        set={(j) => {
          A(j);
          N(0);
        }}
      />
      <div className="wrap">
        {id === 503 && (
          <>
            <Pic i={8} />
            <div className="wire" />
          </>
        )}
        <div key={a + "-" + n} className="pad out appear">
          <div
            style={{
              color: a === 2 ? "hsl(" + h * 3.6 + " 100% 60%)" : undefined,
              opacity: a === 2 ? v / 100 : 1,
              transform: a === 4 ? "rotate(" + v * 1.8 + "deg)" : undefined,
              animation:
                a === 3 && v
                  ? "spin " + 30 / v + "s infinite linear"
                  : a === 5
                    ? "shake .11s infinite alternate"
                    : undefined,
              "--dist": v * 0.1 + "px",
            }}
          >
            <Pic i={[1, 19, 26, 25, 27, 28, 20, 29][a]} />
          </div>
          {a === 0 && <b>{t}</b>}
          {a === 6 && n > 0 && <div className="print">{t}</div>}
          {a === 7 && n > 0 && <div className="print layers" />}
        </div>
      </div>
      {a === 0 || a === 6 ? (
        <input
          aria-label="表示する文字"
          value={t}
          maxLength={12}
          onChange={(e) => {
            T(e.target.value);
            N(0);
          }}
        />
      ) : (
        a < 6 && (
          <Range
            name={["", "音量", "明るさ", "速さ", "角度", "強さ"][a]}
            v={a === 4 ? Math.round(v * 1.8) : v}
            set={(z) => V(a === 4 ? z / 1.8 : z)}
            max={a === 4 ? 180 : 100}
            unit={a === 4 ? "°" : "%"}
          />
        )
      )}
      {(a === 1 || a === 2) && (
        <Range name={a === 1 ? "音の高さ" : "色相"} v={h} set={H} />
      )}
      <button
        onClick={() => {
          N(n + 1);
          if (a === 1) {
            S(true);
            tone(150 + h * 8, v);
          }
        }}
      >
        {a === 1 && !sound
          ? "音声ONで鳴らす"
          : a === 6
            ? "印刷"
            : a === 7
              ? "造形"
              : "指令を送る"}
      </button>
    </>
  );
}
export default function Devices(p) {
  const { id, n, N, pause } = p,
    [speed, V] = useState(id === 504 ? 10 : 2),
    [r, R] = useState(null),
    [auto, A] = useState(false),
    [mode, M] = useState(0);
  const cam = id === 903,
    calc = id === 303,
    slow = id === 504;
  useTick(
    () => {
      if (n >= 5) A(false);
      else N(n + 1);
    },
    auto && !pause ? 2000 / speed : null,
  );
  if (id === 203) return <Inside />;
  if (id === 202) return <Phone {...p} />;
  if (id === 503 || id === 702) return <Output {...p} />;
  if (cam)
    return (
      <>
        <div className="wrap">
          {[11, 47, 3].map((i, j) => (
            <React.Fragment key={i}>
              {j > 0 && <div className={"wire " + (n >= 3 ? "rev" : "")} />}
              <button
                className={[0, 0, 1, 2, 1, 0][n] === j ? "active" : ""}
                onClick={() => {
                  N(1);
                  A(true);
                }}
              >
                <Pic i={i} size={4} />
                {["カメラアプリ", "OS", "撮像部"][j]}
              </button>
            </React.Fragment>
          ))}
        </div>
        <h2>
          {
            [
              "カメラを押そう",
              "アプリが撮影を依頼",
              "OSが機器に指令",
              "光を画像に変換",
              "OSを通して画像が戻る",
              "アプリに画像を表示",
            ][Math.min(n, 5)]
          }
        </h2>
        {n >= 5 && <Pic i={0} size={4} />}
        <button
          onClick={() => {
            A(false);
            N((n + 1) % 6);
          }}
          data-step="true"
        >
          1ステップ
        </button>
      </>
    );
  return (
    <>
      {calc && (
        <Calc
          send={(z) => {
            R(z);
            N(1);
            A(true);
          }}
        />
      )}
      <Flow
        step={id === 301 ? n : 4}
        focus={id === 302 ? mode : [-1, 0, 2, 1, 1, 3][n]}
      />
      {id === 301 ? (
        n < 4 ? (
          <button onClick={() => N(n + 1)}>装置を追加</button>
        ) : (
          <p>CPUの演算と制御を分けると、全部で5つの機能。</p>
        )
      ) : id === 302 ? (
        <>
          <Tabs labels={nodes} v={mode} set={M} />
          <p>
            {
              [
                "データを送る",
                "計算し、指令を出す",
                "データを読み書きする ↔",
                "結果を伝える",
              ][mode]
            }
            　｜　実線はデータ、破線は指令
          </p>
        </>
      ) : (
        <>
          <h2>
            {
              [
                "処理を始めよう",
                "① 入力を取り込む",
                "② 記憶装置に置く",
                "③ CPUで演算",
                "④ 出力を指示",
                "⑤ 結果を表示　" + (slow ? "完了" : (r ?? "")),
              ][Math.min(5, n)]
            }
          </h2>
          <div className="wrap">
            <Range
              name="表示速度"
              min={1}
              max={20}
              v={speed}
              set={V}
              unit="倍"
            />
            <button
              disabled={calc && r === null}
              onClick={() => {
                N(1);
                A(true);
              }}
            >
              再生
            </button>
            <button
              disabled={calc && r === null}
              onClick={() => {
                A(false);
                N((n % 5) + 1);
              }}
              data-step="true"
            >
              1ステップ
            </button>
          </div>
          <em>学習用の簡易モデル。実際のCPU性能は変わりません。</em>
        </>
      )}
    </>
  );
}
