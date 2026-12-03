---
aliases: [Knudson hypothesis, Two-hit hypothesis, Retinoblastoma model, Tumour suppressor inactivation]
tags: [subject/genetics, type/concept, yield/high]
---
# Knudson Two-Hit Hypothesis
> [!summary] A tumour suppressor gene needs both alleles inactivated for a cell to become malignant; inherited disease means one hit is already present in every cell, so cancer arises early, in multiple sites and in many family members.

Back to [[Leukaemia and Lymphoma MOC]].

## Definition
Alfred Knudson (1971) analysed retinoblastoma and proposed that two successive mutations ("hits") are needed to inactivate both copies of a tumour suppressor gene (*RB1*) in a single cell (Robbins).

## Mechanism
1. **Hereditary form:** the child inherits one defective *RB1* allele (germline first hit, present in all cells). Only a single somatic second hit is needed in any retinal cell, which is very probable, so tumours are **bilateral, multifocal, early** (mean about 1 year) and the trait is inherited dominantly.
2. **Sporadic form:** two independent somatic hits in the same cell are rare, so tumours are **unilateral, unifocal, later** (mean about 2 years).
3. The second hit is often loss of the normal allele: deletion, mitotic recombination, gene conversion (all producing **loss of heterozygosity**), point mutation or promoter methylation ([[Epigenetic Mutations in Haematological Malignancy]]).
4. The cell is recessive (both alleles lost) but the family trait looks dominant, because the second hit is so probable.

```mermaid
flowchart TD
    A["Normal cell: two RB1 alleles"] --> B["Germline first hit: hereditary"]
    A --> C["Somatic first hit: sporadic"]
    B --> D["Second somatic hit: loss of heterozygosity"]
    C --> D
    D --> E["Both alleles lost: tumour suppressor inactive"]
    E --> F["Cell cycle checkpoint lost: unchecked proliferation"]
```

## Values and interpretation
| Feature | Hereditary retinoblastoma | Sporadic retinoblastoma |
|---|---|---|
| First hit | Germline, every cell | Somatic |
| Number of hits needed after birth | One | Two |
| Laterality | Bilateral, multifocal | Unilateral, single |
| Age | Younger | Older |
| Second cancers | Osteosarcoma, sarcomas | No |

## Clinical relevance in leukaemia and lymphoma
- Applies to tumour suppressors only; **oncogenes need one gain-of-function hit** ([[Oncogene Activation Mechanisms]]).
- Haematological examples: **TP53** (Li-Fraumeni; del(17p) plus mutation in CLL and DLBCL), **13q14 deletion in CLL** (miR-15a/16-1 and *RB1* region), **ATM** (11q22.3; ataxia-telangiectasia), **CDKN2A** (ALL) ([[Tumour Suppressor Genes in Haematological Malignancy]], [[Inherited Predisposition Syndromes]]).
- Some suppressors are haploinsufficient: one hit already reduces function (*RUNX1*, *TP53* dosage).
- Compare with the cooperation model of leukaemia: [[Two-Hit Model of Leukaemogenesis]]; checkpoint biochemistry: [[Cell Cycle and Checkpoints]].

> [!danger] High-yield points
> - Hereditary: germline hit + one somatic hit = early, bilateral, multifocal; sporadic: two somatic hits.
> - Second hit mechanisms: deletion, mitotic recombination, gene conversion, mutation, methylation (loss of heterozygosity).
> - Tumour suppressors need two hits; oncogenes need one.

> [!question] Viva questions
> 1. State Knudson's hypothesis. *Both alleles of a tumour suppressor gene must be inactivated; hereditary cases inherit the first hit.*
> 2. Why is hereditary retinoblastoma bilateral? *Every retinal cell already carries the first hit; one further hit is probable in many cells.*
> 3. Haematological example? *TP53 in Li-Fraumeni, or del(17p) with TP53 mutation in CLL.*

> [!example] Typical exam case
> A 1-year-old has bilateral retinoblastoma and later develops osteosarcoma; the father had a childhood eye tumour. Hereditary RB1 mutation: germline first hit plus somatic second hits.

## Related
- **Genetics:** [[Epigenetic Mutations in Haematological Malignancy]] · [[Oncogene Activation Mechanisms]] · [[Tumour Suppressor Genes in Haematological Malignancy]] · [[Inherited Predisposition Syndromes]] · [[Two-Hit Model of Leukaemogenesis]]
- **Biochemistry:** [[Cell Cycle and Checkpoints]]
- **MOC:** [[Leukaemia and Lymphoma MOC]]
