---
aliases: [Treatment failure, Relapse, Why TB treatment fails]
tags: [subject/pharmacology, type/concept, yield/high]
---
# Treatment Failure and Relapse
> [!summary] Treatment fails when too few effective drugs reach the bacilli, usually because of missed doses, malabsorption or unrecognised resistance; the remedy is testing and changing at least two drugs, never adding one.

Back to [[Tuberculosis MOC]].

## Definition
**Failure:** persistent or recurrent positive culture or smear at month 5 or later. **Relapse:** recurrence after a documented cure or completed treatment (WHO, Katzung).

## Mechanism
1. Non-adherence or poor-quality drugs cause sub-therapeutic levels.
2. Malabsorption (diabetes, HIV, severe illness) reduces drug exposure.
3. Selection of resistant mutants follows ([[Mechanisms of Drug Resistance in TB]]).
4. Large cavities and poor drug penetration leave persisters ([[Drug Penetration and Compartments]]).
5. Re-infection (not true relapse) can occur in high-burden settings.

```mermaid
flowchart TD
    A["Positive culture at month 5 or later"] --> B["Check adherence and absorption"]
    A --> C["Send Xpert and DST"]
    C --> D["Susceptible"]
    C --> E["Resistant"]
    D --> F["Fix adherence, repeat regimen"]
    E --> G["Build a new regimen with at least 4 effective drugs"]
    B --> H["Treat comorbidity: diabetes, HIV"]
```

## Values and interpretation
| Cause | Clue | Action |
|---|---|---|
| Non-adherence | Missed doses, urine isoniazid test negative | Counselling, supervised therapy |
| Malabsorption | Diabetes, HIV, diarrhoea | Treat cause, consider drug levels |
| Drug resistance | Xpert RIF resistant | See [[Drug-resistant Tuberculosis]] |
| Re-infection | New strain on genotyping | Treat as new case |

## Clinical relevance
- Never add a single drug to a failing regimen ([[Principles of Combination Therapy]]).
- Request DST on a culture before changing the regimen ([[Culture and DST]]).
- Relapse is often drug-susceptible and treated with the standard regimen after testing ([[Standard Treatment Regimens]]).

> [!danger] High-yield points
> - Failure: positive at 5 months or later.
> - Do not add one drug to a failing regimen.
> - Test for resistance in every failure and relapse.

> [!question] Viva questions
> 1. Definition of failure? *Positive culture or smear at month 5 or later.*
> 2. Commonest reason? *Poor adherence.*
> 3. What test must be sent? *Xpert and drug susceptibility testing.*
> 4. Why not add a single drug? *It creates monotherapy and selects resistance.*
> 5. Relapse vs re-infection? *Genotyping distinguishes them.*

## Related
- **Pharmacology:** [[Principles of Combination Therapy]] · [[Drug Penetration and Compartments]]
- **Microbiology:** [[Mechanisms of Drug Resistance in TB]]
- **Medicine:** [[Drug-resistant Tuberculosis]] · [[Standard Treatment Regimens]]
- **Investigations:** [[Culture and DST]]
- **MOC:** [[Tuberculosis MOC]]
