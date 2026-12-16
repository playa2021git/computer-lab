import { Classroom } from "./Classroom";
import { Material } from "./Material";
import React, { useState } from "react";
import { Tabs, Reveal, Pic } from "./ui";
import { PixelLab, Control, Vending } from "./Processor";
import { Computer, Touch, Climate } from "./Experiments";
import "./everyday.css";

const storage = [
  [
    "ram",
    "作業中のデータをすばやく読み書きする。",
    "使っているアプリや書きかけの文章を一時的に置く。",
    "電源を切ると内容は消える。",
  ],
  [
    "ssd",
    "データを電子部品に保存する。",
    "写真やアプリを、基板の上のチップに記録する。",
    "電源を切ってもデータは残る。",
  ],
  [
    "hdd",
    "どこにデータを書き込む？",
    "円盤を回し、アームの先のヘッドで磁気を使って読み書きする。",
    "録画したテレビ番組などを保存できる。",
  ],
  [
    "sd",
    "小さなメモリーカードに保存する。",
    "デジタルカメラから取り出して、写真をパソコンに移せる。",
    "小型のSDカードをmicroSDカードと呼ぶ。",
  ],
  [
    "./lesson/usb.png",
    "作品を別のパソコンに移すには？",
    "USB端子に差し込み、ファイルをコピーする。",
    "別のパソコンに差すと、作品を開ける。",
  ],
  [
    "dvd",
    "光でデータを読み取る。",
    "CDやDVDにレーザー光を当てて、音楽や映像を読み出す。",
    "ディスクを読み取る機器をドライブと呼ぶ。",
  ],
];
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
            <h2>
              {os[i][2]}の<b>{os[i][0]}</b>
            </h2>
            <p>OSは機器を管理し、アプリが使えるようにする。</p>
            <p>例えば、動画アプリの音をスピーカーやイヤホンに送る。</p>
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
                <Material src="apps" alt="スマホのアプリ一覧" />
              ) : (
                os
                  .slice(0, 3)
                  .map(([alt], index) => (
                    <img key={alt} alt={alt} src={logo(index)} />
                  ))
              )}
            </div>
            <b>{j ? "カメラ・写真・音楽" : "Windows ・ iOS ・ Android"}</b>
            <p>
              {j
                ? "写真を撮る、音楽を聴くなどの目的に合わせて使う。"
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
  const photos = React.useContext(Classroom);
  if (id >= 601 && id <= 606) {
    const [file, title, body, detail] = storage[id - 601];
    return (
      <div className="labPair">
        <Material
          src={id === 604 && !photos.sd ? "./lesson/sd-cards.png" : file}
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
      return (
        <div className="labPair">
          <Material
            src={input ? "keyboard" : "display"}
            alt={input ? "キーボード" : "ディスプレイ"}
          />
          <div>
            <h2>
              {input
                ? "人の操作をコンピュータに伝える。"
                : "コンピュータの処理結果を人に伝える。"}
            </h2>
            <p>
              {input
                ? "例えば「A」を押すと、そのキーの情報がパソコンに届く。"
                : "文字を入力すると、ディスプレイにその文字が映る。"}
            </p>
          </div>
        </div>
      );
    }
    case 407:
    case 408:
      return (
        <div className="labPair">
          <Material
            src={id === 407 ? "mic" : "webcam"}
            alt={id === 407 ? "マイク" : "カメラ"}
          />
          <div>
            <h2>{id === 407 ? "声を録音する" : "映像を撮影する"}</h2>
            <p>
              {id === 407
                ? "マイクは、声による空気の振動を電気信号に変える。"
                : "カメラはレンズから入った光を電気信号に変え、画像のデータを作る。"}
            </p>
          </div>
        </div>
      );
    case 406:
      return (
        <>
          <Pic i={11} size={9} />
          <Reveal
            {...p}
            label="答えを見る"
            steps={[
              "キーを押したり、マウスを動かしたりする操作が入力になる。",
              "マイクで音を、カメラで映像を取り込むことも入力だ。",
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
                  <h2>CPUの2つの働き</h2>
                  <p>
                    <b>演算</b>　計算したり比べたりする。
                  </p>
                  <p>
                    <b>制御</b>　各装置に指令を出す。
                  </p>
                </>
              ) : (
                <>
                  <h2>SoCとは？</h2>いくつもの機能を1つのチップにまとめたもの。
                  <p>
                    <b>CPU</b>　演算と制御
                  </p>
                  <p>
                    <b>GPU</b>　画像などの計算を同時に進める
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
    case 704:
    case 705:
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
              <b>狭い机にはノートだけ</b>
              <b>広い机には資料も置ける</b>
            </div>
          </div>
          <p className="bigLesson">
            机（RAM）が広いと、同時に使える資料が増える。
          </p>
          <em>
            資料をしまう本棚は、データを保存するSSDにあたる。（AI生成画像）
          </em>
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
                    "リモコンの温度ボタンを押すと？",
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
            {["① センサ", "② コンピュータ", "③ モーター"].map((t, j) => (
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
    case 905:
      return <AppLesson />;
    case 901:
    case 904:
      return <Software catalog={id === 904} />;
  }
}

const pdfMissions = [
  [
    "初めて行く駅までの道を調べたい。",
    1,
    "地図アプリが目的地までの道順を調べる。",
  ],
  ["木工で作った作品を撮りたい。", 6, "カメラアプリがOSを通してカメラを使う。"],
  ["昨日撮った写真を見たい。", 7, "写真アプリで保存した写真を探せる。"],
  ["好きな曲を聴きたい。", 17, "音楽アプリが曲を再生する。"],
];
const pdfApps = [
  "地図フォルダ",
  "Google Maps",
  "乗換案内",
  "Swarm",
  "写真フォルダ",
  "Instagram",
  "カメラ",
  "写真",
  "通信フォルダ",
  "Chrome",
  "Chatwork",
  "Discord",
  "Foodie",
  "InShot",
  "Vont",
  "Peachy",
  "情報フォルダ",
  "Spotify",
  "radiko",
  "Filmarks",
  "ゲームフォルダ",
  "Two Dots",
  "Walkr",
  "マリオカート",
];
const androidApps = [
  "電卓",
  "カレンダー",
  "カメラ",
  "時計",
  "連絡先",
  "書類",
  "お絵描き",
  "ファイル管理",
  "Firefox",
  "ライト",
  "写真",
  "GitHub",
  "キーボード",
  "ホーム画面の設定",
  "メッセージ",
  "音楽",
];
const androidMissions = [
  [
    "買い物の合計金額を計算したい。",
    0,
    "電卓アプリが入力した数を足して、合計を表示する。",
  ],
  [pdfMissions[1][0], 2, pdfMissions[1][2]],
  [pdfMissions[2][0], 10, pdfMissions[2][2]],
  [pdfMissions[3][0], 15, pdfMissions[3][2]],
];
function AppLesson() {
  const { apps } = React.useContext(Classroom);
  return <AppChallenge key={apps || "android"} apps={apps} />;
}
function AppChallenge({ apps }) {
  const missions = apps ? pdfMissions : androidMissions,
    appNames = apps ? pdfApps : androidApps;
  const [task, setTask] = useState(0),
    [choice, choose] = useState(null);
  const [goal, correct, reason] = missions[task];
  const solved = choice === correct;
  return (
    <>
      <p>アプリは、やりたいことに合わせて選んで使うソフトウェア。</p>
      <div className={apps ? "appDemo" : "appDemo androidDemo"}>
        <div className="homeScreen">
          <img src={apps || "./lesson/launcher.png"} alt="スマホのアプリ一覧" />
          {appNames.map((name, i) => (
            <button
              key={name}
              aria-label={name}
              aria-pressed={choice === i}
              className={choice === i ? (solved ? "match" : "tryAgain") : ""}
              style={
                apps
                  ? {
                      left: (i % 8 >= 4 ? 53.1 : 2.1) + (i % 4) * 11.7 + "%",
                      top: 17 + Math.floor(i / 8) * 27 + "%",
                    }
                  : {
                      left: 4 + (i % 4) * 23.4 + "%",
                      top: 1 + Math.floor(i / 4) * 25 + "%",
                    }
              }
              onClick={() => choose(i)}
            />
          ))}
        </div>
        <div className="stack">
          <b>
            お題 {task + 1} / {missions.length}
          </b>
          <h2>{goal}</h2>
          <p aria-live="polite">
            {solved
              ? reason
              : choice === null
                ? "使うアプリを画面から選ぼう。"
                : appNames[choice] +
                  "を選んだね。" +
                  appNames[correct] +
                  "を探してみよう。"}
          </p>
          {solved && (
            <button
              className="primary"
              onClick={() => {
                choose(null);
                setTask((task + 1) % missions.length);
              }}
            >
              {task === missions.length - 1 ? "最初のお題に戻る" : "次のお題へ"}
            </button>
          )}
        </div>
      </div>
      <em>
        {apps
          ? "出典　授業資料「2023コンピュータの仕組み」24ページ"
          : "Android のアプリ一覧　Fossify Launcher（GPL v3）"}
      </em>
    </>
  );
}
