# Neural Reboot

[English](README.md) · **繁體中文**

[線上遊玩八關版](https://0320kun.github.io/Neural-Reboot/games/CNN-FPS-V3.3.html)

下載專案並解壓縮，用電腦版 Chrome 開啟 [CNN-FPS-V3.3.html](games/CNN-FPS-V3.3.html) 即可離線遊玩。需要 WebGL 和滑鼠鍵盤。重新整理會從第一關開始。

![模型診斷室](docs/screenshots/CNN-FPS-V3.3-7.png)

## 雙語遊玩計畫

V3.3 的遊戲介面與教學目前使用繁體中文。下一步是讓玩家在繁體中文與英文之間切換，保留當前關卡與機關狀態。預計涵蓋任務、機關標籤、小鈴的提示、實驗筆記與通關報告，並統一兩種語言的 CNN 術語。

## 專案導覽

| 入口 | 內容 |
|---|---|
| [八關主線](games/CNN-FPS-V3.3.html) | 目前的第一人稱版本，可單獨下載 |
| [歷代版本](games/archive/) | 七個獨立 HTML 樣本 |
| [2D 首頁](index.html) · [程式與樣式](src/2d/) | 維護原始教學版 |
| [遊戲截圖](docs/screenshots/) | 依版本與房間編號命名 |
| [產品設計](docs/PRODUCT.md) · [使用案例](docs/AI維修員CNN解密_UseCase規格書_v1.2.txt) · [設計紀錄](docs/design/) | 需求與設計演進 |
| [八關測試](tests/playthrough.cjs) | 自動試玩與截圖 |

## 操作與八關流程

WASD 移動，Shift 奔跑，拖曳或方向鍵轉向。點擊機關，或以準星瞄準後按 E 操作、Q 反向操作。按 B 開啟小鈴的實驗筆記，H 取得提示，R 回到入口，Esc 暫停或重玩本房。修復後走進 EXIT。

| 房間 | 任務 | 學習重點 |
|---|---|---|
| 01 像素檢測室 | 按 F 比對數字，按 1、2 調整亮度，修好愛心 | 像素與矩陣 |
| 02 卷積研究室 | 組裝晶片，掃描並走過升起的平台 | 權重、特徵圖與方向選擇性 |
| 03 訊號過濾室 | 旋轉偏置旋鈕，完成兩輪供電 | Bias 與 ReLU |
| 04 資料壓縮室 | 分區提取峰值，再調整平均輸出 | 最大與平均池化 |
| 05 特徵分析室 | 比較多枚鏡頭，辨識三個貨箱 | 通道與空間位置 |
| 06 神經訓練室 | 在 30 輪能源內訓練、評估並部署 | 學習率、SGD、交叉熵 |
| 07 模型診斷室 | 找出最弱類別，標註三批代表圖後重訓 | 過度擬合與混淆矩陣 |
| 08 中央視覺核心 | 組合濾鏡、選池化方式、訓練、回復最佳權重及部署 | 驗證與獨立測試 |

最終模型使用 8×8 合成線條圖、3 個 3×3 卷積核、ReLU、2×2 池化、全域平均與三類 Softmax。訓練集 180 張，驗證集 60 張。部署要求驗證準確率至少 85%、Loss 不超過 0.40，另以 90 張測試圖達成至少 85% 準確率。第七關同時改變資料量與輪數，適合觀察模型差異，無法單獨判定其中一項的效果。

## 開發歷程

每個 HTML 樣本都可獨立開啟。以下依開發順序整理。

1. [2D 教學](games/archive/CNN-demo.html) 與 [原始網頁入口](index.html)
2. [3D 等角實驗室](games/archive/CNN-3D.html)
3. [第一人稱探索與道具](games/archive/CNN-FPS.html)
4. [V2 模型工作站](games/archive/CNN-FPS-V2.html)
5. [V3 三房間機關](games/archive/CNN-FPS-V3.html)
6. [V3.1 小鈴的實驗筆記](games/archive/CNN-FPS-V3.1.html)
7. [V3.2 六關主線](games/archive/CNN-FPS-V3.2.html)
8. [V3.3 八關主線](games/CNN-FPS-V3.3.html)


## 測試與發布

遊玩無需安裝套件。要重跑自動試玩，請準備 Node.js、Google Chrome，並在專案根目錄執行以下命令。

```sh
npm install --no-save --package-lock=false playwright
node tests/playthrough.cjs
```

腳本透過 Chrome 依序試玩八關，涵蓋實驗筆記、掃描重試、能源耗盡與重置、模型診斷及部署。截圖寫入 test-results/。測試依賴目前的機關排列，改動場景時需同步檢查點擊順序。

## GitHub Pages

[部署流程](.github/workflows/static.yml) 在 main 更新時執行。網站首頁保留 2D 教學版，八關版入口為 `games/CNN-FPS-V3.3.html`。發布時會在網站根目錄額外放置各版 HTML、截圖及 2D 資源，讓既有書籤繼續生效。這些相容路徑只存在於部署產物。本機請依上表開啟檔案。

[早期 Pages 設定](docs/workflows/pages.yml) 僅供查閱。
