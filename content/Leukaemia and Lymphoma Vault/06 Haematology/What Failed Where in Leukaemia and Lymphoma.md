---
aliases: [Pathogenesis table leukaemia lymphoma, Failure points in haematological malignancy, Comparison of defects]
tags: [subject/haematology, type/concept, yield/high]
---
# What Failed Where in Leukaemia and Lymphoma
> [!summary] One table of what fails, in what cell, to produce each leukaemia or lymphoma: the lesion class (proliferation, survival, differentiation, genome stability) and the disease it produces.

Back to [[Leukaemia and Lymphoma MOC]].

## Definition
Integrated overview of the defects behind haematological malignancy.

## Mechanism
```mermaid
flowchart TD
    A["Normal cell at one stage"] --> B["Initiating hit: translocation or mutation"]
    B --> C["Survival: BCL2"]
    B --> D["Proliferation: MYC, cyclin D1, kinases"]
    B --> E["Block in differentiation"]
    B --> F["Genome instability: TP53, ATM"]
    C --> G["Clonal expansion"]
    D --> G
    E --> G
    F --> G
    G --> H["Microenvironment and immune evasion"]
    H --> I["Overt disease"]
```

## Values and interpretation
| What fails | Where | Mechanism | Disease examples |
|---|---|---|---|
| Proliferation signal (class I) | Receptor kinase | BCR::ABL1, FLT3-ITD, JAK2 V617F, ALK | [[Chronic Myeloid Leukaemia]], [[NPM1 and FLT3 AML]], [[Myeloproliferative Neoplasms]], [[Anaplastic Large Cell Lymphoma]] |
| Differentiation block (class II) | Transcription factor | PML::RARA, RUNX1::RUNX1T1, PAX5/IKZF1 loss | [[Acute Promyelocytic Leukaemia]], [[Core Binding Factor AML]], [[B-cell Acute Lymphoblastic Leukaemia]] |
| Apoptosis | BCL2 family | t(14;18), miR-15/16 loss | [[Follicular Lymphoma]], [[Chronic Lymphocytic Leukaemia]] |
| Cell cycle | Cyclin/MYC | t(11;14), t(8;14) | [[Mantle Cell Lymphoma]], [[Burkitt Lymphoma]] |
| Tumour suppressor (two-hit) | TP53, ATM, RB1, CDKN2A | Deletion + mutation | CLL, [[Diffuse Large B-cell Lymphoma]] |
| Epigenetics | DNMT3A, TET2, IDH, EZH2 | Altered methylation | AML, [[Peripheral T-cell and NK-T-cell Lymphomas]] |
| Signalling survival | NF-κB, BCR, JAK-STAT | CARD11, MYD88, REL, TNFAIP3 | ABC DLBCL, [[Hodgkin Lymphoma]], MALT |
| Immune evasion | PD-L1, MHC I | 9p24.1 amplification | Hodgkin lymphoma |
| Antigen or viral drive | Chronic stimulation | EBV, HTLV-1, H. pylori, HIV | [[Burkitt Lymphoma]], [[Adult T-cell Leukaemia and Lymphoma]], MALT |
| Immune surveillance | Immunodeficiency | PTLD, HIV lymphoma | [[Immunodeficiency and Lymphoma]] |
| DNA breaks | RAG, AID, topoisomerase | Translocations | All translocation-driven disease |

## Clinical relevance
- Each row has a test and a drug target ([[Chromosomal Translocations Master Table]], [[Principles of Lymphoma Therapy]]).
- Models: [[Knudson Two-Hit Hypothesis]], [[Two-Hit Model of Leukaemogenesis]]; map version: [[Cell of Origin Map]].

> [!danger] High-yield points
> - Classes of failure: proliferation, differentiation, survival, cell cycle, genome stability, epigenetics, immune evasion.
> - Acute leukaemia = class I + class II; indolent lymphoma = survival block.
> - Immune and viral drive add to genetics in lymphoma.

## Related
- **Genetics:** [[Chromosomal Translocations Master Table]] · [[Knudson Two-Hit Hypothesis]] · [[Two-Hit Model of Leukaemogenesis]]
- **Pathology:** [[Chronic Myeloid Leukaemia]] · [[NPM1 and FLT3 AML]] · [[Myeloproliferative Neoplasms]] · [[Anaplastic Large Cell Lymphoma]] · [[Acute Promyelocytic Leukaemia]] · [[Core Binding Factor AML]] · [[B-cell Acute Lymphoblastic Leukaemia]] · [[Follicular Lymphoma]] · [[Chronic Lymphocytic Leukaemia]] · [[Mantle Cell Lymphoma]] · [[Burkitt Lymphoma]] · [[Diffuse Large B-cell Lymphoma]] · [[Peripheral T-cell and NK-T-cell Lymphomas]] · [[Hodgkin Lymphoma]] · [[Adult T-cell Leukaemia and Lymphoma]]
- **Haematology:** [[Cell of Origin Map]]
- **Immunology:** [[Immunodeficiency and Lymphoma]]
- **Pharmacology:** [[Principles of Lymphoma Therapy]]
- **MOC:** [[Leukaemia and Lymphoma MOC]]
