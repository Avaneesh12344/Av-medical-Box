---
aliases: [Anaemia algorithm, Approach to anemia, Diagnostic approach to anaemia]
tags: [subject/moc, type/approach, yield/high]
author: Kashif Reza (AIIMS Patna)
instagram: "@kashifrezaaiims"
source: KR-ANM-v1
series: Second Brain Series Ep 1
---
# Approach to Anaemia
> [!summary] Anaemia is a reduction in haemoglobin concentration (or red cell mass) below the age-, sex- and pregnancy-specific cut-off; the workup runs Hb → MCV → reticulocyte count → targeted test.

Back to [[Anaemia MOC]]. For bedside history and examination see [[Clinical Approach to Anaemic Patient]].

## Definition: WHO haemoglobin cut-offs (g/dL) [VERIFY]
| Group | No anaemia | Mild | Moderate | Severe |
|---|---|---|---|---|
| Children 6–59 months | ≥11 | 10–10.9 | 7–9.9 | <7 |
| Children 5–11 years | ≥11.5 | 11–11.4 | 8–10.9 | <8 |
| Children 12–14 years | ≥12 | 11–11.9 | 8–10.9 | <8 |
| Non-pregnant women ≥15 y | ≥12 | 11–11.9 | 8–10.9 | <8 |
| Pregnant women | ≥11 | 10–10.9 | 7–9.9 | <7 |
| Men ≥15 y | ≥13 | 11–12.9 | 8–10.9 | <8 |

> [!warning] WHO issued updated haemoglobin cut-off guidance in 2024 (including trimester-specific values in pregnancy and a separate cut-off for 6–23 months). Check which version your exam and [[Anaemia Mukt Bharat]] currently follow. [VERIFY]

## Step 1: Confirm and grade
- Hb from a CBC (see [[RBC Indices]]); interpret against the table above, with altitude and smoking adjustments.
- Severity guides urgency: severe anaemia or decompensation → [[Blood Transfusion]] decision.

## Step 2: MCV splits the field
| MCV | Think of | First test |
|---|---|---|
| <80 fL (microcytic) | [[Iron Deficiency Anaemia]], [[Thalassaemia]], [[Anaemia of Chronic Disease]], [[Sideroblastic Anaemia]], [[Lead Poisoning]] | [[Iron Studies]], [[Mentzer Index]] |
| 80–100 fL (normocytic) | Acute blood loss, [[Haemolytic Anaemia]], [[Anaemia of Chronic Kidney Disease]], [[Anaemia of Chronic Disease]], [[Aplastic Anaemia]], mixed deficiency | [[Reticulocyte Count]] |
| >100 fL (macrocytic) | [[Megaloblastic Anaemia]] (B12/folate), liver disease, alcohol, hypothyroidism, reticulocytosis, MDS, drugs ([[Hydroxyurea]], methotrexate, zidovudine) | [[Peripheral Smear]] for hypersegmented neutrophils; B12, folate |

## Step 3: Reticulocyte count separates production from destruction
- Corrected retic and RPI (see [[Reticulocyte Count]]).
- **RPI >2–3 (adequate marrow):** bleeding or haemolysis → LDH, unconjugated bilirubin, haptoglobin ([[Bilirubin Metabolism]], [[RBC Lifespan and Destruction]]) → [[Coombs Test]].
  - DAT positive → [[Autoimmune Haemolytic Anaemia]], drug-immune ([[Drug Induced Haemolysis]]), transfusion reaction.
  - DAT negative → membrane ([[Hereditary Spherocytosis]] via [[Osmotic Fragility Test]]), enzyme ([[G6PD Deficiency]]), haemoglobin ([[Sickle Cell Disease]], [[Thalassaemia]] via [[Hb Electrophoresis and HPLC]]), [[Paroxysmal Nocturnal Haemoglobinuria]], [[Microangiopathic Haemolytic Anaemia]], [[Malaria]].
- **RPI <2 (hypoproliferative):** [[Iron Deficiency Anaemia]], [[Anaemia of Chronic Disease]], [[Anaemia of Chronic Kidney Disease]] (low [[Erythropoietin]]), [[Aplastic Anaemia]], marrow infiltration, [[Parvovirus B19]] → [[Bone Marrow Examination]] if unexplained or pancytopenic.

## Algorithm
```mermaid
flowchart TD
  A[Low Hb] --> B{MCV}
  B -->|<80| C[Iron Studies]
  B -->|80-100| D[Reticulocyte Count]
  B -->|>100| E[Megaloblastic Anaemia]
  C --> C1[Iron Deficiency Anaemia]
  C --> C2[Anaemia of Chronic Disease]
  C --> C3[Thalassaemia]
  C --> C4[Sideroblastic Anaemia]
  D -->|High| F[Haemolytic Anaemia]
  D -->|Low| G[Aplastic Anaemia]
  D -->|Low| H[Anaemia of Chronic Kidney Disease]
  F --> I[Coombs Test]
  I -->|Positive| J[Autoimmune Haemolytic Anaemia]
  I -->|Negative| K[Hereditary Spherocytosis]
  class C,C1,C2,C3,C4,D,E,F,G,H,I,J,K internal-link;
```

## High-yield points
> [!danger] High-yield for INI-CET
> - Ferritin is the single best non-invasive test for iron deficiency; marrow iron on Perls' stain ([[Bone Marrow Examination]]) is the gold standard.
> - Normal ferritin does not exclude iron deficiency when inflammation coexists ([[Hepcidin]], [[Anaemia of Chronic Disease]]).
> - Macrocytosis with reticulocytosis: reticulocytes are larger, so haemolysis can raise MCV.
> - Pancytopenia + macrocytosis → think [[Megaloblastic Anaemia]] before [[Aplastic Anaemia]].
> - Dimorphic smear: combined iron + B12/folate deficiency, post-transfusion, [[Sideroblastic Anaemia]].

> [!tip] Mnemonic: microcytic causes "TAILS"
> **T**halassaemia, **A**naemia of chronic disease, **I**ron deficiency, **L**ead poisoning, **S**ideroblastic.

## Related
- **MOC:** [[Anaemia MOC]]
- **Physiology:** [[Erythropoiesis]], [[RBC Lifespan and Destruction]]
- **Biochemistry:** [[Iron Metabolism]], [[Vitamin B12 Metabolism]], [[Bilirubin Metabolism]]
- **Pathology:** [[Classification of Anaemia]], [[Haemolytic Anaemia]]
- **Medicine:** [[Clinical Approach to Anaemic Patient]], [[Blood Transfusion]]
- **Investigations:** [[RBC Indices]], [[Reticulocyte Count]], [[Iron Studies]], [[Peripheral Smear]], [[Coombs Test]]

---
<small>Made by **Kashif Reza**, AIIMS Patna · [@kashifrezaaiims](https://instagram.com/kashifrezaaiims) · Second Brain Series, Episode 1: Anaemia · Free to share with credit, not for sale</small>
