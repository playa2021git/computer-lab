import React, { useState, useEffect, useRef } from "react";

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
export default function Race({ pause }) {
  const [screen, setScreen] = useState("ready");
  const [ms, setMs] = useState(10000);
  const [count, setCount] = useState(0);
  const [score, setScore] = useState(0);
  const [q, setQ] = useState(question);
  const [last, setLast] = useState("");
  const worker = useRef(null);
  const end = useRef(0);
  const running = screen === "race";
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
  function start() {
    worker.current?.terminate();
    const w = new Worker(new URL("./counter.js", import.meta.url));
    worker.current = w;
    setMs(10000);
    setCount(0);
    setScore(0);
    setQ(question());
    setLast("");
    setScreen("race");
    end.current = performance.now() + 10000;
    w.onmessage = ({ data }) => {
      if (worker.current !== w) return;
      const { remaining, count } = data;
      end.current = performance.now() + remaining;
      setCount(count);
      setMs(remaining);
      if (!remaining) {
        w.terminate();
        worker.current = null;
        setScreen("done");
      }
    };
    w.postMessage(!pause);
  }
  function answer(value) {
    if (pause || performance.now() >= end.current) return;
    if (value === q.sum) setScore((s) => s + 1);
    setLast(
      value === q.sum
        ? "前の問題は正解！"
        : "前の問題の答え　" + q.a + " ＋ " + q.b + " ＝ " + q.sum,
    );
    setQ(question(q));
  }
  return (
    <>
      <div className="raceBoard">
        <div>
          <span>
            <UserRound /> あなた
          </span>
          <strong>{score}問正解</strong>
        </div>
        <b>VS</b>
        <div>
          <span>
            <Cpu /> この端末のCPU
          </span>
          <strong className={count >= 1e11 ? "longCount" : ""}>
            {format(count)}問正解
          </strong>
        </div>
      </div>
      {running ? (
        <>
          <div className="raceTimer">
            <div className="countdown" aria-hidden="true">
              <div style={{ width: ms / 100 + "%" }} />
            </div>
            <span>
              残り <b>{(Math.ceil(ms / 100) / 10).toFixed(1)}</b> 秒
            </span>
          </div>
          <h2 className="sumQuestion">
            {q.a} ＋ {q.b} ＝ ？
          </h2>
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
      ) : (
        <>
          {screen === "done" ? (
            <div className="appear" role="status">
              {score ? (
                <>
                  <p>
                    {format(count)} ÷ {score} ＝{" "}
                    {Number.isInteger(count / score) ? "" : "約"}
                    {format(count / score)}
                  </p>
                  <h2 className="raceResult">
                    CPUの正解数は、あなたの正解数の
                    <b>
                      {Number.isInteger(count / score) ? "" : "約"}
                      {format(count / score)}倍
                    </b>
                  </h2>
                </>
              ) : (
                <h2>まずは1問正解して、端末と比べよう！</h2>
              )}
            </div>
          ) : (
            <h2>10秒で何問解ける？　4つの中から答えを選ぼう。</h2>
          )}
          <div className="wrap">
            <button
              disabled={pause}
              className="primary"
              onClick={() => start()}
            >
              {screen === "done" ? "もう一度挑戦" : "スタート"}
            </button>
          </div>
          <em>
            {screen === "done" ? (
              <>
                iPhone 18 Pro の試算　10秒で約10億問正解
                <br />
                仮に1コアが毎秒40億周期で動き、1問の計算と採点に40周期なら。実測値ではありません。
              </>
            ) : (
              <>
                CPUは1〜9の足し算を繰り返し、1問ずつ答え合わせします。
                <br />
                あなたの時間には、問題を読んで答えを選ぶ時間も含みます。
              </>
            )}
          </em>
        </>
      )}
    </>
  );
}
