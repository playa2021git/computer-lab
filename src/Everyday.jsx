import { Classroom } from "./Classroom";
import { Material } from "./Material";
import React, { useState } from "react";
import { Range, Tabs, Reveal, Pic } from "./ui";
import { PixelLab, Control, Vending } from "./Processor";
import { Computer, Touch, Climate } from "./Experiments";
import "./everyday.css";

const storage = [
  [
    "ram",
    "データを高速で出し入れ。",
    "使っているアプリや書きかけの文章を一時的に置く。",
    "電源を切ると内容は消える。",
  ],
  [
    "ssd",
    "ノートPCの中にある保存場所。",
    "写真やアプリを、基板の上のチップに記録する。",
    "電源を切っても残る。",
  ],
  [
    "hdd",
    "どこにデータを書き込む？",
    "銀色の円盤を回し、アームの先で読み書きする。",
    "録画番組などを保存できる。",
  ],
  [
    "sd",
    "写真をどこに保存する？",
    "デジタルカメラから取り出して、写真をパソコンに移せる。",
    "小さな仲間に microSDカードがある。",
  ],
  [
    "./lesson/usb.png",
    "作品を別のパソコンに運ぶ。",
    "USB端子に差し込み、ファイルをコピーする。",
    "取り外しても作品は残る。",
  ],
  [
    "dvd",
    "円盤にデータを記録。",
    "CDやDVDにレーザー光を当てて、音楽や映像を読み出す。",
    "円盤を出し入れする機器がドライブ。",
  ],
];
const sensors = [
  ["温度", "mcp9808.jpg", "エアコン", "部屋が暑ければ冷房を強くする。"],
  ["照度", "bh1750.jpg", "スマホ", "外が明るいと画面を明るくする。"],
  ["距離", "vl53l0x.jpg", "ロボット掃除機", "壁に近づくと向きを変える。"],
  ["加速度", "mpu6050.jpg", "スマホ", "重力の向きから傾きを調べ、画面を回す。"],
  ["マイク", "mic", "録音", "空気の振動を電気信号に変える。"],
  ["カメラ", "webcam", "撮影", "光を取り込んで画像にする。"],
];
function Sensors({ lab }) {
  const [i, set] = useState(0),
    [v, change] = useState(30);
  const [name, file, product, what] = sensors[i];
  const results = [
    v > 26 ? "冷房を強める" : "冷房を休む",
    v < 300 ? "画面を暗くする" : "画面を明るくする",
    v <= 15 ? "止まって向きを変える" : "前へ進む",
    v > 45 ? "画面を横向きにする" : "画面を縦向きにする",
  ];
  return (
    <>
      <Tabs
        labels={sensors.slice(0, lab ? 4 : 6).map((s) => s[0])}
        v={i}
        set={(j) => {
          set(j);
          change([30, 500, 50, 0][j] ?? 0);
        }}
      />
      <div className="labPair">
        <Material
          src={file.endsWith(".jpg") ? "./lesson/" + file : file}
          alt={name + "の機器"}
        />
        <div>
          <b>{product}</b>
          {!lab ? (
            <>
              <h2>
                {name}
                {i < 4 ? "センサ" : ""}
              </h2>
              {what}
            </>
          ) : (
            <>
              <h2>{results[i]}</h2>
              <div
                className="sensorExample"
                style={{
                  filter:
                    i === 1 ? "brightness(" + (0.25 + v / 900) + ")" : "none",
                  transform: i === 3 ? "rotate(" + v + "deg)" : "none",
                }}
              >
                <Pic i={[39, 3, 38, 3][i]} size={4} />
                {i === 2 ? (
                  <span
                    style={{
                      width: v + "%",
                      borderRight: "5px solid",
                      background: "linear-gradient(90deg,var(--a),transparent)",
                      height: "1em",
                    }}
                  />
                ) : null}
              </div>
              <p>
                {
                  [
                    "冷房の設定は26℃",
                    "300 lx で切り替え",
                    "壁まで15 cm で停止",
                    "基準は縦向きの0°",
                  ][i]
                }
              </p>
            </>
          )}
        </div>
      </div>
      {lab && (
        <>
          <Range
            name={["室温", "明るさ", "壁まで", "傾き"][i]}
            v={v}
            set={change}
            max={[50, 1000, 100, 90][i]}
            unit={["℃", " lx", " cm", "°"][i]}
          />
          <em>センサの値を変えて試す学習用モデル</em>
        </>
      )}
    </>
  );
}
const os = [
  ["Windows", "windows11.svg", "パソコン"],
  ["iOS", "apple.svg", "iPhone"],
  ["Android", "android.svg", "スマホやタブレット"],
  ["ChromeOS", "../photos/chromebook.jpg", "学校の Chromebook"],
  ["macOS", "apple.svg", "Mac"],
];
function Software({ catalog }) {
  const [i, set] = useState(0);
  const originals = React.useContext(Classroom);
  const logo = (index) =>
    originals[["windows", "ios", "android"][index]] ||
    "./lesson/" + os[index][1];
  if (catalog)
    return (
      <>
        <Tabs labels={os.map((o) => o[0])} v={i} set={set} />
        <div className="labPair">
          <img src={logo(i)} alt={os[i][0]} />
          <div>
            {os[i][2]} を動かす基本ソフトウェア<h2>{os[i][0]}</h2>
          </div>
        </div>
      </>
    );
  return (
    <div className="software">
      {["基本ソフトウェア（OS）", "応用ソフトウェア（アプリ）"].map(
        (name, j) => (
          <div key={j}>
            <h2>{name}</h2>
            <div>
              {j ? (
                <Material src="apps" alt="文書作成や撮影のアプリ" />
              ) : (
                os
                  .slice(0, 3)
                  .map(([alt], index) => (
                    <img key={alt} alt={alt} src={logo(index)} />
                  ))
              )}
            </div>
            <b>{j ? "文書作成・撮影・音楽" : "Windows ・ iOS ・ Android"}</b>
            <p>
              {j
                ? "使う人の目的に合わせて働く。"
                : "機器を管理し、アプリを動かす。"}
            </p>
          </div>
        ),
      )}
    </div>
  );
}
export function Everyday(p) {
  const { id, n, N } = p,
    [i, set] = useState(0);
  if (id >= 601 && id <= 606) {
    const [file, title, body, detail] = storage[id - 601];
    return (
      <div className="labPair">
        <Material
          src={file.endsWith(".jpg") ? "./lesson/" + file : file}
          alt={title}
        />
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
          <b>{detail}</b>
        </div>
      </div>
    );
  }
  switch (id) {
    case 401:
    case 701: {
      const input = id === 401;
      const items = input
        ? [
            [17, "キーボード", "キーを押して文字を送る"],
            [18, "マウス", "動かした向きと量を送る"],
            [11, "カメラ", "映像を取り込む"],
            [12, "マイク", "声を取り込む"],
          ]
        : [
            [1, "ディスプレイ", "画面に映す"],
            [20, "プリンター", "紙に印刷する"],
            [19, "スピーカー", "音を鳴らす"],
          ];
      return (
        <>
          <h2>
            {input
              ? "データや指令をコンピュータに送る。"
              : "処理した結果を外に伝える。"}
          </h2>
          <div className="realRow">
            {items.map(([index, label, text]) => (
              <div key={index}>
                <Pic i={index} size={9} />
                <b>{label}</b>
                {text}
              </div>
            ))}
          </div>
        </>
      );
    }
    case 404:
    case 405:
      return <Sensors lab={id === 405} />;
    case 406:
      return (
        <>
          <Pic i={13} size={9} />
          <Reveal
            {...p}
            label="答えを見る"
            steps={[
              "人の操作のほかに、温度・明るさ・距離も入力。",
              "音や画像もデータとして取り込める。",
            ]}
          />
        </>
      );
    case 501:
    case 609:
      return (
        <>
          <div className="labPair">
            <Material
              src={id === 609 ? "soc" : ["intel", "amd"][i]}
              alt="プロセッサの例"
            />
            <div>
              {id === 501 ? (
                <>
                  <h2>CPUの２つの働き</h2>
                  <p>
                    <b>演算</b>　計算したり比べたりする。
                  </p>
                  <p>
                    <b>制御</b>　各装置に指令を出す。
                  </p>
                </>
              ) : (
                <>
                  <h2>SoCとは？</h2>１つのチップに機能をまとめたもの。
                  <p>
                    <b>CPU</b>　演算と制御
                  </p>
                  <p>
                    <b>GPU</b>　画像などの並列処理
                  </p>
                  <p>
                    <b>NPU</b>　AIの計算
                  </p>
                </>
              )}
            </div>
          </div>
          {id === 501 ? (
            <Tabs labels={["Intel Core", "AMD Ryzen"]} v={i} set={set} />
          ) : (
            <p>スマホの例　Snapdragon や Apple の Aシリーズ</p>
          )}
        </>
      );
    case 502:
      return <PixelLab />;
    case 503:
    case 702:
      return <Control {...p} />;
    case 504:
      return <Vending />;
    case 607:
      return (
        <>
          <div className="deskPhoto">
            <img
              src="./lesson/desks.png"
              alt="狭い机はノートでいっぱい。広い机には教科書、辞書、Chromebookも広がる。"
            />
            <div>
              <b>狭い机はノートでいっぱい</b>
              <b>広い机は資料も広げられる</b>
            </div>
          </div>
          <p className="bigLesson">
            机（RAM）が広いと、同時に使える資料が増える。
          </p>
          <em>左右のノートは同じ大きさ。資料をしまう本棚がSSD。　AI生成図</em>
        </>
      );
    case 608:
      return <Computer />;
    case 703:
      return <Touch />;
    case 801:
      return (
        <>
          <div className="labPair">
            <Material
              src={["climate", "blower", "control"][i]}
              alt="エアコンの外観と内部"
            />
            <div>
              <h2>
                {
                  [
                    "リモコンを押すと？",
                    "どこから風が出る？",
                    "中にコンピュータがある！",
                  ][i]
                }
              </h2>
              {
                [
                  "設定温度を本体に送る。",
                  "奥のファンが回り、下の吹き出し口から風が出る。",
                  "基板の上のマイコンが、室温と設定温度を比べる。",
                ][i]
              }
            </div>
          </div>
          <Tabs labels={["外観", "カバーの内側", "制御基板"]} v={i} set={set} />
        </>
      );
    case 802:
      return (
        <>
          <div className="realRow">
            {["S　センサ", "C　コンピュータ", "A　動かす装置"].map((t, j) => (
              <div key={j}>
                <Material
                  src={["./lesson/mcp9808.jpg", "control", "blower"][j]}
                  alt=""
                />
                <b>{t}</b>
                {["室温を測る", "設定温度と比べる", "ファンなどを動かす"][j]}
              </div>
            ))}
          </div>
          <h2>室温が変わる → また測る</h2>
        </>
      );
    case 803:
    case 804:
    case 805:
      return <Climate {...p} />;
    case 901:
    case 904:
      return <Software catalog={id === 904} />;
  }
}
