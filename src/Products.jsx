import React, { useState } from "react";
import { BrainCircuit, Phone, Plus, Equal, ArrowRight } from "lucide-react";

const products = {
  103: [
    "laptop.jpg",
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
    "ipad.jpg",
    "タブレット",
    "キーボードがなくても、どうやって操作する？",
    "画面を指でなぞって、絵を描いたり楽器を演奏したりできる。",
    "iPad 2",
  ],
  108: [
    "watch.jpg",
    "スマートウォッチ",
    "時計にコンピュータを加えると、何ができる？",
    "腕の動きをセンサで読み取り、歩数を数えて表示できる。",
    "Apple Watch",
  ],
  109: [
    "game.jpg",
    "ゲーム機",
    "ボタンを押すと、どうしてキャラクターが動く？",
    "押したボタンに応じて、キャラクターの次の位置を計算する。",
    "自作の携帯ゲーム機 GameBoyZero",
  ],
  110: [
    "halo.png",
    "スマートグラス",
    "メガネにコンピュータを加えると、何ができる？",
    "例えば、話し声を文字に変えて、目の前に字幕を表示できる。",
    "Brilliant Labs Halo",
  ],
  111: [
    "super.jpg",
    "スーパーコンピュータ",
    "大きな部屋に、なぜこれだけの機械を並べるのだろう？",
    "計算を分担し、広い地域の気温や雨の量を一度に予測する。",
    "ドイツの Hazel Hen ／ 撮影 Julian Herzog",
  ],
};

export function Product({ id, n, N, schoolPhoto }) {
  const [file, name, question, answer, note] = products[id];
  const custom = id === 105 && schoolPhoto;
  const caption = custom ? "HP Fortis Flip G1m Chromebook" : note;
  return (
    <>
      <button
        className="productPhoto"
        aria-label={name + "の写真で説明を切り替える"}
        onClick={() => N(n ? 0 : 1)}
      >
        <img src={custom || "./photos/" + file} alt={caption || name} />
      </button>
      {caption && <em className="credit">{caption}</em>}
      <p className="lessonLine appear" key={!!n}>
        {n ? answer : question}
      </p>
      <button onClick={() => N(n ? 0 : 1)}>
        {n ? "説明を閉じる" : "働きを見る"}
      </button>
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
          <img src="./photos/iphone.jpg" alt="紫色のiPhone" />
          <div>
            <b lang="en">Smart ＋ Phone ＝ Smartphone</b>
            <h2>スマートフォン</h2>
            <p>
              電話にコンピュータの働きを加えた機器。
              <br />
              略して「スマホ」。写真は iPhone。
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
