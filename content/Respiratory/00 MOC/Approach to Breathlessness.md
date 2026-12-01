---
aliases: [Approach to dyspnoea, Breathlessness algorithm, Dyspnoea workup]
tags: [subject/moc, type/approach]
author: Kashif Reza (AIIMS Patna)
instagram: "@kashifrezaaiims"
source: KR-RES-v1
series: Second Brain Series Ep 9
---
98# Approach to Breathlessness
> [!summary] Breathlessness is the respiratory system's master symptom: sort it by speed of onset, then by what the chest, the oximeter, the X-ray and the blood gas show.

Back to [[Respiratory MOC]].

## Step 1: How fast did it start?
| Onset | Think of |
|---|---|
| Seconds to minutes | [[Pneumothorax]], [[Pulmonary Embolism]], [[Foreign Body Aspiration]], acute [[Pulmonary Oedema]], anaphylaxis, [[Amniotic Fluid Embolism]] (labour) |
| Hours to days | [[Bronchial Asthma]] attack, [[Pneumonia]], [[COPD]] exacerbation, [[Pleural Effusion and Empyema|effusion]], [[ARDS]], [[COVID-19]], [[Croup and Epiglottitis]], [[Bronchiolitis]] |
| Weeks to months | [[Pulmonary Tuberculosis]], [[Lung Cancer]], [[Interstitial Lung Disease]], [[Pneumoconiosis]], [[Sarcoidosis]], [[Pulmonary Hypertension and Cor Pulmonale]], [[Bronchiectasis]], anaemia |
| Only at night / sleep | [[Obstructive Sleep Apnoea]], asthma, orthopnoea of heart failure |

## Step 2: Bedside
- Do the [[Respiratory System Examination]]: trachea, percussion, breath sounds, wheeze vs crackles, stridor.
- [[Pulse Oximetry]] at rest and on walking.
- Peak flow if wheezy.

## Step 3: Cut-offs that change management [VERIFY]
| Measure        | Threshold                     | Meaning                                          |
| -------------- | ----------------------------- | ------------------------------------------------ |
| SpO2           | < 94% (< 88% if CO2 retainer) | Start [[Oxygen Therapy]]                         |
| PaO2           | < 60 mmHg                     | [[Respiratory Failure]]                          |
| PaCO2          | > 50 mmHg                     | Type 2 failure; pH < 7.35 → NIV                  |
| P/F ratio      | ≤ 300                         | ARDS range                                       |
| FEV1/FVC       | < 0.70                        | Obstruction ([[Pulmonary Function Tests]])       |
| RR in children | ≥ 60/50/40 by age             | Fast breathing ([[Childhood Pneumonia and ARI]]) |

## Step 4: First tests
[[Chest X-ray]] → [[Arterial Blood Gas Analysis]] → targeted test ([[CT Pulmonary Angiography and D-dimer]], [[Sputum and CBNAAT]], [[Pleural Fluid Analysis]], [[HRCT and CT Chest]], [[Bronchoscopy]], [[Pulmonary Function Tests]], [[Polysomnography]]).

## Step 5: Physiology behind the hypoxaemia
Use the A–a gradient to separate hypoventilation from V/Q mismatch, shunt and diffusion defects: [[Ventilation-Perfusion Ratio]], [[Diffusion and Gas Exchange]], [[Regulation of Respiration]], [[Acid-Base Balance]].

## Algorithm
```mermaid
flowchart TD
  A[Respiratory System Examination] --> B[Pulse Oximetry]
  B --> C[Chest X-ray]
  C -->|Hyper-resonant, pleural line| D[Pneumothorax]
  C -->|Stony dull, meniscus| E[Pleural Effusion and Empyema]
  C -->|Consolidation| F[Pneumonia]
  C -->|Bilateral fluffy opacities| G[ARDS]
  C -->|Bat-wing, Kerley B| H[Pulmonary Oedema]
  C -->|Hyperinflation| I[COPD]
  C -->|Normal film, hypoxic| J[CT Pulmonary Angiography and D-dimer]
  J --> K[Pulmonary Embolism]
  C -->|Apical cavity| L[Pulmonary Tuberculosis]
  C -->|Reticulation, honeycomb| M[Interstitial Lung Disease]
  C -->|Normal film, wheeze| N[Pulmonary Function Tests]
  N --> O[Bronchial Asthma]
  B --> P[Arterial Blood Gas Analysis]
  P --> Q[Respiratory Failure]
  class A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q internal-link;
```

## Special groups
- **Newborn:** [[Neonatal Respiratory Distress Syndrome]] vs [[Meconium Aspiration Syndrome]].
- **Child:** [[Bronchiolitis]], [[Croup and Epiglottitis]], [[Foreign Body Aspiration]], [[Childhood Pneumonia and ARI]], [[Cystic Fibrosis]].
- **Pregnancy:** physiological dyspnoea ([[Respiratory Changes in Pregnancy]]) vs [[Asthma in Pregnancy]], PE, AFE.
- **Trauma:** [[Chest Trauma]] → [[Intercostal Chest Drain]].
- **Occupation / smoke:** [[Pneumoconiosis]], [[Tobacco and Air Pollution]].

> [!danger] High-yield
> - Tension pneumothorax and massive PE kill in minutes: treat on clinical grounds.
> - Normal CXR + hypoxia = think PE (or early PCP, COVID).
> - Hypoxaemia with normal A–a gradient = hypoventilation.

## Related
- **Physiology:** [[Ventilation-Perfusion Ratio]], [[Diffusion and Gas Exchange]], [[Regulation of Respiration]]
- **Biochemistry:** [[Acid-Base Balance]]
- **Pharmacology:** [[Oxygen Therapy]]
- **Medicine:** [[Respiratory Failure]], [[Pneumothorax]], [[Pulmonary Embolism]]
- **Investigations:** [[Chest X-ray]], [[Arterial Blood Gas Analysis]], [[Pulse Oximetry]]
- **Paediatrics:** [[Childhood Pneumonia and ARI]]
- **MOC:** [[Respiratory MOC]]

---
<small>Made by **Kashif Reza**, AIIMS Patna · [@kashifrezaaiims](https://instagram.com/kashifrezaaiims) · Second Brain Series, Episode 9: Respiratory System · Free to share with credit, not for sale</small>
