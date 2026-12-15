import React from "react";
import { Camera, AppWindow } from "lucide-react";

export default function HardSoft({ n, N }) {
  const step = Math.min(n, 3);
  return (
    <>
      <div className="compare">
        <div>
          <h2>ハードウェア</h2>
          <strong>Hard ＝ 硬い</strong>
          {step >= 1 && (
            <p className="appear">
              手で触れられる<b>機械や部品</b>
            </p>
          )}
          {step >= 2 && (
            <p className="appear">
              出荷後に形やつくりを
              <br />
              変えるのは難しい。
            </p>
          )}
          {step >= 3 && (
            <div className="example appear">
              <Camera />
              レンズを増やすには
              <br />
              新しい部品が必要。
            </div>
          )}
        </div>
        <div>
          <h2>ソフトウェア</h2>
          <strong>Soft ＝ 柔らかい</strong>
          {step >= 1 && (
            <p className="appear">
              機械を動かす<b>プログラム</b>など
            </p>
          )}
          {step >= 2 && (
            <p className="appear">
              出荷後も書き換えて
              <br />
              働きを変えられる。
            </p>
          )}
          {step >= 3 && (
            <div className="example appear">
              <AppWindow />
              撮影アプリはパッチで不具合を直し、
              <br />
              アップデートで機能を追加できる。
            </div>
          )}
        </div>
      </div>
      {step < 3 && (
        <button className="primary" onClick={() => N(step + 1)}>
          {
            [
              "それぞれの意味を見る",
              "出荷後に変えやすいのは？",
              "カメラで比べる",
            ][step]
          }
        </button>
      )}
    </>
  );
}
