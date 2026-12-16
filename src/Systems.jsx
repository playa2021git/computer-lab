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
        <Range name="内部を見せる範囲" unit="%" v={v} set={V} />
        <button
          onClick={() => {
            H([]);
            V(v === 100 ? 0 : 100);
          }}
        >
          {v === 100 ? "外観に戻る" : "内部を見る"}
        </button>
      </div>
      {v || holes.length
        ? examples[k][3]
        : "写真を指やマウスでなぞって、中をのぞこう。"}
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
        labels={items.map((item, i) => item + " " + prices[i] + "円")}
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
              "商品を選んで読み取ろう",
              "バーコードを読み取る",
              "商品の値段を調べる",
              "CPUが代金を足す",
              cart.length &&
                items[cart.at(-1)] + " " + prices[cart.at(-1)] + "円を追加",
            ][step]
          }
        </b>
        {cart.length}点　合計 {sum(cart)}円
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
      <div>会計した回数　{history.length}回</div>
      {history.length > 0 && (
        <div key={history.length} className="print">
          前回のレシート　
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
const answers = ["○ 入っている", "× 入っていない", "？ これだけではわからない"];
export default function Systems(p) {
  const { id, n, N } = p;
  if (id >= 1001 && id <= 1005) {
    const [file, question, answer] = [
      [
        "register",
        "牛乳を買うとき、レジは何をしている？",
        "バーコードを読み取り、代金を計算し、売れた商品を記録する。",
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
        "パンを追加したとき、牛乳の値段はどこにある？",
        "会計中は商品名と値段をメモリに記憶する。会計が終わると、売上を記録する。",
      ],
      [
        "receipt",
        "お客さんに金額をどう伝える？",
        "画面に表示したり、レシートに印刷したりする。",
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
    case 1028:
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
      const index = Math.floor((id - 1008) / 2);
      const [name, desc, right, why] = quiz[index];
      const answerPage = id % 2 === 1;
      const questionId = id - (id % 2);
      const selected = p.answers[questionId];
      const src = [
        "tv",
        "pencils",
        "scale",
        "scale",
        "fan",
        "./lesson/ai-camera.jpg",
        "lift",
        "grill",
        "fridge",
        "vacuum",
      ][index];
      return (
        <div className="labPair productQuiz">
          <Material src={src} alt={name} />
          <div>
            {answerPage ? (
              <>
                {selected !== undefined && (
                  <p className="prediction">
                    {selected === right ? "正解！" : "選んだ答え"}　
                    {answers[selected]}
                  </p>
                )}
                <h2>
                  <b>
                    {
                      [
                        "入っている",
                        "入っていない",
                        "この情報だけでは判断できない",
                      ][right]
                    }
                  </b>
                </h2>
                <p>{why}</p>
                <button onClick={p.next}>
                  {index === quiz.length - 1 ? "まとめへ" : "次の問題へ"} →
                </button>
              </>
            ) : (
              <>
                <h2>{desc}</h2>
                <p>この製品にコンピュータは入っている？</p>
                <Tabs
                  labels={answers}
                  v={selected}
                  set={(value) =>
                    p.setAnswers((prev) => ({ ...prev, [id]: value }))
                  }
                />
                <button className="primary" onClick={p.next}>
                  答えと解説を見る →
                </button>
              </>
            )}
          </div>
        </div>
      );
    }
  }
}
