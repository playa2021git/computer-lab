import { Register } from "./Art";
import React, { useState } from "react";
import { Range, Tabs, Pic, Reveal, useTick } from "./ui";
import { Flow } from "./Devices";
import { quiz } from "./data";
const goods = [
  "冷蔵庫",
  "洗濯機",
  "炊飯器",
  "エレベーター",
  "ゲーム機",
  "体重計",
  "ハンディファン",
  "ロボット掃除機",
  "3Dプリンタ",
  "エアコン",
];
function Scratch() {
  const [v, V] = useState(0),
    [k, K] = useState(0),
    [holes, H] = useState([]);
  return (
    <>
      <Tabs
        labels={goods}
        v={k}
        set={(i) => {
          K(i);
          V(0);
          H([]);
        }}
      />
      <div
        className="pad"
        onPointerMove={(e) => {
          if (!e.buttons) return;
          let r = e.currentTarget.getBoundingClientRect();
          H([
            ...holes.slice(-180),
            "radial-gradient(circle at " +
              (e.clientX - r.x) +
              "px " +
              (e.clientY - r.y) +
              "px, black 40px, transparent 42px)",
          ]);
        }}
      >
        <Pic i={[13, 15, 13, 15, 16, 37, 13, 15, 13, 13][k]} size={4} /> →{" "}
        <Pic i={9} size={4} /> →{" "}
        <Pic i={[25, 25, 42, 27, 28, 1, 25, 27, 27, 25][k]} size={4} />
        <div
          className="shell"
          style={{
            clipPath: "inset(0 0 0 " + v + "%)",
            maskImage: holes.length
              ? ["linear-gradient(black,black)", ...holes].join(",")
              : undefined,
            maskComposite: holes
              .map((_, i) => (i ? "add" : "subtract"))
              .join(","),
          }}
        >
          <Pic i={[33, 34, 35, 36, 5, 37, 25, 38, 29, 39][k]} size={7} />
        </div>
      </div>
      <div className="wrap">
        <Range name="外装をこする" v={v} set={V} />
        <button
          onClick={() => {
            H([]);
            V(v === 100 ? 0 : 100);
          }}
        >
          {v === 100 ? "外装に戻す" : "内部を見る"}
        </button>
      </div>
      センサ → 基板 → 出力部（マイコン搭載例の学習用模式図）
    </>
  );
}
function PC() {
  const [r, R] = useState(0),
    [d, D] = useState(0),
    [apps, A] = useState([]);
  const ram = 4 * 2 ** r,
    disk = [128, 256, 512, 1000][d],
    total = apps.reduce((a, i) => a + [2, 6, 1, 10][i], 0);
  return (
    <>
      <div className="wrap">
        <div className="panel stack">
          <Pic i={22} size={4} />
          SSD　保存済みアプリ {108} GB
          <Tabs labels={["128GB", "256GB", "512GB", "1TB"]} v={d} set={D} />
          <meter value={108} max={disk} />
        </div>
        <div key={apps.length} className="wire" />
        <div className="panel stack">
          <Pic i={21} size={4} />
          RAM　必要量 {total} GB
          <Tabs labels={["4GB", "8GB", "16GB", "32GB"]} v={r} set={R} />
          <meter value={Math.min(total, ram)} max={ram} />
        </div>
      </div>
      <div className="wrap">
        {["ブラウザ", "ゲーム", "文書作成", "動画編集"].map((t, i) => (
          <button
            className={apps.includes(i) ? "active" : ""}
            key={i}
            onClick={() =>
              A(apps.includes(i) ? apps.filter((j) => i !== j) : [...apps, i])
            }
          >
            {t}　{apps.includes(i) ? "終了" : "起動"}
          </button>
        ))}
      </div>
      <b>
        {total > ram
          ? "RAM不足！ 入れ替えで待ち時間が増える"
          : "RAMに空き " + (ram - total) + " GB"}
        　/　SSD 空き {disk - 108} GB
      </b>
      <em>仮想容量の簡易モデル。実際のOSでは仮想メモリなども利用します。</em>
    </>
  );
}
function Editor() {
  const [doc, T] = useState("実験ノート"),
    [saved, S] = useState(""),
    [off, P] = useState(false),
    [msg, M] = useState("");
  function power() {
    T(off ? saved : "");
    P(!off);
    M(off ? "保存した内容を開きました" : "RAMの内容が消えました");
  }
  return (
    <>
      <div className="wrap">
        <label>
          RAM
          <textarea
            disabled={off}
            value={doc}
            maxLength={80}
            onChange={(e) => {
              T(e.target.value);
              M("");
            }}
          />
        </label>
        <div className="wire" />
        <div className="panel">SSD　{saved || "空"}</div>
      </div>
      <div className="wrap">
        <button
          disabled={off}
          onClick={() => {
            S(doc);
            M("SSDに保存しました");
          }}
        >
          保存
        </button>
        <button role="switch" aria-checked={!off} onClick={power}>
          {off ? "再起動" : "電源を切る"}
        </button>
      </div>
      <b key={msg} className="appear">
        {msg}
      </b>
    </>
  );
}
const items = ["おにぎり", "お茶", "パン", "牛乳"],
  prices = [150, 120, 180, 200],
  sum = (a) => a.reduce((s, i) => s + prices[i], 0);
