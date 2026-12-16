import { Material } from "./Material";
import { TypingLesson, CoordinateLesson } from "./InputLessons";
import HardSoft from "./HardSoft";
import Race from "./Race";
import { Product, SmartQuiz } from "./Products";
import { Everyday } from "./Everyday";
import React, { useState } from "react";
import { Tabs, Pic } from "./ui";
import Devices from "./Devices";
import Systems from "./Systems";
export default function Lab(p) {
  const { id, n, N, pause, next } = p,
    [a, A] = useState(0);

  const mark = (t) => <b className={n ? "mark" : ""}>{t}</b>;
  if (id === 107) return <SmartQuiz {...p} />;
  if (id >= 103 && id <= 111) return <Product {...p} />;
  if (
    (id >= 401 && id <= 901 && id !== 402 && id !== 403) ||
    id === 904 ||
    id === 905
  )
    return <Everyday {...p} />;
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
    case 112: {
      // 442 × 10^15 回を人数で割り、1年365日として換算した概数。
      const groups = [
        ["1人", "約140億年", "宇宙が誕生してから今までの時間と、ほぼ同じ！"],
        [
          "クラス全員（30人）",
          "約4億6700万年",
          "恐竜が初めて現れたころから計算しても、まだ終わらない！",
        ],
        [
          "世界中の人（80億人）",
          "約1年9か月",
          "中学1年の4月に始めたら、終わるのは中学2年の冬！",
        ],
      ];
      const [, duration, example] = groups[a];
      return (
        <>
          <h2>
            性能試験で、1秒あたり約<b>44京2000兆回</b>の計算。
          </h2>
          <p className="fugakuPrompt">
            1人あたり毎秒1回、休まず計算するとしたら？
          </p>
          <Tabs labels={groups.map(([name]) => name)} v={a} set={A} />
          <div className="fugakuAnswer" aria-live="polite">
            {!n ? (
              <button className="primary" onClick={() => N(1)}>
                かかる時間を見る
              </button>
            ) : (
              <div key={a} className="appear">
                <h2>
                  {["1人なら", "30人なら", "80億人でも"][a]} <b>{duration}</b>
                </h2>
                <p>{example}</p>
              </div>
            )}
          </div>
          <em>
            富岳の性能試験（2020年11月、LINPACK）の計算回数を、人数で等分したたとえです。
          </em>
        </>
      );
    }
    case 113:
      return <Race pause={pause} />;
    case 114:
      return (
        <>
          <div className="recap">
            {[
              ["laptop", "ノートパソコン"],
              ["handset", "スマートフォン"],
              ["console", "ゲーム機"],
              ["fugaku", "スーパーコンピュータ"],
            ].map(([file, label]) => (
              <figure key={file}>
                <Material src={file} alt={label} />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
          {!n ? (
            <button className="primary" onClick={() => N(1)}>
              共通点を表示
            </button>
          ) : (
            <>
              <h2 className="appear">
                どれも、<b>ハードウェア</b>と<b>ソフトウェア</b>でできている。
              </h2>
              <button onClick={next}>第2章でそれぞれの働きを見よう →</button>
            </>
          )}
        </>
      );
    case 201:
      return <HardSoft {...p} />;
    case 204:
      return (
        <>
          <div className="wrap">
            {a !== 1 && <Pic i={3} />} {a !== 0 && <Pic i={30} />}
          </div>
          <Tabs
            labels={["機械だけ", "プログラムだけ", "両方を組み合わせる"]}
            v={a}
            set={A}
          />
          <h2>
            {
              [
                "計算の手順を指示するプログラムがない。",
                "プログラムを実行する機械がない。",
                "電卓で計算できた！　12 ＋ 35 ＝ 47",
              ][a]
            }
          </h2>
        </>
      );
    case 402:
      return <TypingLesson />;
    case 403:
      return <CoordinateLesson />;
    case 902:
      return (
        <>
          {!n && (
            <h2>写真を撮るとき、アプリの指示はどうやってカメラに届く？</h2>
          )}
          <div className="stack" style={{ flexDirection: "column-reverse" }}>
            {[
              "ハードウェア　カメラが光を取り込む",
              "OS　アプリの指示をカメラに伝える",
              "アプリ　OSに撮影を頼む",
            ]
              .slice(0, n)
              .map((t) => (
                <div key={t} className="panel appear">
                  <Pic
                    i={
                      t.startsWith("OS") ? 51 : t.startsWith("アプリ") ? 47 : 11
                    }
                    size={2}
                  />
                  　{t}
                </div>
              ))}
          </div>
          {n < 3 && (
            <button onClick={() => N(n + 1)}>
              {n ? "次の役割を見る" : "カメラの役割を見る"}
            </button>
          )}
        </>
      );
    default:
      return id < 400 || id === 903 ? <Devices {...p} /> : <Systems {...p} />;
  }
}
