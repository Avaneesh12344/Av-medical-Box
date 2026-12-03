---
aliases: [T315I gatekeeper mutation, BCR-ABL kinase domain mutations, Imatinib resistance]
tags: [subject/pharmacology, type/concept, yield/high]
---
# TKI Resistance and T315I
> [!summary] Resistance to CML therapy mostly comes from point mutations in the ABL kinase domain, the "gatekeeper" T315I being untouched by first- and second-generation inhibitors.

Back to [[Leukaemia and Lymphoma MOC]].

## Definition
Loss of response to BCR-ABL inhibitors from mutations or other mechanisms.

## Mechanism
1. **Kinase domain mutations** (about 40-50% of failures) alter drug binding: P-loop mutations (Y253H, E255K), **T315I** (gatekeeper, removes the hydrogen bond), F359V.
2. **BCR::ABL1 amplification** or overexpression.
3. **Efflux or influx changes:** ABCB1 (P-gp) up, OCT1 down.
4. **BCR-ABL-independent** pathways and leukaemic stem-cell persistence.
5. Non-adherence and low drug levels are the commonest cause.

```mermaid
flowchart TD
    A["Suboptimal response"] --> B["Check adherence and levels"]
    A --> C["Kinase domain mutation test"]
    C --> D["No mutation: switch to second-generation TKI"]
    C --> E["T315I: ponatinib, asciminib, or transplant"]
    C --> F["Other mutation: choose TKI by sensitivity"]
```

## Values and interpretation
| Mutation | Drug choice |
|---|---|
| Y253H, E255K, F359V | Dasatinib or nilotinib depending on mutation |
| T315I | Ponatinib, asciminib; transplant |
| None | Consider adherence, another TKI |

## Clinical relevance
- Triggered by failure on molecular milestones ([[PCR and BCR-ABL Monitoring]]).
- Drugs: [[BCR-ABL Tyrosine Kinase Inhibitors]]; background: [[Chronic Myeloid Leukaemia]], [[Oncogene Activation Mechanisms]].
- Response data feed [[Staging and Prognosis of Leukaemia]]; compare with other resistance logic in [[Oncogene Activation Mechanisms]].
- Mutation testing uses [[Next-Generation Sequencing Panels]].

> [!danger] High-yield points
> - T315I is the gatekeeper mutation: resistant to imatinib, dasatinib, nilotinib.
> - Test kinase domain mutations at failure.
> - Ponatinib and asciminib treat T315I.

## Related
- **Genetics:** [[Oncogene Activation Mechanisms]]
- **Pathology:** [[Chronic Myeloid Leukaemia]]
- **Medicine:** [[Staging and Prognosis of Leukaemia]]
- **Investigations:** [[PCR and BCR-ABL Monitoring]] · [[Next-Generation Sequencing Panels]]
- **Pharmacology:** [[BCR-ABL Tyrosine Kinase Inhibitors]]
- **MOC:** [[Leukaemia and Lymphoma MOC]]
