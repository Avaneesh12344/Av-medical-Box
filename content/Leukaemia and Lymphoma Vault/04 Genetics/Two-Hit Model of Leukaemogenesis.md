---
aliases: [Gilliland model, Class I and class II mutations, Cooperating mutations]
tags: [subject/genetics, type/concept, yield/high]
---
# Two-Hit Model of Leukaemogenesis
> [!summary] Leukaemia needs two cooperating classes of mutation: one that drives proliferation and survival, and one that blocks differentiation; neither alone causes acute leukaemia.

Back to [[Leukaemia and Lymphoma MOC]].

## Definition
The Gilliland-Griffin model (2002) of acute myeloid leukaemia pathogenesis. It differs from Knudson: the two hits are **different classes of gene**, not two alleles of one gene.

## Mechanism
1. **Class I mutations** activate signalling, giving proliferation and survival advantage: *FLT3*-ITD, *KIT*, *RAS*, *JAK2*, *BCR::ABL1*, *PTPN11* ([[Tyrosine Kinase and JAK-STAT Signalling]]).
2. **Class II mutations** are mostly transcription factor lesions that block differentiation and give self-renewal: *PML::RARA*, *RUNX1::RUNX1T1*, *CBFB::MYH11*, *KMT2A* fusions, *CEBPA*, *NPM1*.
3. Class I alone gives a myeloproliferative disease; class II alone gives a preleukaemic clone; **both** give acute leukaemia (blasts that proliferate and cannot mature).
4. Modern view: a multistep process with a third class (epigenetic regulators such as *DNMT3A*, *IDH*, *TET2*) and clonal evolution ([[Epigenetic Mutations in Haematological Malignancy]], [[Clonal Haematopoiesis and Pre-malignant States]]).

```mermaid
flowchart TD
    A["Normal progenitor"] --> B["Class II: differentiation block"]
    A --> C["Class I: proliferation signal"]
    B --> D["Preleukaemic clone"]
    C --> E["Myeloproliferative state"]
    D --> F["Acute leukaemia: add class I"]
    E --> F
```

## Values and interpretation
| Class | Effect | Examples | Alone causes |
|---|---|---|---|
| I | Proliferation, survival | FLT3-ITD, KIT, RAS, BCR::ABL1 | Myeloproliferation |
| II | Block in differentiation | PML::RARA, RUNX1::RUNX1T1, CBFB::MYH11 | Preleukaemia |
| Epigenetic | Altered gene expression | DNMT3A, IDH1/2, TET2 | Clonal haematopoiesis |

## Clinical relevance
- Explains why *RUNX1::RUNX1T1* patients commonly carry *KIT* or *FLT3* mutations ([[Core Binding Factor AML]], [[NPM1 and FLT3 AML]]) and why FLT3-ITD adds poor risk ([[Cytogenetic and Molecular Risk Groups]]).
- Therapy targets each class: kinase inhibitors for class I ([[FLT3 and IDH Inhibitors]], [[BCR-ABL Tyrosine Kinase Inhibitors]]), differentiating agents for class II ([[ATRA and Arsenic Trioxide]]).
- Contrast with [[Knudson Two-Hit Hypothesis]].
- See also: [[Acute Myeloid Leukaemia]], [[Acute Promyelocytic Leukaemia]].

> [!danger] High-yield points
> - Class I (proliferation) + class II (differentiation block) = acute leukaemia.
> - Different from Knudson: two different gene classes, not two alleles.
> - Epigenetic mutations add a third layer.

> [!question] Viva questions
> 1. What are class I mutations? *Those activating proliferation signals (FLT3-ITD, KIT, RAS, BCR::ABL1).*
> 2. Class II? *Mostly transcription factor lesions blocking differentiation (PML::RARA, CBF fusions).*
> 3. Difference from Knudson? *Cooperation of two gene classes versus loss of both alleles of one.*

> [!example] Typical exam case
> A 30-year-old has AML with t(8;21) and a KIT mutation. The RUNX1::RUNX1T1 fusion is a class II lesion and the KIT mutation a class I lesion: both are needed for leukaemia.

## Related
- **Genetics:** [[Epigenetic Mutations in Haematological Malignancy]] · [[Clonal Haematopoiesis and Pre-malignant States]] · [[Cytogenetic and Molecular Risk Groups]] · [[Knudson Two-Hit Hypothesis]]
- **Pathology:** [[Core Binding Factor AML]] · [[NPM1 and FLT3 AML]] · [[Acute Myeloid Leukaemia]] · [[Acute Promyelocytic Leukaemia]]
- **Biochemistry:** [[Tyrosine Kinase and JAK-STAT Signalling]]
- **Pharmacology:** [[FLT3 and IDH Inhibitors]] · [[BCR-ABL Tyrosine Kinase Inhibitors]] · [[ATRA and Arsenic Trioxide]]
- **MOC:** [[Leukaemia and Lymphoma MOC]]