function POS({ pause }) {
  const [k, K] = useState(0),
    [cart, C] = useState([]),
    [history, H] = useState([]),
    [step, T] = useState(0);
  useTick(
    () => {
      if (step === 3) C([...cart, k]);
      T(step + 1);
    },
    step > 0 && step < 4 && !pause ? 450 : null,
  );
  return (
    <>
      <Tabs
        labels={items}
        v={k}
        set={(i) => {
          if (step === 0 || step === 4) K(i);
        }}
      />
      <div className="wrap">
        <button disabled={step > 0 && step < 4} onClick={() => T(1)}>
          <Pic i={43} size={2} />
          読み取り
        </button>
        <b>
          {
            [
              "商品を選ぼう",
              "コードを入力",
              "商品データを検索",
              "CPUで加算",
              "表示　" +
                cart
                  .map((i) => items[i] + prices[i])
                  .slice(-3)
                  .join("・"),
            ][step]
          }
        </b>
        合計 {sum(cart)} 円
        <button
          disabled={!cart.length || step !== 4}
          onClick={() => {
            H([...history, cart]);
            C([]);
            T(0);
          }}
        >
          会計
        </button>
      </div>
      <Flow focus={[-1, 0, 2, 1, 3][step]} />
      <div>販売記録 {history.length} 件（このスライド内）</div>
      {history.length > 0 && (
        <div key={history.length} className="print">
          レシート　
          {history
            .at(-1)
            .map((i) => items[i] + " ¥" + prices[i])
            .join(" / ")}
          　計 ¥{sum(history.at(-1))}
        </div>
      )}
    </>
  );
}
const answers = [
  "○ コンピュータがある",
  "× コンピュータがない",
  "？ これだけでは判断できない",
];
export default function Systems(p) {
  const { id, n, N, kid } = p,
    [a, A] = useState(-1);
  switch (id) {
    case 602:
      return (
        <>
          <Tabs labels={["例え", "実際の機器"]} v={a === 1 ? 1 : 0} set={A} />
          <div className="wrap">
            {["本棚　SSD", "作業机　RAM", "作業する人　CPU"].map((t, i) => (
              <div className="panel" key={i}>
                <Pic i={(a === 1 ? [22, 21, 8] : [48, 50, 49])[i]} />
                <p>{t}</p>
              </div>
            ))}
          </div>
          <div
            style={{
              transition: "transform .7s",
              transform: "translateX(" + [-9, 0, 0, -9][n % 4] + "em)",
            }}
          >
            <Pic i={44} size={2} />
          </div>
          {
            [
              "本棚に書類がある",
              "机に取り出す",
              "机で書き直す",
              "本棚に保存する",
            ][n % 4]
          }
          <button onClick={() => N(n + 1)}>次のステップ</button>
        </>
      );
    case 603:
      return <PC />;
    case 604:
      return <Editor />;
    case 1001:
      return (
        <>
          <Register n={n} />
          <b>{["", "入力装置", "中央処理装置", "記憶装置", "出力装置"][n]}</b>
          <h2>
            {
              [
                "レジにある4装置を探そう",
                "バーコードリーダーやキーから入力",
                "専用CPUが合計を計算",
                "メモリに商品情報を記憶",
                "画面・プリンタ・スピーカーで出力",
              ][Math.min(n, 4)]
            }
          </h2>
          {n < 4 && <button onClick={() => N(n + 1)}>次の装置</button>}
        </>
      );
    case 1002:
      return <POS {...p} />;
    case 1003:
      return <Scratch />;
    case 1014:
      return (
        <>
          <div className="wrap">
            {[33, 34, 5, 39].map((i) => (
              <div key={i}>
                <Pic i={i} size={4} />
                {n >= 3 && <Pic i={8} size={2} />}
              </div>
            ))}
          </div>
          <Reveal
            {...p}
            steps={[
              "私たちは、たくさんのコンピュータに囲まれて生活している。",
              "コンピュータは、パソコンやスマートフォンだけではない。",
              <b className="mark">
                私たちの生活を便利にする、さまざまな製品の中に組み込まれている。
              </b>,
              "ソフトウェアがハードウェアの4装置（入力・中央処理・記憶・出力）を動かす。",
            ]}
          />
        </>
      );
    default: {
      const [, desc, right, why] = quiz[id - 1004],
        show = n > 0 || (kid && a >= 0);
      return (
        <>
          <Pic
            i={[40, 41, 37, 37, 25, 5, 36, 42, 33, 38][id - 1004]}
            size={5}
          />
          <h2>{desc}</h2>
          <Tabs
            labels={answers}
            v={a}
            set={(i) => {
              A(i);
              N(0);
            }}
          />
          {show ? (
            <div className="answer">
              <b>
                {a === -1
                  ? "正解"
                  : a === right
                    ? "正解！"
                    : "もう一度考えよう"}
                　{answers[right]}
              </b>
              <p>{why}</p>
            </div>
          ) : (
            !kid && (
              <button className="primary" onClick={() => N(1)}>
                正解を表示
              </button>
            )
          )}
        </>
      );
    }
  }
}
