---
title: When Solar Power Changes Fast
slug: when-solar-power-changes-fast
topicIds: [cities-engineering, risk-decisions, teaching-research-practice]
summary: This ADMA 2026 short paper tests solar prediction intervals at five stations. Calibration improved coverage but left substantial gaps during difficult events.
year: 2026
date: 2026-09-09
lastUpdated: 2026-12-19
status: Published
paperUrl: https://doi.org/10.1007/978-981-92-7741-4_26
featured: false
draft: false
topics: [Solar forecasting, Uncertainty quantification, Student research, Reliability and Uncertainty, Environmental Modeling]
methods: [Conformalized quantile regression, Descriptor score calibration, Chronological evaluation, Station-level paired comparisons]
researchQuestion: When solar power changes rapidly or some sensor inputs are missing, does calibration improve prediction intervals enough to meet a reliability target at every station?
dataType: Public solar power data from the State Grid Corporation of China, recorded every 15 minutes in 2019–2020 at five confirmation stations
codeAvailable: true
dataAvailable: true
studentSuitable: true
repositoryUrl: https://github.com/skcKenneth/solar-ramp-reliability/tree/19f6075edf642160be27e06692f4b78201d9ff57
projectUrl: https://skckenneth.github.io/research-blog/writing/when-solar-power-changes-fast/
teachingUrl: https://skckenneth.github.io/teaching/student-research-studio/
heroImage: /images/adma-solar-intervals/04-paired-stations.svg
period: 2026
validation: The article and figures use saved results from the public version cited by the paper, without retraining. Replication is assessed across stations.
keyFindings:
  - Descriptor CQR improved the worst-group result at all five stations. Mean shortfall fell by 0.110 at 15 minutes and by 0.080 at 60 minutes.
  - The groups with the largest remaining gaps had coverage of 0.470 and 0.537, respectively, against a nominal target of 0.90. No deployable candidate passed at every station.
  - Descriptor intervals were wider. The aggregate interval score improved, but efficiency fell in some comparisons outside ramp events.
limitations:
  - Five stations in a single dataset cannot establish performance across climates, regions or operating conditions. Time folds reuse historical data.
  - Removing selected sensor features simulates only part of a field outage. The analysis of naturally missing inputs excludes missing current power and has enough observations for eligible groups only at CSGS5.
  - The reference method uses future event labels. It cannot run at forecast time, explain causes or establish a performance bound.
---

## How much coverage is enough?

For a nominal 90% prediction interval, the team allowed a coverage shortfall of up to 10 percentage points in each eligible group. That put the study’s threshold at 80%. This was an exploratory check, with no claim that 80% is adequate for operations.

The team held the underlying forecast model fixed and compared four ways of calibrating its intervals. Descriptor CQR improved the worst group at every station, but no deployable candidate cleared the threshold at all five.

The research article [When Solar Power Changes Fast: Why Better Intervals Are Still Not Reliable Enough](/research-blog/writing/when-solar-power-changes-fast/) explains the model, the eight figures and the trade-off between interval width and coverage.

## Methods and evidence

The five stations were CSGS2, CSGS5, CSGS6, CSGS7 and CSGS8. Each contributed four chronological test folds at two forecast horizons. That gives 40 evaluation combinations across five stations. The station is the unit of replication.

Descriptor uses LightGBM to estimate score quantiles, then calibrates residuals in time order. It passed the comparative test at both horizons. Risk-Mondrian passed only at 15 minutes and Rolling passed at neither horizon.

The worst remaining coverage gaps were 0.430 and 0.363 at 15 and 60 minutes. Additional diagnostics varied the event threshold without refitting and tested a reference with future labels.

## Authors and publication

**[When Solar Power Changes Fast: A Multi-site Audit of Prediction-Interval Reliability Under Ramp Events and Sensor Degradation](https://link.springer.com/chapter/10.1007/978-981-92-7741-4_26)**

Hong U Lo, Zibo Gao, Peng Chi Lam, and Sok Kin Cheng. Springer, *Advanced Data Mining and Applications*, ADMA 2026, Part III, LNAI 17289, pp. 324–332. [DOI 10.1007/978-981-92-7741-4_26](https://doi.org/10.1007/978-981-92-7741-4_26)

The authors are affiliated with St. Joseph Diocesan College (The Fifth School), Macao SAR, China. Sok Kin Cheng is the corresponding author and [student research mentor](/teaching/student-research-studio/).

The ADMA 2026 Research Track accepted this short paper on 3 September 2026. The team submitted the final version on 9 September. Springer published it online on 6 November 2026. The printed volume carries the year 2027. The students presented [paper 209 in Poster Session 3](https://adma2026.github.io/program_details.html) in [Hong Kong on 13 November 2026](https://www.cdsj5.edu.mo/cht/apps/detail/?id=1986&pa=1).

## Technical record

The [public research archive](https://github.com/skcKenneth/solar-ramp-reliability/tree/19f6075edf642160be27e06692f4b78201d9ff57) preserves the version cited in the paper. The bilingual article and figures use the saved results from that version. No models were retrained for the article.

## Research programmes

[Reliability and Uncertainty](/research-portfolio/research/reliability-uncertainty/) · [Environmental Modeling](/research-portfolio/research/environmental-modeling/)
