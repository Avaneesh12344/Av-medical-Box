---
aliases: [Shock Algorithm, Undifferentiated Shock, Approach to Hypotension]
tags: [subject/moc, type/approach]
author: Kashif Reza (AIIMS Patna)
instagram: "@kashifrezaaiims"
source: KR-SHO-v1
series: Second Brain Series Ep 5
---
# Approach to Shock
> [!summary] Recognise hypoperfusion early, resuscitate while you diagnose, classify the shock by bedside haemodynamics and ultrasound, then treat the cause.

Back to [[Shock MOC]].

## Recognising shock: bedside markers
| Marker | Abnormal value | Note |
|---|---|---|
| Systolic BP | < 90 mmHg, or a fall > 40 mmHg from baseline | Late sign; young and pregnant patients compensate long [VERIFY] |
| [[Mean Arterial Pressure]] | < 65 mmHg | Target for most shock states |
| [[Shock Index]] | > 0.9–1.0 | Raised before BP falls [VERIFY] |
| [[Serum Lactate]] | > 2 mmol/L | > 4 mmol/L = high risk |
| Urine output | < 0.5 ml/kg/h | Window of renal perfusion |
| Capillary refill | > 3 s | Window of skin perfusion |
| Mental state | Anxious → confused → obtunded | Window of brain perfusion |

The three "windows" (skin, kidney, brain) show tissue perfusion before the BP falls. Physiology behind them: [[Cardiac Output]], [[Baroreceptor Reflex]], [[Oxygen Delivery and Consumption]].

## Stepwise algorithm
1. **Resuscitate first (ABCDE).** Airway and oxygen, two large-bore cannulae, bloods including [[Serum Lactate]], [[Arterial Blood Gas]], [[Blood Culture]], [[Coagulation Profile]], cross-match. In trauma follow [[ATLS Primary Survey]].
2. **Look at the JVP / IVC and the lungs.**
   - Flat neck veins → low preload → [[Hypovolaemic Shock]] / [[Haemorrhagic Shock]] or a distributive state.
   - Raised neck veins → pump or obstruction → [[Cardiogenic Shock]] or [[Obstructive Shock]].
3. **Feel the peripheries.** Warm + bounding → [[Septic Shock]], [[Anaphylactic Shock]], [[Neurogenic Shock]]. Cold + clammy → low-output shock.
4. **Do bedside ultrasound** ([[POCUS in Shock]], RUSH: pump, tank, pipes). Pericardial effusion → [[Cardiac Tamponade]]; dilated RV → [[Massive Pulmonary Embolism]]; absent lung sliding → [[Tension Pneumothorax]]; poor LV → [[Cardiogenic Shock]]; flat IVC + free fluid → bleeding.
5. **Give a fluid challenge if preload-responsive** ([[Fluid Responsiveness]]): 500 ml balanced [[Crystalloids]] over 15 min in adults [VERIFY]; reassess after each bolus.
6. **Start vasopressor if MAP < 65 mmHg despite fluid:** [[Noradrenaline]] first-line; add [[Vasopressin]] or [[Adrenaline]] for escalation; add [[Dobutamine]] for low output; [[Hydrocortisone in Shock]] if vasopressor need persists.
7. **Treat the cause:** antibiotics and source control ([[Hour-1 Sepsis Bundle]]), stop bleeding ([[Blood Components and Massive Transfusion]], [[Tranexamic Acid]]), decompress, drain, or revascularise.
8. **Track endpoints:** MAP ≥ 65, urine ≥ 0.5 ml/kg/h, lactate falling, capillary refill normalising, [[CVP and ScvO2]].

## Flowchart
```mermaid
flowchart TD
  A["Shock MOC"] --> B["ATLS Primary Survey"]
  B --> C["POCUS in Shock"]
  C -->|Flat IVC, free fluid| D["Haemorrhagic Shock"]
  C -->|Flat IVC, no bleed| E["Hypovolaemic Shock"]
  C -->|Poor LV, B-lines| F["Cardiogenic Shock"]
  C -->|Pericardial effusion| G["Cardiac Tamponade"]
  C -->|Dilated RV| H["Massive Pulmonary Embolism"]
  C -->|No lung sliding| I["Tension Pneumothorax"]
  C -->|Hyperdynamic LV, warm| J["Septic Shock"]
  J --> K["Hour-1 Sepsis Bundle"]
  D --> L["Blood Components and Massive Transfusion"]
  F --> M["Dobutamine"]
  J --> N["Noradrenaline"]
  class A,B,C,D,E,F,G,H,I,J,K,L,M,N internal-link;
```

## Special groups
- **Children:** hypotension is very late; watch heart rate, capillary refill and mental state ([[Paediatric Septic Shock]], [[Severe Dehydration in Children]], [[Shock in Severe Acute Malnutrition]]).
- **Pregnancy:** physiological tachycardia and hypervolaemia hide blood loss; use the obstetric shock index ([[Obstetric Shock]], [[Postpartum Haemorrhage]]).
- **Elderly / on beta-blockers:** no tachycardia; on beta-blockers, refractory anaphylaxis may need glucagon ([[Anaphylactic Shock]]).

> [!danger] High-yield for INI-CET
> - Do not wait for hypotension: lactate > 4 mmol/L with normal BP is "cryptic shock" and is treated as shock.
> - CVP alone is a poor guide to fluid; use dynamic tests ([[Fluid Responsiveness]]).
> - Tension pneumothorax is a clinical diagnosis; decompress before the X-ray.

> [!tip] Mnemonic: **Three windows** of perfusion
> **Skin** (capillary refill), **Kidney** (urine output), **Brain** (mental state).

## Related
- **Physiology:** [[Cardiac Output]], [[Mean Arterial Pressure]], [[Oxygen Delivery and Consumption]]
- **Biochemistry:** [[Anaerobic Glycolysis and Lactate]], [[Metabolic Acidosis]]
- **Pathology:** [[Stages of Shock]], [[Morphology of Shock Organs]]
- **Pharmacology:** [[Noradrenaline]], [[Crystalloids]]
- **Investigations:** [[Serum Lactate]], [[POCUS in Shock]], [[Shock Index]]
- **MOC:** [[Shock MOC]]

---
<small>Made by **Kashif Reza**, AIIMS Patna · [@kashifrezaaiims](https://instagram.com/kashifrezaaiims) · Second Brain Series, Episode 5: Shock · Free to share with credit, not for sale</small>
