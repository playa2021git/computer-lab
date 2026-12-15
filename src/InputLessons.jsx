import React, { useEffect, useState, useRef } from "react";
import { Delete, Space, ArrowRight, ArrowDown } from "lucide-react";

const lessons = ["HELLO", "MOUSE", "KEYBOARD", "COMPUTER LAB", "CLASS 1"];
const rows = ["1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
const label = (key) =>
  key === " " ? "スペース" : key === "Backspace" ? "一文字消す" : key;

export function TypingLesson() {
  const [index, setIndex] = useState(0);
  const [free, setFree] = useState(false);
  const [typed, setTyped] = useState("");
  const [pressed, setPressed] = useState("");
  const [wrong, setWrong] = useState("");
  const prompt = lessons[index];
  const done = !free && typed === prompt;
  const hint = free || done ? "" : prompt[typed.length];
  const timer = useRef();
  function reset() {
    setTyped("");
    setPressed("");
    setWrong("");
  }
  function type(key) {
    clearTimeout(timer.current);
    setPressed(key);
    timer.current = setTimeout(() => setPressed(""), 190);
    setWrong("");
    if (key === "Backspace") setTyped((s) => s.slice(0, -1));
    else if (free) setTyped((s) => (s + key).slice(-18));
    else if (!done) {
      if (key === hint) setTyped((s) => s + key);
      else setWrong(key);
    }
  }
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    function keydown(e) {
      if (
        e.defaultPrevented ||
        e.metaKey ||
        e.altKey ||
        e.ctrlKey ||
        e.isComposing ||
        document.querySelector("dialog[open]") ||
        e.target.closest("input,textarea,select,[contenteditable]")
      )
        return;
      if (
        e.key === " " &&
        e.target.closest("button") &&
        e.target.matches(":focus-visible")
      )
        return;
      if (!/^[a-zA-Z0-9 ]$/.test(e.key) && e.key !== "Backspace") return;
      e.preventDefault();
      if (!e.repeat || e.key === "Backspace")
        type(e.key === "Backspace" ? e.key : e.key.toUpperCase());
    }
    window.addEventListener("keydown", keydown, true);
    return () => window.removeEventListener("keydown", keydown, true);
  });
  function keycap(key) {
    return (
      <button
        key={key}
        aria-label={label(key)}
        className={[
          "keycap",
          hint === key ? "expected" : "",
          pressed === key ? "down" : "",
          wrong === key ? "mistake" : "",
        ].join(" ")}
        onClick={(e) => {
          if (e.detail) e.currentTarget.blur();
          type(key);
        }}
      >
        {key === "Backspace" ? (
          <>
            <Delete />
            一文字消す
          </>
        ) : key === " " ? (
          <>
            <Space />
            スペース
          </>
        ) : (
          key
        )}
      </button>
    );
  }
  return (
    <div className="typing">
      <div
        className="typePrompt"
        aria-label={free ? "入力した文字" : "お手本 " + prompt}
      >
        {free ? (
          <span className="freeText">{typed || "自由に打ってみよう"}</span>
        ) : (
          [...prompt].map((char, i) => (
            <span
              key={i}
              className={
                i < typed.length
                  ? "entered"
                  : i === typed.length
                    ? "currentChar"
                    : ""
              }
            >
              {char === " " ? "␣" : char}
            </span>
          ))
        )}
      </div>
      <div className="typeFeedback" role="status">
        {free ? (
          "アルファベットや数字を入力しよう"
        ) : done ? (
          "できた！　全部の文字を入力できました。"
        ) : wrong ? (
          <>
            <strong>「{label(wrong)}」を押したよ。</strong> 次は「{label(hint)}
            」
          </>
        ) : (
          <>
            光っている「{label(hint)}」を押そう　{typed.length} /{" "}
            {prompt.length}
          </>
        )}
      </div>
      <div className="keyboard" role="group" aria-label="スクリーンキーボード">
        {rows.map((row) => (
          <div key={row} className="keyRow">
            {[...row].map(keycap)}
          </div>
        ))}
        <div className="keyRow special">
          {keycap(" ")}
          {keycap("Backspace")}
        </div>
      </div>
      <div
        className="wrap typeTools"
        onClick={(e) => {
          if (e.detail) e.target.closest("button")?.blur();
        }}
      >
        <button
          onClick={() => {
            reset();
            setFree(!free);
          }}
        >
          {free ? "練習に戻る" : "自由入力"}
        </button>
        <button onClick={reset}>打ち直す</button>
        {!free && (
          <button
            className={done ? "primary" : ""}
            onClick={() => {
              reset();
              setIndex((index + 1) % lessons.length);
            }}
          >
            次のお手本 <ArrowRight />
          </button>
        )}
      </div>
    </div>
  );
}

export function CoordinateLesson() {
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const [touch, setTouch] = useState(null);
  const pad = useRef(null);
  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect: r }]) => {
      setPoint((p) => ({
        x: Math.min(p.x, Math.floor(r.width)),
        y: Math.min(p.y, Math.floor(r.height)),
      }));
    });
    observer.observe(pad.current);
    return () => observer.disconnect();
  }, []);
  function place(x, y) {
    const r = pad.current.getBoundingClientRect();
    const p = {
      x: Math.min(Math.floor(r.width), Math.max(0, Math.round(x))),
      y: Math.min(Math.floor(r.height), Math.max(0, Math.round(y))),
    };
    setPoint(p);
    return p;
  }
  function follow(e) {
    const r = e.currentTarget.getBoundingClientRect();
    const p = place(e.clientX - r.left, e.clientY - r.top);
    if (e.type === "pointerdown") {
      e.currentTarget.setPointerCapture(e.pointerId);
      setTouch({ ...p, id: e.timeStamp });
    }
  }
  function keyboard(e) {
    const delta = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    }[e.key];
    if (!delta) return;
    e.preventDefault();
    const step = e.shiftKey ? 10 : 1;
    place(point.x + step * delta[0], point.y + step * delta[1]);
  }
  return (
    <>
      <div className="readouts">
        <div>
          <ArrowRight />
          横の位置　<strong>X = {point.x}</strong> px
        </div>
        <div>
          <ArrowDown />
          縦の位置　<strong>Y = {point.y}</strong> px
        </div>
      </div>
      <div
        ref={pad}
        className="coordinatePad"
        tabIndex={0}
        role="group"
        aria-label="座標の実験エリア。矢印キーでも移動できます"
        onKeyDown={keyboard}
        onPointerDown={follow}
        onPointerMove={follow}
      >
        <span className="origin">左上（0, 0）</span>
        <div className="xGuide" style={{ left: point.x }} />
        <div className="yGuide" style={{ top: point.y }} />
        <div className="point" style={{ left: point.x, top: point.y }} />
        {touch && (
          <div
            className="ring"
            key={touch.id}
            style={{ left: touch.x, top: touch.y }}
          />
        )}
      </div>
      <p className="axisHint">
        枠の中でマウスや指を動かそう。右に行くと <b>X</b>、下に行くと{" "}
        <strong>Y</strong> が増えるよ。
      </p>
    </>
  );
}
