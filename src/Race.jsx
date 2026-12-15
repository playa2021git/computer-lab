import React, { useState, useEffect, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Cpu, UserRound } from "lucide-react";

function question(previous) {
  const digit = () => Math.floor(Math.random() * 9) + 1;
  let a = digit(),
    b = digit();
  if (previous && a === previous.a && b === previous.b) b = (b % 9) + 1;
  const sum = a + b;
  const low = Math.max(2, Math.min(15, sum - Math.floor(Math.random() * 4)));
  const options = [low, low + 1, low + 2, low + 3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return { a, b, sum, options };
}
const format = (n) => n.toLocaleString("ja-JP", { maximumFractionDigits: 1 });
function recordFromUrl() {
  const raw = new URLSearchParams(location.hash.split("?")[1]).get("iphone");
  return /^\d{1,14}$/.test(raw) ? Number(raw) : 0;
}
export default function Race({ pause }) {
  const [record, setRecord] = useState(recordFromUrl);
  const [screen, setScreen] = useState("ready");
  const [ms, setMs] = useState(10000);
  const [count, setCount] = useState(0);
  const [score, setScore] = useState(0);
  const [q, setQ] = useState(question);
  const [last, setLast] = useState("");
  const worker = useRef(null);
  const end = useRef(0);
  const running = screen === "race" || screen === "measure";
  const opponent = record ? "iPhone 18 Pro の記録" : "この端末";
  useEffect(() => () => worker.current?.terminate(), []);
  useEffect(() => {
    const sync = () => {
      const active = !pause && !document.hidden;
      worker.current?.postMessage(active);
      if (!active) end.current = 0;
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [pause]);
  function start(measure = false) {
    worker.current?.terminate();
    const w = new Worker(new URL("./counter.js", import.meta.url));
    worker.current = w;
    setMs(10000);
    setCount(0);
    setScore(0);
    setQ(question());
    setLast("");
    setScreen(measure ? "measure" : "race");
    end.current = performance.now() + 10000;
    w.onmessage = ({ data }) => {
      if (worker.current !== w) return;
      const { remaining, count } = data;
      end.current = performance.now() + remaining;
      setCount(
        record && !measure
          ? Math.floor((record * (10000 - remaining)) / 10000)
          : count,
      );
      setMs(remaining);
      if (!remaining) {
        w.terminate();
        worker.current = null;
        setScreen(measure ? "share" : "done");
        if (measure) setRecord(count);
      }
    };
    w.postMessage(!pause);
  }
  function answer(value) {
    if (pause || performance.now() >= end.current) return;
    if (value === q.sum) setScore((s) => s + 1);
    setLast(
      value === q.sum
        ? "正解！"
        : "惜しい！　" + q.a + " ＋ " + q.b + " ＝ " + q.sum,
    );
    setQ(question(q));
  }
  const share =
    location.href.split("#")[0] +
    "#/chapter/01/slide/13?iphone=" +
    record +
    "&mode=student";
  if (screen === "setup")
    return (
      <>
        <h2>iPhone 18 Pro の記録を作る</h2>
        <p>
          iPhone 18 Pro 本体でこのページを開き、下のボタンを押します。
          <br />
          10秒後に表示される記録付きURLを、対戦する端末で開いてください。
        </p>
        <QRCodeSVG
          value={location.href.split("#")[0] + "#/chapter/01/slide/13"}
          size={146}
          marginSize={4}
        />
        <div className="wrap">
          <button onClick={() => setScreen("ready")}>戻る</button>
          <button
            disabled={pause}
            className="primary"
            onClick={() => start(true)}
          >
            この iPhone 18 Pro で計測する
          </button>
        </div>
        <em>機種は自己申告です。別の端末の結果は登録しないでください。</em>
      </>
    );
  if (screen === "share")
    return (
      <>
        <h2>
          10秒間の記録　<b>{format(record)} 回</b>
        </h2>
        <QRCodeSVG value={share} size={170} marginSize={4} />
        <div className="wrap">
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(share);
                setLast("コピーしました");
              } catch {
                prompt("記録付きURL", share);
              }
            }}
          >
            {last || "記録付きURLをコピー"}
          </button>
          <button onClick={() => setScreen("ready")}>この記録と対戦</button>
        </div>
      </>
    );
  return (
    <>
      <div className="raceBoard">
        <div>
          <span>
            <UserRound /> あなた
          </span>
          <strong>{score} 問正解</strong>
        </div>
        <b>VS</b>
        <div>
          <span>
            <Cpu /> {opponent}
          </span>
          <strong>{format(count)} 回</strong>
        </div>
      </div>
      {running ? (
        <>
          <div className="countdown">
            <div style={{ width: ms / 100 + "%" }} />
          </div>
          <h2>
            {(Math.ceil(ms / 100) / 10).toFixed(1)} 秒　
            {screen === "race" ? q.a + " ＋ " + q.b + " ＝ ？" : "計測中"}
          </h2>
          {screen === "race" && (
            <>
              <div className="choices">
                {q.options.map((value) => (
                  <button
                    key={value}
                    disabled={pause}
                    onClick={() => answer(value)}
                  >
                    {value}
                  </button>
                ))}
              </div>
              <p aria-live="polite">
                {pause ? "一時停止中" : last || "答えを選ぼう"}
              </p>
            </>
          )}
        </>
      ) : (
        <>
          {screen === "done" ? (
            <div className="appear" role="status">
              {score ? (
                <>
                  <p>
                    {format(count)} 回 ÷ {score} 問
                  </p>
                  <h2>
                    10秒で、{record ? "iPhone 18 Pro" : "端末"}はあなたの{" "}
                    <b>約 {format(count / score)} 倍</b> 計算した！
                  </h2>
                </>
              ) : (
                <h2>正解が0問だと倍率は出せません。もう一度挑戦！</h2>
              )}
            </div>
          ) : (
            <h2>10秒で何問解ける？　4つから答えを選ぼう。</h2>
          )}
          <div className="wrap">
            <button
              disabled={pause}
              className="primary"
              onClick={() => start()}
            >
              {screen === "done" ? "もう一度挑戦" : "スタート"}
            </button>
            {record ? (
              <button
                onClick={() => {
                  setRecord(0);
                  setScreen("ready");
                  setCount(0);
                  setScore(0);
                }}
              >
                この端末に切り替える
              </button>
            ) : (
              <button onClick={() => setScreen("setup")}>
                iPhone 18 Pro と対戦するには
              </button>
            )}
          </div>
          <em>
            1桁の足し算。人は読んで選ぶ時間も含みます。
            {record
              ? "端末側は共有された10秒の記録を均等に再生します。"
              : "端末側はこのブラウザでの実測です。"}
            <br />
            倍率は計算回数の比です。チップ自体の性能を示す値ではありません。
          </em>
        </>
      )}
    </>
  );
}
