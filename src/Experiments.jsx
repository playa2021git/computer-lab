import { Material } from "./Material";
import React, { useState, useRef } from "react";
import { Range, Tabs, useTick } from "./ui";
const apps = [
  ["ブラウザ", 2, 12, "../photos/super.jpg"],
  ["文書作成", 1, 8],
  ["ゲーム", 4, 51, "console"],
  ["動画編集", 6, 57, "../photos/desktop.jpg"],
];
export function Computer({ pause }) {
  const [opened, open] = useState([0]),
    [ram, size] = useState(1),
    [history, record] = useState([]);
  const cap = [4, 8, 16, 32][ram],
    need = opened.reduce((n, i) => n + apps[i][1], 2),
    cpu = Math.min(
      100,
      opened.reduce((n, i) => n + apps[i][2], 5),
    );
  const full = need > cap,
    busy = cpu === 100;
  useTick(() => record((h) => [...h.slice(-29), cpu]), pause ? null : 400);
  function toggle(i) {
    open(opened.includes(i) ? opened.filter((a) => a !== i) : [...opened, i]);
  }
  return (
    <>
      <div className="winPC">
        <div className="workArea">
          {opened.map((i) => (
            <div key={i} className="windowApp">
              <div>
                {apps[i][0]}
                <button
                  aria-label={apps[i][0] + "を閉じる"}
                  onClick={() => toggle(i)}
                >
                  ×
                </button>
              </div>
              {i === 1 ? (
                <div className="reportPage">
                  技術レポート
                  <br />
                  身近なコンピュータ
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : (
                <Material
                  src={i === 2 ? "console" : "./lesson/" + apps[i][3]}
                  alt=""
                />
              )}
              {i === 0 && <span>検索　スーパーコンピュータ</span>}
              {i === 3 && <div className="timeline" />}
            </div>
          ))}
        </div>
        <div className="taskManager">
          <strong>タスク マネージャー</strong>
          <div>
            CPU使用率　{cpu}% {busy && <span>処理が追いつかない！</span>}
          </div>
          <svg
            viewBox="0 0 300 60"
            preserveAspectRatio="none"
            aria-label="CPU使用率の推移"
          >
            <polygon
              points={
                "0,60 " +
                [...Array(30 - history.length).fill(0), ...history, cpu]
                  .map((v, i) => i * 10 + "," + (59 - v * 0.58))
                  .join(" ") +
                " 300,60"
              }
              fill={busy ? "#fc696880" : "#47aef977"}
              stroke={busy ? "#ca2920" : "#0070c6"}
            />
          </svg>
          <div>
            メモリ　{Math.min(need, cap)} / {cap} GB
          </div>
          <div className="ramMeter">
            <div
              style={{
                width: Math.min(100, (need / cap) * 100) + "%",
                background: full ? "#c32a29" : "#7654d8",
              }}
            />
          </div>
          {full ? (
            <span>RAM不足　あと{need - cap} GB必要</span>
          ) : (
            "空き " + (cap - need) + " GB"
          )}
          <p>SSDの使用量　108 / 256 GB</p>
        </div>
      </div>
      <div className="wrap">
        {apps.map(([name], i) => (
          <button
            key={i}
            className={opened.includes(i) ? "active" : ""}
            onClick={() => toggle(i)}
          >
            {name}　{opened.includes(i) ? "終了" : "起動"}
          </button>
        ))}
      </div>
      <div className="wrap">
        RAM
        <Tabs labels={["4 GB", "8 GB", "16 GB", "32 GB"]} v={ram} set={size} />
      </div>
      <em>
        数値はOSの分も含めた授業用の例です。
        {full
          ? "RAMを増やしてみよう。"
          : busy
            ? "CPUの負荷を下げるにはアプリを閉じよう。"
            : "アプリの起動と終了で、何が変わる？"}
      </em>
    </>
  );
}

export function Touch() {
  const ref = useRef(),
    [pt, move] = useState(null),
    [color, set] = useState(0);
  function draw(e, start) {
    const canvas = ref.current,
      rect = canvas.getBoundingClientRect(),
      ctx = canvas.getContext("2d");
    const x = Math.round(((e.clientX - rect.left) * 900) / rect.width),
      y = Math.round(((e.clientY - rect.top) * 500) / rect.height);
    if (start) {
      canvas.setPointerCapture(e.pointerId);
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = ["#28eafa", "#ffbd50", "#ff6092"][color];
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    move([x, y]);
  }
  return (
    <>
      <div className="labPair">
        <div className="drawing">
          <canvas
            ref={ref}
            width="900"
            height="500"
            aria-label="指で線を描く画面"
            onPointerDown={(e) => draw(e, true)}
            onPointerMove={(e) => draw(e, false)}
          />
          {!pt && <span>ここに指やマウスで絵を描こう</span>}
        </div>
        <div>
          {pt ? (
            <>
              <b>入力　触れた位置を読む</b>
              <h2>
                X {pt[0]}　Y {pt[1]}
              </h2>
              <b>出力　指の動きに合わせて線を描く</b>
              <p>1つの画面が入力と出力の両方を担当！</p>
            </>
          ) : (
            <>
              <PicPhone />
              <p>
                画面に線を引くとき、
                <br />
                画面は何を受け取り、何を表示する？
              </p>
            </>
          )}
        </div>
      </div>
      <div className="wrap">
        <Tabs labels={["水色", "オレンジ", "ピンク"]} v={color} set={set} />
        <button
          onClick={() => {
            ref.current.getContext("2d").clearRect(0, 0, 900, 500);
            move(null);
          }}
        >
          消す
        </button>
      </div>
    </>
  );
}
function PicPhone() {
  return (
    <Material
      style={{ height: "17vh", width: "10vh" }}
      src="handset"
      alt="スマートフォン"
    />
  );
}

export function Climate({ id, pause }) {
  const auto = id === 805,
    [winter, season] = useState(id === 804),
    [temp, measure] = useState(winter ? 10 : 34),
    [target, set] = useState(winter ? 20 : auto ? 24 : 26),
    [run, power] = useState(false),
    [points, log] = useState([temp]);
  const delta = target - temp,
    mode = auto ? "自動" : winter ? "暖房" : "冷房";
  const action = !run
    ? "停止"
    : delta === 0
      ? "設定温度を維持"
      : delta > 0
        ? auto || winter
          ? "暖房"
          : "冷房を一時停止"
        : auto || !winter
          ? "冷房"
          : "暖房を一時停止";
  const moving = action === "冷房" || action === "暖房";
  useTick(
    () => {
      const next = temp + Math.sign(delta);
      measure(next);
      log((h) => [...h.slice(-29), next]);
    },
    moving && !pause ? 550 : null,
  );
  const y = (t) => 106 - (t - 8) * 3.5;
  return (
    <>
      <div className="labPair climate">
        <div className="room">
          <Material src="climate" alt="エアコンとリモコン" />
          <h2>
            室温 {temp}℃　<b>{action}</b>
          </h2>
          <svg viewBox="0 0 320 115" aria-label="室温の変化">
            <path
              stroke="currentColor"
              opacity=".4"
              d="M4 4V110H315"
              fill="none"
            />
            <path
              stroke="currentColor"
              strokeDasharray="5 4"
              d={"M4 " + y(target) + "H315"}
            />
            <polyline
              points={points
                .map((t, i) => [i * 10 + 5, y(t)].join(","))
                .join(" ")}
              stroke={winter ? "#ff9040" : "#29b2ef"}
              strokeWidth="4"
              fill="none"
            />
          </svg>
          実線は室温、破線は設定温度。右に進むほど時間がたつ。
        </div>
        <div>
          {auto && (
            <Tabs
              labels={["夏 34℃", "冬 10℃"]}
              v={+winter}
              set={(i) => {
                season(!!i);
                measure(i ? 10 : 34);
                log([i ? 10 : 34]);
              }}
            />
          )}
          <h2>設定温度　{target}℃</h2>
          <Range name="設定" min={16} max={30} v={target} set={set} unit="℃" />
          <button className="primary" onClick={() => power(!run)}>
            {run ? "停止" : mode + "ボタン"}
          </button>
          <p>
            {auto
              ? "同じ設定温度で夏と冬を切り替えてみよう。"
              : winter
                ? "室温が設定温度より低いときに部屋を暖める。"
                : "室温が設定温度より高いときに部屋を冷やす。"}
          </p>
        </div>
      </div>
      <em>
        {auto
          ? "室温と設定温度を比べて冷房・暖房を選ぶ例。機種によって動作は異なる。"
          : "室温の変化を早送りで表示しています。"}
      </em>
    </>
  );
}
