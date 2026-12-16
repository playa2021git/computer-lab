import { Classroom, SourcePicker } from "./Classroom";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Cpu,
  LayoutGrid,
  Maximize,
  Settings,
  Share2,
  NotebookText,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  RotateCcw,
  RefreshCw,
  X,
  GraduationCap,
  Presentation,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { slides, chapters, pad, teaching } from "./data";
import Lab from "./Lab";
import Chip from "./Chip";
import "@fontsource/orbitron/900.css";
import "./style.css";
const route = () =>
  Math.max(
    0,
    slides.findIndex((x) => x.path === location.hash.split("?")[0]),
  );
const student = () =>
  new URLSearchParams(location.hash.split("?")[1]).get("mode") === "student";
const full = () =>
  (document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen()
  ).catch(() => alert("全画面を利用できません"));
function App() {
  const [answers, setAnswers] = useState({});
  const [originals, replace] = useState({});
  useEffect(
    () => () =>
      Object.values(originals).forEach((url) => URL.revokeObjectURL(url)),
    [originals],
  );
  const [schoolPhoto, setSchoolPhoto] = useState("");
  useEffect(
    () => () => {
      if (schoolPhoto) URL.revokeObjectURL(schoolPhoto);
    },
    [schoolPhoto],
  );
  const [i, I] = useState(route),
    [kid, K] = useState(student),
    [menu, M] = useState(""),
    [pause, P] = useState(false),
    [n, N] = useState(0),
    [key, R] = useState(0),
    [intro, J] = useState(!route()),
    [light, L] = useState(false),
    [sound, S] = useState(false),
    [reduce, D] = useState(
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    ),
    [copy, C] = useState("");
  const slide = slides[i],
    { id, c, s, title, path } = slide,
    ch = chapters[c];
  function reset(replay = false, navigation = false) {
    if (!navigation) setAnswers((prev) => ({ ...prev, [id]: undefined }));
    P(false);
    N(0);
    R((x) => x + 1);
    J(replay);
  }
  function go(x, b = kid) {
    if (slides[x]) location.hash = slides[x].path + (b ? "?mode=student" : "");
    M("");
  }
  useEffect(() => {
    function sync() {
      I(route());
      K(student());
      reset(false, true);
      M("");
    }
    if (!location.hash) history.replaceState(null, "", path);
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    function keys(e) {
      if (e.key === "Escape") {
        M("");
        return;
      }
      if (
        menu ||
        e.defaultPrevented ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)
      )
        return;
      if (e.key === " ") {
        if (e.target.closest("button") && e.target.matches(":focus-visible"))
          return;
        e.preventDefault();
        if (!i) go(1);
        else if (id === 303 || id === 903)
          document.querySelector("section button[data-step]")?.click();
        else N(n + 1);
      }
      if (e.key === "ArrowLeft") go(i - 1);
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key.toLowerCase() === "r") reset();
      if (e.key.toLowerCase() === "f") full();
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  });
  function btn(Icon, label, fn, txt = false, cls = "", disabled = false) {
    return (
      <button
        title={label}
        aria-label={label}
        disabled={disabled}
        className={cls}
        onClick={fn}
      >
        <Icon />
        {txt && <span>{label}</span>}
      </button>
    );
  }
  const link = location.href.split("#")[0] + path;
  function share(url, label) {
    return (
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            C(label);
          } catch {
            prompt("URLをコピー", url);
          }
        }}
      >
        {copy === label ? "コピーしました" : label}
      </button>
    );
  }
  return (
    <div
      className={
        "app " +
        (light ? "light " : "") +
        (pause ? "paused " : "") +
        (reduce ? "reduce" : "")
      }
    >
      <header>
        <button className="brand" onClick={() => go(0)}>
          <Cpu /> COMPUTER LAB
        </button>
        <i />
        {btn(LayoutGrid, "章一覧", () => M("章一覧"), true)}
        <div className="grow" />
        <button className="mode" onClick={() => M("表示モード")}>
          {kid ? <GraduationCap /> : <Presentation />}
          {kid ? "生徒" : "教員"}モード
          <ChevronDown size={15} />
        </button>
        {!kid && btn(NotebookText, "教員用解説", () => M("教員用解説"))}
        {btn(
          Share2,
          "共有",
          () => {
            C("");
            M("共有");
          },
          true,
        )}
        <i />
        {btn(Settings, "設定", () => M("設定"))}
        {btn(Maximize, "全画面", full)}
      </header>
      <Classroom.Provider value={kid ? {} : originals}>
        <main key={i + "-" + key}>
          {!i ? (
            <Cover
              {...{
                pause,
                play: intro && !reduce,
                skip: () => J(false),
                start: () => go(1),
              }}
            />
          ) : (
            <section
              data-id={id}
              data-stage={Math.min(n, 2)}
              style={
                id === 112
                  ? {
                      "--fugaku": `url("${(!kid && originals.fugaku) || new URL("./lesson/fugaku.png", document.baseURI).href}")`,
                    }
                  : undefined
              }
              data-motion={slide.motion.join(" ")}
            >
              <small>
                CHAPTER {pad(c + 1)}　 /　{ch[0]}　 ·　{slide.type}
                {id === 112 && (kid || !originals.fugaku)
                  ? "　·　AI生成図"
                  : ""}
              </small>
              <h1>
                {id >= 103 && id <= 111 && id !== 107 && !n
                  ? "この機器の名前は？"
                  : id === 107 && n >= 3
                    ? "言葉の足し算の答え"
                    : title}
              </h1>
              <Lab
                {...{
                  id,
                  n,
                  N,
                  pause,
                  kid,
                  sound,
                  S,
                  reduce,
                  answers,
                  setAnswers,
                  schoolPhoto,
                  next: () => go(i + 1),
                }}
              />
            </section>
          )}
        </main>
      </Classroom.Provider>
      <footer>
        <div className="row">
          {btn(pause ? Play : Pause, pause ? "再生" : "一時停止", () =>
            P(!pause),
          )}
          {btn(RotateCcw, "再実行", () => reset(true))}
          <i />
          {btn(RefreshCw, "リセット", () => reset(), true)}
        </div>
        <button className="progress" onClick={() => M("章一覧")}>
          <b>CHAPTER {pad(c + 1)}</b>
          <span>{ch[0]}</span>
        </button>
        <div className="row">
          <strong>
            {pad(s + 1)}{" "}
            <em>/ {pad(slides.filter((x) => x.c === c).length)}</em>
          </strong>
          {btn(ChevronLeft, "前へ", () => go(i - 1), false, "box", !i)}
          {btn(
            ChevronRight,
            "次へ",
            () => go(i + 1),
            true,
            "box forward",
            i === slides.length - 1,
          )}
        </div>
        <div className="track">
          <div style={{ width: (100 * (i + 1)) / slides.length + "%" }} />
        </div>
      </footer>
      {menu && (
        <dialog
          ref={(d) => {
            if (d && !d.open) d.showModal();
          }}
          onCancel={() => M("")}
          onClick={(e) => {
            if (e.target === e.currentTarget) M("");
          }}
        >
          <article>
            <div className="row">
              <h2>{menu}</h2>
              <div className="grow" />
              {btn(X, "閉じる", () => M(""))}
            </div>
            {menu === "章一覧" ? (
              chapters.map(([name], a) => (
                <details key={name} open={a === c}>
                  <summary>
                    {pad(a + 1)}　{name}
                  </summary>
                  {slides.map(
                    (x, j) =>
                      x.c === a && (
                        <button
                          key={j}
                          className={j === i ? "active" : ""}
                          onClick={() => go(j)}
                        >
                          {pad(x.s + 1)}　{x.title}
                        </button>
                      ),
                  )}
                </details>
              ))
            ) : menu === "表示モード" ? (
              <>
                <button onClick={() => go(i, false)}>教員モード</button>
                <button onClick={() => go(i, true)}>生徒モード</button>
              </>
            ) : menu === "共有" ? (
              <center>
                <QRCodeSVG
                  value={link + "?mode=student"}
                  size={210}
                  marginSize={4}
                />
                <p>生徒用 QRコード</p>
                {share(link + "?mode=student", "生徒用URLをコピー")}
                {share(location.href, "現在のURLをコピー")}
              </center>
            ) : menu === "設定" ? (
              <>
                <button onClick={() => L(!light)}>
                  配色　{light ? "ライト" : "ダーク"}
                </button>
                <button onClick={() => S(!sound)}>
                  音声　{sound ? "ON" : "OFF"}
                </button>
                <button onClick={() => D(!reduce)}>
                  演出軽減　{reduce ? "ON" : "OFF"}
                </button>
                {!kid && (
                  <SourcePicker loaded={!!originals.ram} replace={replace} />
                )}
                <p>← → 移動　Space 段階表示　F 全画面　R リセット</p>
              </>
            ) : (
              <>
                <b>
                  {id === 107
                    ? "Smart を日本語にすると？"
                    : id === 201
                      ? "アプリを更新したら、レンズの数も増えるかな？"
                      : (teaching[id]?.[0] ?? ch[2])}
                </b>
                <p>
                  {id === 107
                    ? "この文脈での意味は「賢い」です。計算・判断は機器の働きの例です。Phone は「電話」。二つの意味を確認してから名前を予想させましょう。"
                    : id === 201
                      ? "硬い・柔らかいは変えやすさのたとえです。ハードウェアも交換・増設できる場合があります。パッチは不具合などを修正するための更新です。"
                      : (teaching[id]?.[1] ?? ch[3])}
                </p>
                {id === 105 && (
                  <>
                    <p>
                      HP Fortis Flip G1m Chromebook
                      の写真を、このタブだけで表示できます。画像は送信されません。
                    </p>
                    <label className="referenceFile">
                      学校の端末の写真を選ぶ
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            setSchoolPhoto(URL.createObjectURL(file));
                            M("");
                          }
                        }}
                      />
                    </label>
                    {schoolPhoto && (
                      <button onClick={() => setSchoolPhoto("")}>
                        参考写真に戻す
                      </button>
                    )}
                  </>
                )}
                原資料 p.{ch[1]}
              </>
            )}
          </article>
        </dialog>
      )}
    </div>
  );
}
function Cover({ play, pause, skip, start }) {
  const [t, T] = useState(0);
  useEffect(() => {
    if (!play || pause || t >= 39) return;
    let a = setTimeout(() => T(t + 1), 60);
    return () => clearTimeout(a);
  }, [play, pause, t]);
  function word(w, k) {
    return [...w].map((a, j) => (
      <span key={j}>
        {play && t < 2 + (k + j) * 1.7
          ? String.fromCharCode(65 + ((t * 7 + j * 11) % 26))
          : a}
      </span>
    ));
  }
  return (
    <div className={"cover " + (play ? "intro" : "")}>
      <Chip />
      <div className="hero">
        <small>中学校 技術科　 /　情報の技術</small>
        <h1 aria-label="COMPUTER LAB">
          {word("COMPUTER", 0)}
          <br />
          <b>{word("LAB", 8)}</b>
        </h1>
        <h2>コンピュータのしくみ</h2>
        <p>見て、触って、理解する。</p>
        <button className="primary" onClick={start}>
          学習をはじめる <ArrowRight />
        </button>
        {play && t < 39 && <button onClick={skip}>スキップ</button>}
      </div>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
