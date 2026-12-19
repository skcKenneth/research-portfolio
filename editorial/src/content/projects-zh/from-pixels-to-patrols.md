---
title: 從像素到巡邏
slug: from-pixels-to-patrols
topicIds: [mathematical-thinking]
sourceSlug: from-pixels-to-patrols
summary: IEEE 已出版的 AI4Nature@AVSS 2026 工作坊論文。研究以模擬相機陷阱網絡，檢驗影像分類的機率校準如何改變巡邏資源分配。
year: 2026
lastUpdated: 2026-12-19
status: Published
paperUrl: https://doi.org/10.1109/AVSS69871.2026.11814944
projectUrl: https://skckenneth.github.io/research-blog/zh/writing/from-pixels-to-patrols/
teachingUrl: https://skckenneth.github.io/zh/teaching/student-research-studio/
featured: false
topics: [保育科技, 機率校準, 學生研究, 可靠性與不確定性, 環境建模]
methods: [溫度縮放, 單調 Platt 校準, 泊松二項分佈區間, 受約束資源分配]
researchQuestion: 在巡邏預算固定的模擬環境中，影像分類機率的偏差如何影響各區風險估計與巡邏資源分配？
dataType: 20 個模擬相機陷阱網絡，每個網絡含四個分類及 400 個空間網格
codeAvailable: false
dataAvailable: false
studentSuitable: true
period: 2026
validation: 已核對 IEEE 出版紀錄及工作坊議程。數值結果來自論文手稿，未經獨立重現。
keyFindings:
  - 按論文手稿所載，在 20 個模擬網絡中，以已知模擬真值的巡邏方案為基準，針對任務的機率校準令相對效用損失由 2.64% 降至 0.33%。
  - 論文的區間以 90% 覆蓋率為目標，在留出的測試資料上錄得 93.2% 覆蓋率。這個結果無法保證區間在任意分佈下都達標。
limitations:
  - 分類器輸出及地貌均為模擬資料。研究沒有使用實地影像、巡邏紀錄或特定保護區的資料。
  - 有人出現只是一項風險指標，無法據此判定有人盜獵。模型沒有考慮路線、獲准進入的人員、地形、安全或行為調整。
  - 公開導讀採用作者報告的結果，沒有獨立核對程式、軟件環境、完整的隨機種子或數值輸出。
redirectFrom: []
---

## 從影像到巡邏決策

團隊模擬了相機陷阱影像的四類分類機率，將這些機率合併為各個網格的風險估計，再分配有限的巡邏資源。我們比較了校準前後的分配方案。

研究長文[《從像素到巡邏：校準如何改變合成巡邏規劃》](/research-blog/zh/writing/from-pixels-to-patrols/)逐步解釋影像分類機率如何影響巡邏決策。文中的圖解均另行繪製，沒有轉載論文定稿或原圖。

## 作者與出版紀錄

**[From Pixels to Patrols: A Calibration-Aware Sensor Fusion Pipeline for Camera-Trap-Driven Anti-Poaching Resource Allocation](https://ieeexplore.ieee.org/document/11814944)**

Ka Hin Chan、Long Nam Ao、Weng Kin Loi、Long Tin Tse、Sok Kin Cheng。 IEEE，*2026 International Conference on Advanced Visual and Signal-Based Systems (AVSS)*，第 1–6 頁。 [DOI 10.1109/AVSS69871.2026.11814944](https://doi.org/10.1109/AVSS69871.2026.11814944)

作者均來自 St. Joseph Diocesan College (The Fifth School), Macao SAR, China。Sok Kin Cheng 為通訊作者及[研究指導老師](/zh/teaching/student-research-studio/)。

學生於 2026 年 8 月 31 日在 AI4Nature@AVSS 2026 工作坊以英語完成[口頭報告](https://www.cdsj5.edu.mo/cht/apps/detail/?id=1902&pa=1)。論文列於[議程第 1A 節（第 7 號論文）](https://www.ai4nature.tech/program.html)，由 IEEE 收錄於 AVSS 2026 論文集。

## 技術紀錄

研究長文說明了計算方法與限制。原始程式及模擬檔案不在此頁發放。

## 研究主線

[可靠性與不確定性](/research-portfolio/zh/research/reliability-uncertainty/) · [環境建模](/research-portfolio/zh/research/environmental-modeling/)
