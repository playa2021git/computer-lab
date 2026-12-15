import { TypingLesson, CoordinateLesson } from "./InputLessons";
import HardSoft from "./HardSoft";
import Race from "./Race";
import { Product, SmartQuiz } from "./Products";
import { Everyday } from "./Everyday";
import React, { useState } from "react";
import { Range, Tabs, Pic } from "./ui";
import Devices from "./Devices";
import Systems from "./Systems";
export default function Lab(p) {
  const { id, n, N, pause, next } = p,
    [a, A] = useState(0);

  const mark = (t) => <b className={n ? "mark" : ""}>{t}</b>;
  if (id === 107) return <SmartQuiz {...p} />;
  if (id >= 103 && id <= 111) return <Product {...p} />;
  if ((id >= 401 && id <= 901 && id !== 402 && id !== 403) || id === 904)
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
      return (
        <>
          <h2>
            １秒間に約 <b>44京2000兆</b> 回の計算
          </h2>
          <p>同じ計算を、もし１秒に {a + 1} 兆回ずつ進めたら？</p>
          <Range
            name="１秒の計算回数"
            min={1}
            max={10}
            unit=" 兆回"
            v={a + 1}
            set={(x) => A(x - 1)}
          />
          {!n ? (
            <button className="primary" onClick={() => N(1)}>
              かかる時間を見る
            </button>
          ) : (
            <h2>
              約 <b>{(442000 / (a + 1) / 3600).toFixed(1)} 時間</b>　（約{" "}
              {(442000 / (a + 1) / 86400).toFixed(1)} 日）
            </h2>
          )}
          <em>
            富岳の計算性能を使った例（2020年11月、LINPACK）。次は自分で足し算に挑戦！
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
              ["iphone", "スマートフォン"],
              ["game", "ゲーム機"],
              ["super", "スーパーコンピュータ"],
            ].map(([file, label]) => (
              <figure key={file}>
                <img src={"./photos/" + file + ".jpg"} alt="" />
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
    case 402:
      return <TypingLesson />;
    case 403:
      return <CoordinateLesson />;
    case 902:
      return (
        <>
          <div className="stack" style={{ flexDirection: "column-reverse" }}>
            {[
              "ハードウェア　カメラ",
              "OS　アプリと機器の間をつなぐ",
              "アプリ　写真を撮るように頼む",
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
          {n < 3 && <button onClick={() => N(n + 1)}>層を積み上げる</button>}
        </>
      );
    default:
      return id < 400 || id === 903 ? <Devices {...p} /> : <Systems {...p} />;
  }
}
