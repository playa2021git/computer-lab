import { Room } from "./Art";
import React, { useState } from "react";
import { Gallery, Range, Reveal, Tabs, Pic, useTick, tone } from "./ui";
import Chip from "./Chip";
import Devices from "./Devices";
import Systems from "./Systems";
const products = [
  [0, "ノートパソコン", "持ち運んで文書や資料を作る"],
  [1, "デスクトップPC", "机の上で映像を編集する"],
  [2, "タブレット", "ペンや指で絵を描く"],
  [3, "スマートフォン", "電話をしたり地図で道を探したりする"],
  [4, "スマートウォッチ", "腕に着けて歩数を記録する"],
  [5, "ゲーム機", "操作に合わせて映像や音を変える"],
  [6, "スマートグラス", "視界に道案内を重ねる"],
  [7, "スーパーコンピュータ", "富岳などで天気や災害をシミュレーションする"],
];
const sensors = [
  [13, "温度", "熱さや冷たさを調べ、冷房を調整"],
  [14, "照度", "周囲の明るさで画面を調光"],
  [15, "距離", "障害物までの距離を測って停止"],
  [16, "加速度", "重力による成分から傾きを検出"],
  [12, "マイク", "声を電気信号に変えて録音"],
  [11, "カメラ", "光を取り込んで撮影"],
];
export default function Lab(p) {
  const { id, n, N, pause, next } = p,
    [a, A] = useState(0),
    [b, B] = useState(0),
    [v, V] = useState(50),
    [text, T] = useState(""),
    [x, X] = useState(id === 502 ? [15, 20] : [0, 0]);
  const reveal = (steps, label) => <Reveal {...{ steps, n, N, label }} />;
  const gallery = (items) => <Gallery items={items} />;
  const mark = (t) => <b className={n ? "mark" : ""}>{t}</b>;
  switch (id) {
    case 102:
      return (
        <>
          <h2>
            コンピュータの{mark("しくみ")}と、
            <br />
            私たちの{mark("生活との関わり")}を考えよう。
          </h2>
          {!n && <button onClick={() => N(1)}>大切な言葉を強調</button>}
        </>
      );
    case 103:
    case 104:
    case 105:
      return gallery(
        products.slice(
          ...[
            [0, 2],
            [2, 5],
            [5, 8],
          ][id - 103],
        ),
      );
    case 106: {
      const [i, t] = [
        [8, "半導体チップ"],
        [4, "スマートウォッチ"],
        [9, "micro:bit"],
        products[3],
        products[0],
        products[1],
        [10, "サーバーラック"],
        products[7],
      ][a];
      return (
        <>
          <div key={a} className="appear">
            <Pic i={i} size={3 + a * 0.67} />
          </div>
          <h2>{t}</h2>
          <Range name="尺度" v={a + 1} set={(z) => A(z - 1)} min={1} max={8} />
          <p>小型 → 大型のイメージ（実寸比ではなく、機種によって前後します）</p>
        </>
      );
    }
    case 107:
      return <Race pause={pause} />;
    case 108:
      return (
        <>
          <div className="wrap">
            {[0, 4, 3, 5, 7].map((i) => (
              <div className={i === 3 && n ? "zoom" : ""} key={i}>
                <Pic i={i} />
              </div>
            ))}
          </div>
          {reveal(
            [
              "どれも情報を取り込み、処理して結果を出す。",
              "スマートフォンの中を見てみよう。",
            ],
            "共通点を表示",
          )}
          {n >= 2 && (
            <button onClick={next}>ハードウェアとソフトウェアへ →</button>
          )}
        </>
      );
    case 201:
      return (
        <>
          <div className="wrap">
            <h2>{mark("ハードウェア")}</h2>＋<h2>{mark("ソフトウェア")}</h2>
          </div>
          {reveal([
            "ハードウェアは、手で触れられる機械部分。",
            "ソフトウェアは、機械を動かすプログラムなど。",
          ])}
        </>
      );
    case 204:
      return (
        <>
          <div className="wrap">
            {a !== 1 && <Pic i={3} />} {a !== 0 && <Pic i={30} />}
          </div>
          <Tabs
            labels={["機械だけ", "プログラムだけ", "両方を連携"]}
            v={a}
            set={A}
          />
          <h2>
            {
              [
                "命令がないので計算は始まらない",
                "実行する機械がない",
                "電卓が動く！　12 ＋ 35 ＝ 47",
              ][a]
            }
          </h2>
        </>
      );
    case 401:
    case 701:
      return (
        <>
          <h2>
            {id === 401
              ? "コンピュータにデータや指令を送り込む装置"
              : "コンピュータの処理結果を外部に伝える装置"}
          </h2>
          <div className="wrap">
            {id === 701 && (
              <>
                <Pic i={8} />
                <div className="wire" />
              </>
            )}
            {(id === 401
              ? [
                  [17, "キーボード"],
                  [18, "マウス"],
                  [11, "カメラ"],
                  [12, "マイク"],
                ]
              : [
                  [1, "ディスプレイ"],
                  [20, "プリンタ"],
                  [19, "スピーカー"],
                ]
            ).map(([i, t]) => (
              <div key={i}>
                <Pic i={i} size={4} />
                <p>{t}</p>
              </div>
            ))}
            {id === 401 && (
              <>
                <div className="wire" />
                <Pic i={8} />
              </>
            )}
          </div>
        </>
      );
    case 402: {
      function pos(e) {
        let r = e.currentTarget.getBoundingClientRect();
        X([Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)]);
      }
      return (
        <>
          <h2>{text || "キーを押そう"}</h2>
          <Tabs
            labels={[..."ABCDE", "消去"]}
            set={(i) => T(i === 5 ? "" : (text + "ABCDE"[i]).slice(-16))}
          />
          <div
            className="pad"
            onPointerMove={pos}
            onPointerDown={(e) => {
              pos(e);
              N(n + 1);
            }}
          >
            マウスを動かす・タッチする
            {n > 0 && (
              <div key={n} className="ring" style={{ left: x[0], top: x[1] }} />
            )}
          </div>
          X = {x[0]}　Y = {x[1]} px
        </>
      );
    }
    case 403:
      return gallery(sensors);
    case 404:
      return (
        <>
          <Tabs
            labels={sensors.map((r) => r[1])}
            set={(i) => {
              A(i);
              V(50);
              B(0);
            }}
            v={a}
          />
          <div
            className="pad"
            style={{
              background: a === 1 ? "hsl(210 85% " + v + "%)" : undefined,
            }}
          >
            {a === 0 ? (
              <>
                <meter min="0" max="100" value={v} />
                <Pic i={13} />
              </>
            ) : a === 1 ? (
              <Pic i={14} />
            ) : a === 2 ? (
              <>
                <Pic i={15} size={2} />
                <input
                  className="drag"
                  type="range"
                  aria-label="障害物"
                  value={v}
                  onChange={(e) => V(+e.target.value)}
                />
              </>
            ) : a === 3 ? (
              <div style={{ transform: "rotate(" + (v - 90) + "deg)" }}>
                <Pic i={3} />
              </div>
            ) : a === 4 ? (
              <svg viewBox="0 0 400 100">
                <polyline
                  fill="none"
                  stroke="var(--a)"
                  strokeWidth="2"
                  points={Array.from(
                    { length: 400 },
                    (_, j) =>
                      j + "," + (50 + 35 * Math.sin(j * (b + 1) * 0.08)),
                  ).join(" ")}
                />
              </svg>
            ) : (
              <>
                <Pic i={0} />
                {b > 0 && (
                  <div className="appear" key={b}>
                    → 画像 {b}
                    <Pic i={0} size={3} />
                  </div>
                )}
              </>
            )}
          </div>
          {a < 4 ? (
            <Range
              name={sensors[a][1]}
              v={v}
              set={V}
              max={[50, 1000, 100, 180][a]}
              unit={["℃", " lx", " cm", "°"][a]}
            />
          ) : a === 4 ? (
            <Tabs labels={["低い音", "中くらい", "高い音"]} v={b} set={B} />
          ) : (
            <button onClick={() => B(b + 1)}>撮影</button>
          )}
          {a === 3 && (
            <p>
              基準 90°　X {Math.sin(((v - 90) * Math.PI) / 180).toFixed(2)}　Y{" "}
              {Math.cos(((v - 90) * Math.PI) / 180).toFixed(2)}　Z 0 g
            </p>
          )}
          <em>学習用の仮想センサ・仮想値</em>
        </>
      );
    case 405:
    case 703:
      return (
        <>
          <Pic i={id === 405 ? 13 : 3} />
          {reveal(
            id === 405
              ? [
                  "人の操作だけでなく、温度・明るさ・距離も入力。",
                  "音や画像もデータとして取り込める。",
                ]
              : [
                  "表示する画面は出力装置。",
                  "触れた位置を検出するセンサは入力装置。",
                ],
            "答えを見る",
          )}
        </>
      );
    case 501:
      return (
        <>
          <div className="cpu">
            <Chip />
          </div>
          <h2>Central Processing Unit</h2>
          {reveal(["データを計算し、各装置に指令を出す。"], "役割を表示")}
        </>
      );
    case 502: {
      const [l, r] = x;
      return (
        <>
          <Tabs
            labels={["足し算", "引き算", "温度比較", "大小比較"]}
            set={(j) => {
              A(j);
              X(
                [
                  [15, 20],
                  [100, 30],
                  [25, 28],
                  [3, 5],
                ][j],
              );
            }}
            v={a}
          />
          <h2>
            {l} {["＋", "−", "℃ と", "と"][a]} {r}
            {a === 2 ? "℃" : ""}　→　
            <b>
              {a === 0
                ? l + r
                : a === 1
                  ? l - r
                  : l === r
                    ? "同じ"
                    : Math.max(l, r) + " が大きい"}
            </b>
          </h2>
          {x.map((q, j) => (
            <Range
              key={j}
              name={j ? "右" : "左"}
              v={q}
              set={(z) => X(j ? [l, z] : [z, r])}
            />
          ))}
        </>
      );
    }
    case 505:
      return (
        <>
          <div className="panel">
            <b>SoC　複数の機能を1チップに集約</b>
            <div className="wrap">
              {["CPU　演算・制御", "GPU　画像処理", "NPU　AIの計算"].map(
                (t) => (
                  <div key={t}>
                    <Pic i={8} size={4} />
                    <p>{t}</p>
                  </div>
                ),
              )}
            </div>
          </div>
          構成は製品ごとに異なり、RAMやストレージが別の場合もある。
          <button onClick={next}>記憶装置へ →</button>
        </>
      );
    case 601:
      return gallery([
        [21, "RAM", "主記憶装置。作業中のデータやプログラムを一時的に置く"],
        [22, "SSD", "補助記憶装置。半導体に保存"],
        [22, "HDD", "補助記憶装置。磁気ディスクに保存"],
        [24, "SDカード", "補助記憶装置。写真などを保存"],
        [23, "USBメモリ", "補助記憶装置。ファイルを持ち運ぶ"],
      ]);
    case 801:
    case 803:
      return <Air {...p} />;
    case 802:
      return (
        <>
          {reveal([
            "S　Sensor（センサ）　室温を感じて知らせる ↓",
            "C　Computer（コンピュータ）　判断して命令する ↓",
            "A　Actuator（アクチュエータ）　ファンなどが動く",
            "↻ 室温が変わり、再び計測へ",
          ])}
        </>
      );
    case 901:
      return (
        <>
          <Pic i={47} />
          {reveal([
            "基本ソフトウェア（OS）　機器やアプリを管理する",
            "応用ソフトウェア（アプリケーションソフトウェア）",
            "ゲームや買い物など、特定の目的を果たす",
          ])}
        </>
      );
    case 902:
      return (
        <>
          <div className="stack" style={{ flexDirection: "column-reverse" }}>
            {[
              "ハードウェア　機器",
              "OS　資源を管理し、機器の利用を支える",
              "アプリケーション　OSを通じて機器を使う",
            ]
              .slice(0, n)
              .map((t) => (
                <div key={t} className="panel appear">
                  {t}
                </div>
              ))}
          </div>
          {n < 3 && <button onClick={() => N(n + 1)}>層を積み上げる</button>}
        </>
      );
    case 904:
      return (
        <>
          {gallery([
            [1, "Windows", "多くのパソコン"],
            [0, "macOS", "Mac"],
            [0, "ChromeOS", "Chromebook"],
            [3, "Android", "スマートフォンやタブレット"],
            [3, "iOS", "iPhone"],
          ])}
          この教材のようなWebアプリも応用ソフトウェアの一例。
        </>
      );
    default:
      return id < 600 || id === 702 || id === 903 ? (
        <Devices {...p} />
      ) : (
        <Systems {...p} />
      );
  }
}
function Race({ pause }) {
  const [ms, M] = useState(0),
    [count, C] = useState(0),
    [score, S] = useState(0),
    [ans, A] = useState(""),
    [q, Q] = useState([3, 5]);
  const worker = React.useRef();
  React.useEffect(() => () => worker.current?.terminate(), []);
  React.useEffect(() => {
    const sync = () => worker.current?.postMessage(!pause && !document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [pause]);
  function start() {
    worker.current?.terminate();
    const w = (worker.current = new Worker(
      new URL("./counter.js", import.meta.url),
    ));
    w.onmessage = ({ data }) => {
      C(data.count);
      M(data.remaining);
      if (!data.remaining) w.terminate();
    };
    w.postMessage(!pause);
    M(10000);
    C(0);
    S(0);
    A("");
  }
  return (
    <>
      <h2>{(ms / 1000).toFixed(1)} 秒</h2>
      {ms ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pause || !ans) return;
            if (+ans === q[0] + q[1]) S(score + 1);
            Q(q.map(() => 1 + Math.floor(Math.random() * 9)));
            A("");
          }}
        >
          {q.join(" ＋ ")} ＝{" "}
          <input
            autoFocus
            type="number"
            aria-label="答え"
            value={ans}
            onChange={(e) => A(e.target.value)}
          />
          <button>回答</button>
        </form>
      ) : (
        <button onClick={start}>スタート</button>
      )}
      <h2>
        自分　{score} 問正解　 /　端末　<b>{count.toLocaleString()} 回</b>
      </h2>
      <em>
        1桁の足し算。10秒間。端末はJavaScriptの実測で、環境により変わります。
        <br />
        スーパーコンピュータの性能測定とは異なります。
      </em>
    </>
  );
}
function Air({ id, pause }) {
  const [target, T] = useState(24),
    [out, O] = useState(34),
    [initial, I] = useState(30),
    [open, W] = useState(false),
    [on, P] = useState(true),
    [speed, S] = useState(2),
    [hist, H] = useState([30]);
  const room = hist.at(-1),
    diff = target - room,
    power =
      on && Math.abs(diff) > 0.25 ? Math.min(1, Math.max(-1, diff * 0.36)) : 0;
  useTick(
    () =>
      H([
        ...hist.slice(-79),
        room + (out - room) * (open ? 0.16 : 0.012) + power,
      ]),
    pause ? null : 1000 / speed,
  );
  return (
    <div className="wrap">
      <div className="stack panel room">
        <Room open={open} power={power} />
        <div className={power ? "wind" : ""}>室温 {room.toFixed(1)} ℃</div>
        <b>
          計測 →{" "}
          {room > target
            ? "設定より高い"
            : room < target
              ? "設定より低い"
              : "設定と同じ"}{" "}
          → {power > 0 ? "暖房" : power < 0 ? "冷房" : "停止"}
        </b>
        <svg viewBox="0 0 320 82">
          <path
            stroke="orange"
            strokeDasharray="5 5"
            d={"M0 " + (82 - 2 * target) + "h320"}
          />
          <polyline
            fill="none"
            stroke="var(--a)"
            strokeWidth="2"
            points={hist.map((h, i) => i * 4 + "," + (82 - 2 * h)).join(" ")}
          />
        </svg>
        <em>室温の推移 → 時間　破線は設定温度</em>
      </div>
      <div className="stack panel">
        リモコン
        <Range name="設定温度" v={target} set={T} min={16} max={32} unit="℃" />
        {id === 803 && (
          <>
            <Range name="外気温" v={out} set={O} max={40} unit="℃" />
            <Range
              name="初期室温"
              v={initial}
              set={(v) => {
                I(v);
                H([v]);
              }}
              max={40}
              unit="℃"
            />
            <Range name="速度" v={speed} min={1} max={8} set={S} unit="倍" />
            <div className="wrap">
              <button onClick={() => W(!open)}>窓　{open ? "開" : "閉"}</button>
              <button onClick={() => P(!on)}>電源　{on ? "ON" : "OFF"}</button>
            </div>
          </>
        )}
        <em>簡易モデル。実機の性能予測には使えません。</em>
      </div>
    </div>
  );
}
