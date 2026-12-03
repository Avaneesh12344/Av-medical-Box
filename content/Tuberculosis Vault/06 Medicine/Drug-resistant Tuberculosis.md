---
aliases: [DR-TB, MDR-TB, RR-TB, XDR-TB, Pre-XDR TB]
tags: [subject/medicine, type/disease, yield/high]
---
# Drug-resistant Tuberculosis
> [!summary] Resistance appears when TB is treated with too few effective drugs or transmitted from a resistant case; it is detected by Xpert and treated with all-oral bedaquiline-based regimens.

Back to [[Tuberculosis MOC]].

## Definition
| Term | Meaning |
|---|---|
| Hr-TB | Isoniazid-resistant, rifampicin-susceptible |
| RR-TB | Rifampicin resistance (with or without other resistance) |
| MDR-TB | Resistance to both isoniazid and rifampicin |
| Pre-XDR | MDR/RR plus fluoroquinolone resistance |
| XDR-TB | Pre-XDR plus resistance to bedaquiline or linezolid (WHO 2021) [VERIFY] |

## Pathogenesis
1. Spontaneous chromosomal mutations occur at fixed low rates ([[Mycobacterium tuberculosis]]).
2. Monotherapy, missed doses or poor drug quality select resistant clones.
3. Resistant bacilli are transmitted to new hosts (primary resistance).
4. Mutations: *rpoB* (rifampicin), *katG* and *inhA* ([[Isoniazid]]), *gyrA* (fluoroquinolones), *atpE/Rv0678* (bedaquiline).

```mermaid
flowchart TD
    A["Few effective drugs or poor adherence"] --> B["Selection of resistant clones"]
    B --> C["Acquired resistance"]
    B --> D["Transmission to others"]
    D --> E["Primary resistance"]
    C --> F["MDR/RR-TB"]
    E --> F
    F --> G["Pre-XDR, XDR"]
```

## Clinical Features
Same as drug-susceptible TB; suspect with prior treatment, contact with DR-TB, failure to respond, or Xpert "rifampicin resistance detected".

## Investigations
[[Xpert MTB-RIF]] for rifampicin; line probe assay and culture DST for isoniazid and second-line drugs ([[Culture and DST]]); baseline ECG, blood counts, vision, liver and thyroid tests.

## Differential Diagnosis
| Question | Hr-TB | MDR/RR-TB | Pre-XDR/XDR |
|---|---|---|---|
| Rifampicin | Susceptible | Resistant | Resistant |
| Fluoroquinolone | Susceptible | Susceptible | Resistant |
| Regimen | Rifampicin, ethambutol, pyrazinamide + levofloxacin, 6 months | BPaLM 6 months | BPaL or longer individualised |

## Management
Give in specialist DR-TB centres ([[National TB Programme and DOTS]]). WHO 2025: 6-month BPaLM (≥14 years) or BDLLfxC; older 9-12 month shorter regimens and 18-20 month longer regimens are used when these cannot be given [VERIFY]. Monitor with ECG and blood counts ([[Second-line and Newer Drugs]], [[ATT Adverse Effects]]). Contacts: consider preventive therapy per specialist advice.

## Complications
Treatment failure, amplification to XDR, adverse drug reactions, death.

## Prognosis
Success is lower than for drug-susceptible TB (roughly 60-75% in programme reports) [VERIFY]; outcomes improve with oral regimens and early detection.
- Gene-level detail for each drug: [[rpoB and Rifampicin Resistance]], [[katG inhA and Isoniazid Resistance]], [[gyrA and Fluoroquinolone Resistance]], [[Bedaquiline and Clofazimine Resistance]]; drug master table: [[Antimycobacterial Drug Master Table]].

> [!danger] High-yield points
> - MDR = resistance to isoniazid + rifampicin; Xpert detects rifampicin resistance.
> - WHO 2025: BPaLM or BDLLfxC for 6 months.
> - Do not add a single drug to a failing regimen.

> [!question] Viva questions
> 1. Definition of MDR-TB? *Resistance to isoniazid and rifampicin.*
> 2. Genetic marker of rifampicin resistance? *rpoB mutation.*
> 3. WHO-preferred regimen? *BPaLM, 6 months.*
> 4. What is pre-XDR? *MDR/RR plus fluoroquinolone resistance.*
> 5. Why is monotherapy dangerous? *It selects resistant mutants.*

> [!example] Typical exam case
> A 30-year-old woman treated 8 months ago and lost to follow-up returns with cough and fever. Xpert: MTB detected, rifampicin resistance detected. Refer to a DR-TB centre; send culture and second-line DST; plan an oral BPaLM-based regimen with ECG monitoring.

## Related
- **Microbiology:** [[Mycobacterium tuberculosis]]
- **Pharmacology:** [[Second-line and Newer Drugs]] · [[Isoniazid]]
- **Investigations:** [[Xpert MTB-RIF]] · [[Culture and DST]]
- **PSM:** [[National TB Programme and DOTS]]
- **MOC:** [[Tuberculosis MOC]]
