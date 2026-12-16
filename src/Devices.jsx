import { Inside, MouseLesson } from "./PhotoLessons";
import React, { useState } from "react";
import { Range, Tabs, Pic, useTick, tone } from "./ui";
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
function Calc({ send, clear }) {
  const [a, A] = useState(12),
    [b, B] = useState(35),
    [op, O] = useState(0),
    [r, R] = useState(null);
  return (
    <>
      <form
        className="wrap"
        onChange={() => {
          R(null);
          clear?.();
        }}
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
              ♪ {sound && playing ? "音楽を止める" : "音楽を再生する"}
            </button>,
          ][a]
        }
      </div>
      同じ機械でも、アプリで働きが変わる。
    </>
  );
}
export default function Devices(p) {
  const { id, n, N, pause } = p,
    [speed, V] = useState(2),
    [r, R] = useState(null),
    [auto, A] = useState(false);
  const cam = id === 903,
    calc = id === 303;
  useTick(
    () => {
      if (n >= 5) A(false);
      else N(n + 1);
    },
    auto && !pause ? 2000 / speed : null,
  );
  if (id === 302) return <MouseLesson {...p} />;
  if (id === 203) return <Inside {...p} />;
  if (id === 202) return <Phone {...p} />;
  if (cam)
    return (
      <>
        <div className="wrap">
          {[47, 51, 11].map((i, j) => (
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
                {["カメラアプリ", "OS", "カメラ"][j]}
              </button>
            </React.Fragment>
          ))}
        </div>
        <h2>
          {
            [
              "カメラアプリを押して撮影しよう。",
              "アプリがOSに撮影を頼む。",
              "OSがカメラに撮影を指示する。",
              "カメラが光を画像データに変える。",
              "画像データがOSを通ってアプリに届く。",
              "アプリが写真を画面に表示する。",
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
          clear={() => {
            R(null);
            N(0);
            A(false);
          }}
          send={(z) => {
            R(z);
            N(1);
            A(true);
          }}
        />
      )}
      {id === 301 && !n && <h2>キーボードで文字を打つと、どの装置が働く？</h2>}
      <Flow
        step={id === 301 ? n : 4}
        focus={id === 301 ? -1 : [-1, 0, 2, 1, 1, 3][n]}
      />
      {id === 301 ? (
        n < 4 ? (
          <button onClick={() => N(n + 1)}>装置を追加</button>
        ) : (
          <p>
            CPUの働きを <b>演算</b> と <b>制御</b> に分けると、全部で{" "}
            <b>5つの機能</b>。
          </p>
        )
      ) : (
        <>
          <h2>
            {
              [
                "「＝」を押して計算の流れを見よう。",
                "① 数字と計算記号を読み取る",
                "② 数字と計算記号を記憶する",
                "③ CPUが計算する",
                "④ CPUが画面に結果を出すよう指示する",
                "⑤ 結果を表示　" + (r ?? ""),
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
          <em>表示速度を変えると、計算の流れをゆっくり確認できます。</em>
        </>
      )}
    </>
  );
}
