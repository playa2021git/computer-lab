import { Material } from "./Material";
import React, { useState } from "react";
import { Range, Tabs, Pic, Reveal, useTick } from "./ui";
import { Flow } from "./Devices";
import { quiz } from "./data";
const examples = [
  [
    "エアコン",
    "climate",
    "blower",
    "本体の中には、ファンや制御用の基板がある。",
  ],
  [
    "POSレジ",
    "register",
    "registerBoard",
    "本体の中の基板には、計算を担当するチップがある。",
  ],
  [
    "スマートフォン",
    "./photos/iphone.jpg",
    "inside",
    "小さな本体にカメラや基板が収まる。外観と内部は別機種。",
  ],
];
function Scratch() {
  const [v, V] = useState(0),
    [k, K] = useState(0),
    [holes, H] = useState([]);
  return (
    <>
      <Tabs
        labels={examples.map((row) => row[0])}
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
        <Material src={examples[k][2]} alt="機器の内部" />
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
          <Material src={examples[k][1]} alt={examples[k][0]} />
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
      {v || holes.length
        ? examples[k][3]
        : "機器の上を指でなぞって、中をのぞこう。"}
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
  if (id >= 1001 && id <= 1005) {
    const [file, question, answer] = [
      [
        "register",
        "牛乳を買うとき、レジは何をしている？",
        "商品を読み取り、合計を計算して、売れた商品を記録する。",
      ],
      [
        "scanner",
        "ピッと鳴ったとき、何を読み取った？",
        "バーコードから商品を識別する番号を読み取る。",
      ],
      [
        "registerBoard",
        "牛乳200円とパン180円。合計は？",
        "CPUが200＋180を計算し、380円の表示を指示する。",
      ],
      [
        "registerMemory",
        "パンを追加しても、牛乳の値段を覚えているのは？",
        "会計中はメモリに商品と金額を置く。会計後は販売記録を保存する。",
      ],
      [
        "receipt",
        "お客さんに金額をどう伝える？",
        "画面に表示する。プリンターでレシートに印刷する。",
      ],
    ][id - 1001];
    return (
      <div className="labPair">
        <Material src={file} alt="POSレジの例" />
        <div>
          <h2>{question}</h2>
          {n ? (
            <p>{answer}</p>
          ) : (
            <button className="primary" onClick={() => N(1)}>
              答えを見る
            </button>
          )}
        </div>
      </div>
    );
  }
  switch (id) {
    case 1006:
      return <POS {...p} />;
    case 1007:
      return <Scratch />;
    case 1018:
      return (
        <>
          <div className="wrap">
            {[33, 38, 5, 39].map((i) => (
              <div key={i}>
                <Pic i={i} size={4} />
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
      const [, desc, right, why] = quiz[id - 1008],
        show = n > 0 || (kid && a >= 0);
      return (
        <>
          <Pic
            i={[40, 41, 37, 37, 25, 5, 36, 42, 33, 38][id - 1008]}
            size={8}
          />
          <h2>{desc}</h2>
          <em>外観は一例。問題文の条件で考えよう。</em>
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
