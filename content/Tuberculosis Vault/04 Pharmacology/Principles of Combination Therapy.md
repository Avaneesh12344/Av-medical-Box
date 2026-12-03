---
aliases: [Why multidrug therapy, Mutation frequency and combination, Early bactericidal and sterilising activity]
tags: [subject/pharmacology, type/concept, yield/high]
---
# Principles of Combination Therapy
> [!summary] TB needs several drugs at once because a cavity holds far more bacilli than the chance of a resistant mutant, and because different drugs kill different bacterial populations.

Back to [[Tuberculosis MOC]].

## Definition
Concurrent use of at least three or four drugs, chosen so that each prevents resistance to the others and together they kill every bacterial subpopulation (Katzung, Mitchison).

## Mechanism
1. Resistance arises by spontaneous chromosomal mutation, never by plasmid transfer ([[Mechanisms of Drug Resistance in TB]]).
2. Mutant frequency is about 1 in 10⁶ bacilli for isoniazid, streptomycin and ethambutol, and about 1 in 10⁸ for rifampicin [VERIFY].
3. A cavity holds 10⁷-10⁹ bacilli, so single-drug therapy always contains resistant mutants that then take over.
4. Mutations to different drugs are independent, so the chance of resistance to two drugs is the product: about 10⁻¹⁴ for isoniazid plus rifampicin.
5. Bacilli also live in different states, and each drug is best at one: rapidly dividing extracellular bacilli (isoniazid), intracellular bacilli in macrophages, slowly metabolising persisters in acidic caseum (pyrazinamide, rifampicin), and dormant bacilli that no drug reaches well.

```mermaid
flowchart TD
    A["Cavity: 10^7 to 10^9 bacilli"] --> B["Spontaneous mutants to each drug"]
    B --> C["Single drug: mutants selected"]
    B --> D["Two or more drugs: mutants to both about 10^-14"]
    C --> E["Treatment failure, resistance"]
    D --> F["Resistance prevented"]
    A --> G["Different bacterial populations"]
    G --> H["Fast: isoniazid"]
    G --> I["Persisters: rifampicin, pyrazinamide"]
```

## Values and interpretation
| Drug | Early bactericidal activity | Sterilising activity | Prevents resistance to others |
|---|---|---|---|
| [[Isoniazid]] | Highest | Moderate | High |
| [[Rifampicin]] | High | Highest | High |
| [[Pyrazinamide]] | Low | High (first 2 months) | Low to moderate |
| [[Ethambutol]] | Low | Low | Moderate |
| [[Streptomycin]] | Moderate | Low | Moderate |

Early bactericidal activity (EBA) is the fall in sputum counts in the first 2 days; sterilising activity is the ability to prevent relapse. Ranking per Mitchison [VERIFY].

## Clinical relevance
- Never add a single drug to a failing regimen: it becomes monotherapy for that drug ([[Treatment Failure and Relapse]]).
- Regimen length reflects sterilising drugs: with rifampicin plus pyrazinamide 6 months suffice, without pyrazinamide 9 months, without rifampicin 18 months or more ([[Intensive and Continuation Phases]]).
- Fixed-dose combinations enforce combination therapy ([[Dosing Strategies and Adherence]]).
- Drug-resistant disease needs at least four active drugs ([[Drug-resistant Tuberculosis]]).

> [!danger] High-yield points
> - Mutation rate: about 10⁻⁶ isoniazid, 10⁻⁸ rifampicin; both together about 10⁻¹⁴.
> - Rifampicin and pyrazinamide are the sterilising drugs.
> - Never add a single drug to a failing regimen.

> [!question] Viva questions
> 1. Why combination therapy? *Resistant mutants exist before treatment and bacilli live in different metabolic states.*
> 2. Mutation rate for isoniazid? *About 1 in 10⁶ bacilli.*
> 3. Which drugs sterilise? *Rifampicin and pyrazinamide.*
> 4. Why is 9 months needed without pyrazinamide? *Loss of the sterilising effect on persisters.*
> 5. What is EBA? *Fall in sputum bacillary count during the first 2 days of therapy.*

## Related
- **Pharmacology:** [[Isoniazid]] · [[Rifampicin]] · [[Pyrazinamide]] · [[Ethambutol]] · [[Intensive and Continuation Phases]]
- **Microbiology:** [[Mechanisms of Drug Resistance in TB]]
- **Medicine:** [[Drug-resistant Tuberculosis]]
- **MOC:** [[Tuberculosis MOC]]
