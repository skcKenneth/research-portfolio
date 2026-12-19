---
title: From Pixels to Patrols
slug: from-pixels-to-patrols
topicIds: [mathematical-thinking]
summary: An AI4Nature@AVSS 2026 workshop paper on how calibrating image probabilities changes patrol allocation in simulated camera-trap networks. Published by IEEE.
year: 2026
lastUpdated: 2026-12-19
status: Published
paperUrl: https://doi.org/10.1109/AVSS69871.2026.11814944
projectUrl: https://skckenneth.github.io/research-blog/writing/from-pixels-to-patrols/
teachingUrl: https://skckenneth.github.io/teaching/student-research-studio/
featured: false
topics: [Conservation Technology, Probability Calibration, Student research, Reliability and Uncertainty, Environmental Modeling]
methods: [Temperature scaling, Monotone Platt calibration, Poisson-binomial intervals, Constrained resource allocation]
researchQuestion: With a fixed patrol budget, how do errors in image probabilities affect estimated risk and patrol assignments in a simulated landscape?
dataType: 20 synthetic camera-trap networks, each with four classes and 400 spatial cells
codeAvailable: false
dataAvailable: false
studentSuitable: true
period: 2026
validation: IEEE and the workshop programme confirm the publication and presentation details. The numerical results come from the manuscript and have not been independently reproduced.
keyFindings:
  - Across 20 simulated networks, the manuscript reports that task-specific calibration reduced patrol regret relative to the simulated oracle from 2.64% to 0.33%.
  - For intervals targeting 90% coverage, the reported coverage on held-out data was 93.2%. This observation gives no distribution-free guarantee.
limitations:
  - Both classifier outputs and landscapes are synthetic. The study uses no field images, patrol logs or data from a specific protected area.
  - Human presence serves as a risk indicator. It cannot identify poachers. The model omits routes, authorised access, terrain, safety and behavioural adaptation.
  - The public account reports the authors’ results. It does not independently verify the code, software environment, full set of random seeds or numerical outputs.
redirectFrom: []
---

## From a camera image to a patrol decision

The experiment simulated the probabilities that an image classifier would assign to four classes. The team combined these probabilities to estimate risk in each cell and then allocated a fixed patrol budget. We compared the assignments before and after calibration.

The article [From Pixels to Patrols: Why Calibration Changes a Synthetic Patrol Plan](/research-blog/writing/from-pixels-to-patrols/) follows the calculation from image probabilities to patrol decisions. Its diagrams were drawn for the article. The camera-ready PDF and its figures are not reproduced here.

## Authors and publication

**[From Pixels to Patrols: A Calibration-Aware Sensor Fusion Pipeline for Camera-Trap-Driven Anti-Poaching Resource Allocation](https://ieeexplore.ieee.org/document/11814944)**

Ka Hin Chan, Long Nam Ao, Weng Kin Loi, Long Tin Tse, and Sok Kin Cheng. IEEE, *2026 International Conference on Advanced Visual and Signal-Based Systems (AVSS)*, pp. 1–6. [DOI 10.1109/AVSS69871.2026.11814944](https://doi.org/10.1109/AVSS69871.2026.11814944)

The authors are affiliated with St. Joseph Diocesan College (The Fifth School), Macao SAR, China. Sok Kin Cheng is the corresponding author and [student research mentor](/teaching/student-research-studio/).

On 31 August 2026, the students gave an [oral presentation in English](https://www.cdsj5.edu.mo/cht/apps/detail/?id=1902&pa=1) at the AI4Nature workshop at AVSS as [paper 7 in Oral Session 1A](https://www.ai4nature.tech/program.html). IEEE published the workshop paper in the AVSS 2026 proceedings.

## Technical record

The research article explains the calculation and its limits. The original code and simulation files are not distributed here.

## Research programmes

[Reliability and Uncertainty](/research-portfolio/research/reliability-uncertainty/) · [Environmental Modeling](/research-portfolio/research/environmental-modeling/)
