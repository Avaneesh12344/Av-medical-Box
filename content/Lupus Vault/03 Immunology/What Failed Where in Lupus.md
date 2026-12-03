---
aliases: [Lupus pathogenesis table, Failure points in lupus, Comparison of defects]
tags: [subject/immunology, type/concept, yield/high]
---
# What Failed Where in Lupus
> [!summary] One table showing, level by level, what normally happens, what fails in lupus, the consequence, and the clinical or laboratory marker you can find.

Back to [[Lupus MOC]].

## Definition
A comparison of every defect that contributes to lupus, arranged from genes to target organs.

## Mechanism
```mermaid
flowchart TD
    A["Genes, hormones, UV, EBV, drugs"] --> B["Failed clearance of apoptotic cells and NETs"]
    B --> C["Nuclear antigen exposed"]
    C --> D["TLR7 and TLR9 activate pDCs and B cells"]
    D --> E["Type I interferon and BAFF"]
    E --> F["Loss of B and T cell tolerance"]
    F --> G["Autoantibodies and epitope spreading"]
    G --> H["Immune complexes and cell-surface injury"]
    H --> I["Complement and Fc receptor inflammation"]
    I --> J["Nephritis, skin, joints, blood, brain, vessels"]
```

## Values and interpretation
| Level | Normal | What fails | Consequence | Marker or manifestation |
|---|---|---|---|---|
| Genes | Balanced risk alleles | HLA-DR2/DR3, complement, TREX1, IRF5 ([[Genetics of Lupus]]) | Susceptibility | Family history, early onset |
| Hormones and sex | Balanced X genes | TLR7 dose, oestrogen ([[Oestrogen and Sex Bias in Autoimmunity]]) | Female bias 9:1 | Flares in pregnancy |
| Environment | No trigger | UV, EBV, drugs ([[Skin Barrier and UV Response]], [[Epstein-Barr Virus and Lupus]]) | Antigen load, interferon | Photosensitive rash |
| Apoptotic clearance | Silent removal | Reduced phagocytosis, C1q loss ([[Apoptosis and Clearance of Cell Debris]]) | Nuclear antigen released | Apoptotic blebs in skin |
| NET handling | Cleared by DNase | Excess NETs, low DNase ([[NETosis and Neutrophil Extracellular Traps]]) | More antigen and interferon | Low-density granulocytes |
| Complement | Classical pathway clears | C1q, C4, C2 deficiency, consumption ([[Complement Deficiency and Lupus]]) | Clearance failure | Low C3, C4 ([[Complement Levels]]) |
| Innate sensing | No self response | TLR7/9 trigger by self nucleic acid ([[TLR7 and TLR9 Nucleic Acid Sensing]]) | pDC activation | Interferon signature |
| Interferon | Controlled | Persistent IFN-α ([[Type I Interferon Signature]]) | Activated DCs, BAFF | Fever, rash, arthritis |
| B-cell tolerance | Autoreactive clones deleted | Checkpoints fail, BAFF excess ([[B Cell Tolerance and Autoreactive B Cells]], [[BAFF and APRIL Axis]]) | Autoreactive naive B cells | ANA, anti-dsDNA |
| T-cell help | Controlled | Tfh up, Treg down, IL-2 low ([[T Cell Help and Tfh in Lupus]], [[Regulatory T Cells and IL-2 Deficiency]]) | Class-switched IgG | Epitope spreading ([[Epitope Spreading]]) |
| Complex clearance | CR1 and macrophages | Poor clearance, FcγR variants ([[Immune Complexes and Their Clearance]]) | Complex deposition | Nephritis, band test |
| Effector injury | Regulated | Type II, III, IV ([[Hypersensitivity Reactions in Lupus]]) | Cytopenias, vasculitis | Coombs-positive, serositis |
| Target organ | Resilient | Glomerulus, dermo-epidermal junction | Organ damage | See below |

By organ:

| Organ | Dominant failure | Disease |
|---|---|---|
| Kidney | Complex deposition, complement | [[Lupus Nephritis]] |
| Skin | UV-triggered apoptosis, interferon, T cells | [[Cutaneous Lupus Overview]] |
| Blood | Type II antibodies | [[Haematologic Lupus]] |
| Vessels, placenta | Anti-phospholipid antibodies | [[Antiphospholipid Syndrome]] |
| Fetal heart | Anti-Ro on conduction tissue | [[Neonatal Lupus]] |

## Clinical relevance
- Each row points to a laboratory test and to a drug target ([[Treatment Principles in Lupus]]).
- Use it with [[Systemic Lupus Erythematosus]] as the one-page summary of pathogenesis.

> [!danger] High-yield points
> - Chain: failed clearance → nucleic-acid exposure → TLR7/9 and interferon → B and T tolerance failure → autoantibodies → complexes → inflammation.
> - Multiple levels must fail; single defects rarely cause lupus.
> - Each failure has a marker and a drug target.

## Related
- **Immunology:** [[Genetics of Lupus]] · [[Complement Deficiency and Lupus]] · [[TLR7 and TLR9 Nucleic Acid Sensing]] · [[Type I Interferon Signature]] · [[B Cell Tolerance and Autoreactive B Cells]] · [[BAFF and APRIL Axis]] · [[T Cell Help and Tfh in Lupus]] · [[Regulatory T Cells and IL-2 Deficiency]] · [[Epitope Spreading]] · [[Immune Complexes and Their Clearance]] · [[Hypersensitivity Reactions in Lupus]]
- **Pathology:** [[Lupus Nephritis]] · [[Antiphospholipid Syndrome]] · [[Systemic Lupus Erythematosus]]
- **Biochemistry:** [[Oestrogen and Sex Bias in Autoimmunity]] · [[Apoptosis and Clearance of Cell Debris]] · [[NETosis and Neutrophil Extracellular Traps]]
- **Physiology:** [[Skin Barrier and UV Response]]
- **Medicine:** [[Haematologic Lupus]]
- **Dermatology:** [[Cutaneous Lupus Overview]]
- **Pharmacology:** [[Treatment Principles in Lupus]]
- **Microbiology:** [[Epstein-Barr Virus and Lupus]]
- **Paediatrics:** [[Neonatal Lupus]]
- **Investigations:** [[Complement Levels]]
- **MOC:** [[Lupus MOC]]
