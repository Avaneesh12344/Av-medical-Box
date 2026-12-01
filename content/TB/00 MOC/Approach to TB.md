---
aliases:
  - Approach to Tuberculosis
  - TB algorithm
tags:
  - subject/moc
  - type/approach
---
# Approach to TB
> [!summary] Stepwise path from a patient with cough to a confirmed, drug-susceptibility-tested, notified and treated case of TB.

Back to [[TB MOC]].

## Definitions and cut-offs
| Term                           | Definition (NTEP usage)                                                                                                     |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Presumptive pulmonary TB       | Cough ≥2 weeks, fever ≥2 weeks, significant weight loss, haemoptysis, night sweats, or any Chest X ray abnormality [VERIFY] |
| Microbiologically confirmed TB | Positive smear / NAAT / culture ([[Sputum Smear Microscopy]], [[CBNAAT and Truenat]], [[Mycobacterial Culture]])            |
| Clinically diagnosed TB        | Not confirmed microbiologically but diagnosed by a clinician on clinical, X-ray, histology grounds                          |
| New case                       | Never treated or treated <1 month                                                                                           |
| Previously treated             | ≥1 month of ATT in the past (relapse, treatment after failure, after loss to follow-up)                                     |
| RR / MDR / pre-XDR / XDR       | See [[Drug-Resistant Tuberculosis]]                                                                                         |

## Stepwise algorithm
1. **Screen:** symptoms ± [[Chest X-ray in TB]] in high-risk groups (contacts, [[TB-HIV Coinfection]], diabetes, malnutrition).
2. **Collect specimen:** sputum (two samples), or gastric aspirate/induced sputum in [[Childhood Tuberculosis]]; fluids/tissue for extrapulmonary disease ([[Pleural Fluid Analysis]], [[CSF Analysis]], [[FNAC and Biopsy]]).
3. **Test:** upfront molecular test ([[CBNAAT and Truenat]]) which gives *M. tuberculosis* detection + rifampicin resistance. Smear ([[Ziehl-Neelsen Staining]]) where NAAT unavailable.
4. **Universal DST:** if Rif-sensitive → [[Line Probe Assay]] for INH resistance; if Rif-resistant → second-line LPA + liquid culture DST.
5. **Notify on Ni-kshay** and start treatment: [[First-Line ATT Regimen]] or [[Drug-Resistant TB Regimens]].
6. **Support:** HIV and diabetes testing, [[Nikshay Poshan Yojana]], contact tracing with [[TB Preventive Treatment]] after excluding active disease ([[Latent TB Infection]]).
7. **Monitor:** follow-up smear/culture, LFT ([[ATT-Induced Hepatotoxicity]]), vision ([[Ethambutol]]).

## Flowchart
```mermaid
flowchart TD
A["Pulmonary Tuberculosis"] --> B["Sputum Smear Microscopy"]
A --> C["CBNAAT and Truenat"]
C -->|Rif sensitive| D["Line Probe Assay"]
C -->|Rif resistant| E["Drug-Resistant Tuberculosis"]
D --> F["First-Line ATT Regimen"]
E --> G["Drug-Resistant TB Regimens"]
C -->|Negative but suspicion high| H["Chest X-ray in TB"]
H --> I["Mycobacterial Culture"]
F --> J["NTEP"]
G --> J
J --> K["TB Preventive Treatment"]
class A,B,C,D,E,F,G,H,I,J,K internal-link;
```

## Extrapulmonary entry points
- Effusion → [[Pleural Fluid Analysis]] → [[Tuberculous Pleural Effusion]]
- Headache + fever + CN palsy → [[CSF Analysis]] → [[Tuberculous Meningitis]]
- Neck swelling → [[FNAC and Biopsy]] → [[Tuberculous Lymphadenitis]]
- Back pain + gibbus → [[Spinal Tuberculosis]]
- Ascites / ileocaecal mass → [[Abdominal Tuberculosis]]
- Sterile pyuria → [[Genitourinary Tuberculosis]]
- Infertility + amenorrhoea → [[Female Genital Tuberculosis]]

> [!danger] High-yield for INI-CET
> - NTEP now offers molecular testing upfront and universal DST for every diagnosed case [VERIFY].
> - Smear negative does not rule out TB; NAAT and culture do the heavy lifting.
> - [[Tuberculin Skin Test]] and [[IGRA]] detect infection, not disease.

## Related
- **Physiology:** [[Pulmonary Defence Mechanisms]], [[Cell-Mediated Immunity]]
- **Biochemistry:** [[Adenosine Deaminase]]
- **Microbiology:** [[Mycobacterium tuberculosis]], [[Mycobacterial Culture]]
- **Investigations:** [[CBNAAT and Truenat]], [[Line Probe Assay]], [[Chest X-ray in TB]]
- **Pharmacology:** [[First-Line ATT Regimen]], [[Drug-Resistant TB Regimens]]
- **PSM:** [[NTEP]]
- **MOC:** [[TB MOC]]

---
