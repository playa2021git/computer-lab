import { Classroom } from "./Classroom";
import { Material } from "./Material";
import React, { useState } from "react";
import { MousePointer2 } from "lucide-react";

async function loadReference(file) {
  if (!file) return null;
  if (file.type === "image/jpeg" || file.type === "image/png")
    return URL.createObjectURL(file);
  // Page 13 of the supplied 2023 PDF contains an unmodified JPEG stream.
  // Read only this byte range, and confirm the image before displaying it.
  const block = file.slice(2008626, 2008626 + 71224, "image/jpeg");
  const hash = await crypto.subtle.digest("SHA-256", await block.arrayBuffer());
  const digest = Array.from(new Uint8Array(hash), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
  if (
    digest !==
    "e8ce6fd0a679ef9482f788c430e2bc3bec02459767dc28d950e28d06709080ea"
  )
    throw Error();
  return URL.createObjectURL(block);
}
export function Inside({ n, N, kid }) {
  const [error, setError] = useState(false);
  const [custom, setCustom] = useState(null);
  const [reference, showReference] = useState(false);
  React.useEffect(
    () => () => {
      if (custom) URL.revokeObjectURL(custom.url);
    },
    [custom],
  );
  const show = n > 0;
  const source = React.useContext(Classroom);
  async function choose(e) {
    try {
      const url = await loadReference(e.target.files[0]);
      if (!url) return;
      setCustom({ url, pdf: e.target.files[0].type === "application/pdf" });
      showReference(true);
      setError(false);
      N(1);
    } catch {
      setError(true);
    }
  }
  return (
    <>
      {show && reference && !kid && (custom || source.inside) ? (
        <img
          className={"teardown " + (!custom || custom.pdf ? "pdfPhoto" : "")}
          src={custom?.url || source.inside}
          alt="参考資料の分解写真"
        />
      ) : (
        <div className={"phoneAssembly teardown" + (show ? " opened" : "")}>
          <Material src="phoneBody" alt="カメラと電池が入った本体" />
          <Material src="phoneFace" alt="ディスプレイ" />
        </div>
      )}
      <p className="lessonLine">
        {!show
          ? "画面の下には、何が入っているだろう？"
          : reference && !kid
            ? "別の実機の写真でも、電池を探してみよう。"
            : "左は画面。右の本体にある大きな黒い部品が電池だよ。"}
      </p>
      <div className="wrap">
        <button
          className="primary"
          onClick={() => {
            showReference(false);
            N(show ? 0 : 1);
          }}
        >
          {show ? "外観に戻る" : "内部を見る"}
        </button>
        {!kid && show && (custom || source.inside) && (
          <button onClick={() => showReference(!reference)}>
            {reference ? "模型に戻る" : "実機の参考写真を見る"}
          </button>
        )}
        {!kid && (
          <label className="referenceFile">
            参考写真を選ぶ
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={choose}
            />
          </label>
        )}
      </div>
      <em>
        {error
          ? "「2023コンピュータの仕組み.pdf」または写真を選んでください。"
          : "画面を取り外せる学習用の模型です。実物は分解しないでください。"}
      </em>
    </>
  );
}

const steps = [
  ["入力装置", "マウスが、どちらにどれだけ動いたかを伝える。"],
  ["記憶装置", "メモリには、矢印の今の位置が入っている。"],
  ["中央処理装置", "CPUが、動いた分をもとに次の位置を計算する。"],
  ["出力装置", "画面に、移動した矢印が表示される。"],
];
export function MouseLesson({ n, N, pause }) {
  const [point, setPoint] = useState([32, 54]);
  const [hit, setHit] = useState(false);
  const step = n % 5;
  function move(x, y) {
    if (pause) return;
    setPoint([Math.max(0, Math.min(x, 100)), Math.max(0, Math.min(y, 100))]);
    setHit(false);
  }
  function follow(e) {
    const r = e.currentTarget.getBoundingClientRect();
    move(
      (100 * (e.clientX - r.left)) / r.width,
      (100 * (e.clientY - r.top)) / r.height,
    );
  }
  function arrows(e) {
    if (e.key === "Enter" && placed && !pause) {
      setHit(true);
      return;
    }
    const delta = {
      ArrowLeft: [-4, 0],
      ArrowRight: [4, 0],
      ArrowUp: [0, -4],
      ArrowDown: [0, 4],
    }[e.key];
    if (delta) {
      e.preventDefault();
      e.stopPropagation();
      move(point[0] + delta[0], point[1] + delta[1]);
    }
  }
  const [x, y] = point;
  const placed = Math.hypot((x - 74) * 1.5, y - 28) < 11;
  return (
    <>
      <div className="mouseLesson">
        <div
          className="mouseDesk"
          role="slider"
          tabIndex="0"
          aria-label="マウスを動かす"
          aria-valuetext={"横 " + Math.round(x) + " 縦 " + Math.round(y)}
          aria-valuenow={Math.round(x)}
          onKeyDown={arrows}
          onPointerMove={follow}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            follow(e);
          }}
          onClick={() => {
            if (placed && !pause) setHit(true);
          }}
        >
          <div
            className="mousePhoto"
            style={{ left: 16 + x * 0.68 + "%", top: 18 + y * 0.64 + "%" }}
          >
            <Material src="mouse" alt="マウス" />
          </div>
        </div>
        <div className="deskScreen">
          <img src="./photos/desktop.jpg" alt="パソコンの画面" />
          <div className="monitorArea">
            <span className={placed ? "target reached" : "target"}>
              {hit ? "✓" : ""}
            </span>
            <MousePointer2
              fill="white"
              stroke="black"
              style={{ left: x + "%", top: y + "%" }}
            />
          </div>
        </div>
      </div>
      <div className="mouseHint" aria-live="polite">
        {step ? (
          <>
            <b>{steps[step - 1][0]}</b>　{steps[step - 1][1]}
          </>
        ) : hit ? (
          "できた！　手の動きが画面に伝わったね。"
        ) : placed ? (
          "クリック、タップ、または Enter！"
        ) : (
          "マウスの画像を動かして、画面の矢印を丸に合わせよう。"
        )}
      </div>
      <button className="primary" onClick={() => N((step + 1) % 5)}>
        {step === 0
          ? "矢印が動くしくみを見る"
          : step === 4
            ? "もう一度やってみる"
            : "次へ進む　" + step + " / 4"}
      </button>
    </>
  );
}
