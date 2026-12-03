---
aliases: [TB resistance overview, Genotype-phenotype, Heteroresistance, Acquired vs primary resistance]
tags: [subject/microbiology, type/concept, yield/high]
---
# Mechanisms of Drug Resistance in TB
> [!summary] TB resistance comes from spontaneous chromosomal mutations that are selected when too few active drugs are present; each drug has its own gene, which is why single genes can be tested and why resistance accumulates in steps.

Back to [[Tuberculosis MOC]].

## Definition
Loss of susceptibility of *M. tuberculosis* to anti-TB drugs by genetic change, either **acquired** during poor treatment or **primary** (transmitted) from a resistant source (WHO, Katzung).

## Mechanism
1. Resistance arises only by **spontaneous chromosomal point mutations or deletions**; there is no plasmid or horizontal transfer in *M. tuberculosis*.
2. A mutant exists before therapy at a fixed frequency ([[Principles of Combination Therapy]]).
3. Inadequate therapy kills susceptible bacilli and leaves mutants, which then multiply: **selection**.
4. Mutations accumulate drug by drug, so resistance climbs a ladder from mono-resistance to MDR to XDR.
5. Mutations often cost fitness; compensatory mutations restore growth, and some resistant strains transmit well (katG S315T).
6. A single patient may carry mixed populations (**heteroresistance**), so a test can miss a minority resistant clone.

```mermaid
stateDiagram-v2
    [*] --> Susceptible
    Susceptible --> HrTB: katG or inhA
    Susceptible --> RRTB: rpoB
    HrTB --> MDR: rpoB added
    RRTB --> MDR: katG or inhA added
    MDR --> PreXDR: gyrA added
    PreXDR --> XDR: bedaquiline or linezolid resistance
```

## Values and interpretation
| Drug | Gene | Detail note |
|---|---|---|
| Rifampicin | *rpoB* | [[rpoB and Rifampicin Resistance]] |
| Isoniazid, ethionamide | *katG*, *inhA* | [[katG inhA and Isoniazid Resistance]] |
| Pyrazinamide | *pncA* | [[pncA and Pyrazinamide Resistance]] |
| Ethambutol | *embB* | [[embB and Ethambutol Resistance]] |
| Fluoroquinolones | *gyrA*, *gyrB* | [[gyrA and Fluoroquinolone Resistance]] |
| Aminoglycosides, capreomycin | *rrs*, *rpsL*, *eis*, *tlyA* | [[Aminoglycoside and Capreomycin Resistance]] |
| Bedaquiline, clofazimine | *Rv0678*, *atpE* | [[Bedaquiline and Clofazimine Resistance]] |
| Linezolid | *rplC*, *rrl* | [[Linezolid Resistance]] |
| Delamanid, pretomanid | *ddn*, *fbi* genes | [[Nitroimidazole Resistance]] |

## Clinical relevance
- Causes: missed doses, poor-quality drugs, wrong regimens, treatment interruption, transmission ([[Treatment Failure and Relapse]]).
- Rifampicin resistance usually accompanies isoniazid resistance, so treat as MDR until proven otherwise ([[Drug-resistant Tuberculosis]]).
- Genotypic tests (Xpert, line probe assay, sequencing) are fast; phenotypic tests need weeks ([[Culture and DST]], [[Xpert MTB-RIF]]).
- Intrinsic resistance is separate: [[Efflux Pumps and Intrinsic Resistance]].

> [!danger] High-yield points
> - TB resistance: spontaneous chromosomal mutations; no plasmids.
> - Single gene per drug allows genotypic testing.
> - Resistance accumulates in steps: Hr-TB or RR-TB → MDR → pre-XDR → XDR.

> [!question] Viva questions
> 1. How does TB become resistant? *Spontaneous chromosomal mutation selected by inadequate therapy.*
> 2. Is plasmid transfer involved? *No.*
> 3. What is primary resistance? *Resistance in a newly infected patient from a resistant source.*
> 4. What is heteroresistance? *Mixed susceptible and resistant bacilli in one patient.*
> 5. Order of resistance accumulation? *Mono-resistance, then MDR, pre-XDR and XDR.*

## Related
- **Pharmacology:** [[Principles of Combination Therapy]] · [[Treatment Failure and Relapse]]
- **Microbiology:** [[rpoB and Rifampicin Resistance]] · [[katG inhA and Isoniazid Resistance]] · [[gyrA and Fluoroquinolone Resistance]] · [[Efflux Pumps and Intrinsic Resistance]]
- **Medicine:** [[Drug-resistant Tuberculosis]]
- **Investigations:** [[Culture and DST]] · [[Xpert MTB-RIF]]
- **MOC:** [[Tuberculosis MOC]]
