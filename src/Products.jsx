import { Material } from "./Material";

import React, { useState } from "react";
import { BrainCircuit, Phone, Plus, Equal, ArrowRight } from "lucide-react";

const products = {
  103: [
    "laptop",
    "ノートパソコン",
    "画面を閉じて持ち運べると、どんなときに便利？",
    "教室から家へ持ち帰って、レポートの続きを書ける。",
  ],
  104: [
    "desktop.jpg",
    "デスクトップパソコン",
    "画面の右で光っている箱は、何だろう？",
    "パソコンの本体だよ。ゲームの映像を作り、画面に送る。",
  ],
  105: [
    "chromebook.jpg",
    "学校で使う Chromebook",
    "学校で使う HP Fortis Flip G1m Chromebook の画面を折り返すと？",
    "画面を折り返すと、タブレットのように指で操作できる。",
    "写真は別機種の HP Chromebook 11 G9 EE（Linux 動作例）",
  ],
  106: [
    "tablet",
    "タブレット",
    "キーボードがなくても、どうやって操作する？",
    "画面を指でなぞって、絵を描いたり楽器を演奏したりできる。",
    "例　iPad",
  ],
  108: [
    "watch",
    "スマートウォッチ",
    "時計にコンピュータを加えると、何ができる？",
    "腕の動きをセンサで読み取り、歩数を数えて表示できる。",
    "例　Apple Watch",
  ],
  109: [
    "console",
    "ゲーム機",
    "ボタンを押すと、どうしてキャラクターが動く？",
    "押したボタンに応じて、キャラクターの次の位置を計算する。",
    "例　Nintendo Switch",
  ],
  110: [
    "halo.png",
    "スマートグラス",
    "メガネにコンピュータを加えると、何ができる？",
    "例えば、話し声を文字に変えて、目の前に字幕を表示できる。",
    "Brilliant Labs Halo",
  ],
  111: [
    "fugaku",
    "スーパーコンピュータ",
    "大きな部屋に、なぜこれだけの機械を並べるのだろう？",
    "計算を分担し、広い地域の気温や雨の量を一度に予測する。",
    "理化学研究所の「富岳」",
  ],
};

export function Product({ id, n, N, schoolPhoto }) {
  const [file, name, question, answer, note] = products[id];
  const custom = id === 105 && schoolPhoto;
  const step = Math.min(n, 2);
  const label = ["名前を見る", "働きを見る", "写真だけに戻す"][step];
  const advance = () => N((step + 1) % 3);
  return (
    <>
      <button
        className="productPhoto"
        aria-label={"画像を押して" + label}
        onClick={advance}
      >
        <Material
          src={custom || (file.includes(".") ? "./photos/" + file : file)}
          alt={step ? name : "名前を考える機器"}
        />
      </button>
      {step > 0 && (
        <p className="lessonLine appear" key={step}>
          {step === 2 ? answer : question}
        </p>
      )}
      <div className="wrap">
        {step > 0 && note && !custom && <em className="credit">{note}</em>}
        <button className="primary" onClick={advance}>
          {label}
        </button>
      </div>
    </>
  );
}
const choices = ["細くて軽い", "賢い", "値段が高い"];
export function SmartQuiz({ n, N, kid }) {
  const [choice, setChoice] = useState(null);
  if (n >= 3)
    return (
      <>
        <div className="phoneAnswer appear">
          <Material src="handset" alt="スマートフォン" />
          <div>
            <b lang="en">Smart ＋ Phone ＝ Smartphone</b>
            <h2>スマートフォン</h2>
            <p>
              電話にコンピュータの働きを加えた機器。
              <br />
              略して「スマホ」。iPhone もその一つ。
            </p>
            <p>
              例えば、地図アプリは現在地から
              <br />
              目的地までの道順を計算する。
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            N(0);
            setChoice(null);
          }}
        >
          もう一度考える
        </button>
      </>
    );
  return (
    <>
      <div className="equation">
        <div>
          <BrainCircuit />
          <strong lang="en">Smart</strong>スマート
          {n >= 1 && <b className="appear">賢い</b>}
        </div>
        {n >= 2 && (
          <>
            <Plus />
            <div className="appear">
              <Phone />
              <strong lang="en">Phone</strong>フォン<b>電話</b>
            </div>
            <Equal />
            <div className="mystery">？</div>
          </>
        )}
      </div>
      {n === 0 ? (
        <>
          <h2>機器の名前に使う「Smart」は、どんな意味？</h2>
          <div className="wrap">
            {choices.map((x, i) => (
              <button
                key={x}
                aria-pressed={choice === i}
                className={choice === i ? "active" : ""}
                onClick={() => {
                  setChoice(i);
                  if (kid) N(1);
                }}
              >
                {x}
              </button>
            ))}
          </div>
          {!kid && (
            <button className="primary" onClick={() => N(1)}>
              正解を表示
            </button>
          )}
        </>
      ) : n === 1 ? (
        <>
          <h2>
            {choice === null ? "" : choice === 1 ? "正解！　" : "ここでは、"}
            Smart は「賢い」という意味。
          </h2>
          <p>
            機器の場合は、コンピュータのように計算や判断ができることを表すよ。
          </p>
          <button className="primary" onClick={() => N(2)}>
            もう一つの言葉を足す <ArrowRight />
          </button>
        </>
      ) : (
        <>
          <h2>「賢い」＋「電話」。何という機器だろう？</h2>
          <button className="primary" onClick={() => N(3)}>
            名前と写真を見る
          </button>
        </>
      )}
    </>
  );
}
