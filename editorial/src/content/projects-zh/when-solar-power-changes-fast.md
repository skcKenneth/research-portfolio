---
title: 當太陽能發電急升急跌
slug: when-solar-power-changes-fast
topicIds: [cities-engineering, risk-decisions, teaching-research-practice]
sourceSlug: when-solar-power-changes-fast
summary: 這篇 ADMA 2026 短論文檢驗五個太陽能站點的預測區間。校準改善了覆蓋率，在發電量急變等情況下仍有明顯不足。
year: 2026
date: 2026-09-09
lastUpdated: 2026-12-19
status: Published
paperUrl: https://doi.org/10.1007/978-981-92-7741-4_26
featured: false
draft: false
topics: [太陽能預測, 不確定性量化, 學生研究, 可靠性與不確定性, 環境建模]
methods: [共形化分位數迴歸, 描述量分數校準, 時序評估, 站點級配對比較]
researchQuestion: 當太陽能發電量急變或缺少部分感測輸入時，校準後的預測區間能否在每個站點都達到可靠性目標？
dataType: 中國國家電網公開太陽能數據，涵蓋 2019–2020 年五個確認站點，每 15 分鐘記錄一次
codeAvailable: true
dataAvailable: true
studentSuitable: true
repositoryUrl: https://github.com/skcKenneth/solar-ramp-reliability/tree/19f6075edf642160be27e06692f4b78201d9ff57
projectUrl: https://skckenneth.github.io/research-blog/zh/writing/when-solar-power-changes-fast/
teachingUrl: https://skckenneth.github.io/zh/teaching/student-research-studio/
heroImage: /images/adma-solar-intervals/04-paired-stations.svg
period: 2026
validation: 雙語文章與圖表按論文引用的公開版本重新彙整已保存的結果，沒有重新訓練模型。分析以站點為重複單位。
keyFindings:
  - Descriptor CQR 改善了五個站點各自最差組別的結果。預測未來 15 及 60 分鐘時，平均覆蓋率缺口分別縮小 0.110 及 0.080。
  - 最差組別的覆蓋率仍分別只有 0.470 及 0.537，低於標稱目標 0.90。所有可部署的方法均未能在每個站點達標。
  - 採用 Descriptor 後，預測區間較寬，整體區間評分有所改善。發電量沒有急變時，部分比較顯示效率下降。
limitations:
  - 五個站點均來自同一數據集，未能確定結果可否推廣至其他氣候、地區或運作條件。各時間折會重用歷史資料。
  - 移除部分感測特徵只模擬了現場故障的部分影響。自然缺失分析排除了缺少當前功率讀數的時點，亦只有 CSGS5 的合資格組別有足夠觀測。
  - 參考方法用到未來事件標籤，無法在預測當下使用，也無法據此解釋成因或確立表現上限。
---

## 覆蓋率要多高才達標？

研究以 90% 為預測區間的標稱覆蓋率，容許每個合資格組別的覆蓋率最多低 10 個百分點，因此把門檻定於 80%。這只是一項探索性檢查，不能據此判定 80% 是否足以應付實際運作。

團隊固定底層預測模型，比較四種區間校準方法。Descriptor CQR 改善了每個站點最差組別的結果，但沒有任何可部署的方法在五個站點全部達標。

研究長文[《當太陽能發電急升急跌：預測區間改善了，為甚麼仍不夠可靠？》](/research-blog/zh/writing/when-solar-power-changes-fast/)以八幅圖說明模型，以及區間寬度與覆蓋率之間的取捨。

## 方法與證據

研究涵蓋 CSGS2、CSGS5、CSGS6、CSGS7 和 CSGS8 五個站點。每站按時序分四折測試，每折評估兩個預測時距，共 40 個評估組合。分析以站點為重複單位。

Descriptor 用 LightGBM 估計分數的分位數，再按時間順序校準殘差。Descriptor 在兩個預測時距均通過比較準則，Risk-Mondrian 只在 15 分鐘時通過，Rolling 在兩個時距都未能通過。

預測時距為 15 及 60 分鐘時，最嚴重的覆蓋率缺口仍分別達 0.430 和 0.363。團隊也在不重新擬合模型的條件下改變事件門檻，並另以未來事件標籤作參考。

## 作者與出版紀錄

**[When Solar Power Changes Fast: A Multi-site Audit of Prediction-Interval Reliability Under Ramp Events and Sensor Degradation](https://link.springer.com/chapter/10.1007/978-981-92-7741-4_26)**

Hong U Lo、Zibo Gao、Peng Chi Lam、Sok Kin Cheng。 Springer，*Advanced Data Mining and Applications*，ADMA 2026 第三卷，LNAI 17289，第 324–332 頁。 [DOI 10.1007/978-981-92-7741-4_26](https://doi.org/10.1007/978-981-92-7741-4_26)

作者均來自 St. Joseph Diocesan College (The Fifth School), Macao SAR, China。Sok Kin Cheng 為通訊作者及[研究指導老師](/zh/teaching/student-research-studio/)。

ADMA 2026 研究組於 2026 年 9 月 3 日接納這篇短論文，團隊於 9 月 9 日提交定稿。Springer 於 11 月 6 日在網上出版，印刷本的出版年份為 2027 年。學生於[2026 年 11 月 13 日在香港](https://www.cdsj5.edu.mo/cht/apps/detail/?id=1986&pa=1)參加[第三場海報報告（第 209 號論文）](https://adma2026.github.io/program_details.html)。

## 技術紀錄

論文引用的版本保存在[公開研究檔案](https://github.com/skcKenneth/solar-ramp-reliability/tree/19f6075edf642160be27e06692f4b78201d9ff57)。雙語文章與圖表使用該版本已保存的結果，沒有為撰寫文章而重新訓練模型。

## 研究主線

[可靠性與不確定性](/research-portfolio/zh/research/reliability-uncertainty/) · [環境建模](/research-portfolio/zh/research/environmental-modeling/)
