---
aliases: [TB algorithm, Diagnostic approach to TB]
tags: [subject/moc, type/approach, yield/high]
---
# Approach to Tuberculosis
> [!summary] Suspect, test with Xpert, classify, treat, monitor and protect contacts: every step has one note to open.

Back to [[Tuberculosis MOC]].

## Step 1: Who is presumptive TB?
Cough of 2 weeks or more, fever, night sweats, weight loss, haemoptysis; or a contact of a TB case, HIV, diabetes or malnutrition. See [[Pulmonary Tuberculosis]]; in children use [[Childhood Tuberculosis]].

## Step 2: Test
[[Xpert MTB-RIF]] first (sputum, or tissue, CSF, aspirate, stool as needed). Add [[Chest X-ray in TB]]. Use [[Sputum AFB Smear]] where Xpert is not available. Test everyone for HIV.

## Step 3: Classify
Bacteriologically confirmed or clinically diagnosed; site (pulmonary or [[Extrapulmonary Tuberculosis]]); new or retreatment; rifampicin result ([[Drug-resistant Tuberculosis]]).

## Step 4: Treat
[[Standard Treatment Regimens]] if susceptible; [[Second-line and Newer Drugs]] if resistant. Special hosts: [[TB-HIV Coinfection]], [[TB in Pregnancy]]. Watch for [[ATT Adverse Effects]].

## Step 5: Protect
Screen contacts, give preventive therapy where indicated ([[Contact Tracing and Infection Control]], [[Latent TB and Preventive Therapy]]).

## Flowchart
```mermaid
flowchart TD
    A["Cough 2 weeks or more, or contact, or HIV"] --> B[Xpert MTB-RIF]
    B -->|"RIF not detected"| D[Standard Treatment Regimens]
    B -->|"RIF resistance detected"| E[Drug-resistant Tuberculosis]
    B -->|"MTB not detected"| F[Chest X-ray in TB]
    F --> G["Clinical review, culture, other causes"]
    D --> H["Monitor smear at months 2, 5, 6"]
    E --> I[Second-line and Newer Drugs]
    D --> J[Contact Tracing and Infection Control]
    class B,D,E,F,I,J internal-link;
```

> [!danger] High-yield points
> - Test first, treat after, and always check rifampicin resistance.
> - MTB not detected on Xpert does not exclude TB.
> - HIV test for every TB patient.

## Related
- **Medicine:** [[Pulmonary Tuberculosis]] · [[Standard Treatment Regimens]] · [[Drug-resistant Tuberculosis]]
- **Investigations:** [[Xpert MTB-RIF]] · [[Chest X-ray in TB]]
- **PSM:** [[Contact Tracing and Infection Control]]
- **MOC:** [[Tuberculosis MOC]]
