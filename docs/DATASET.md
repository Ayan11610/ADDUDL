# ADDUDL: MRI dataset decision

30 Nov 2026 · decided by the team. Wherever this kit mentions the dataset, it refers to this file. Update it once dataset access is settled.

## Summary

ADDUDL will use a full dataset with a CN (cognitively normal) class if the team gets access to one. Until then, the default is the Kaggle Multi-Stage Alzheimer's MRI dataset, with the screening questionnaire deciding CN. The SRDS stays unchanged (CN, EMCI, LMCI, MCI).

The AI work is in the 8th semester. The only 7th-semester effect is the **upload gate** below.

## Option A (preferred): a dataset that includes CN

Use this if the team gets access to a dataset with a CN class, from one of these sources:

- ADNI, with the supervisor (Dr. Muhammad Bilal) applying for access.
- A public re-upload (for example on Kaggle) with CN plus the SRDS stages, all from one source.

Design: the MRI model classifies CN, EMCI, LMCI and MCI directly, matching the SRDS. The screening questionnaire is an extra input to the doctor's report, not the only way to reach CN.

**Rule:** never add CN images from a different dataset to Option B's data. The model would learn to tell the sources apart, not the disease stages.

## Option B (current default): Kaggle 4-stage dataset + screening gate

The default until Option A is available. Dataset: *Multi-Stage Alzheimer's MRI Dataset (MCI to AD)* by Samah Abuayeid on Kaggle (https://www.kaggle.com/samahabuayied). It has preprocessed 2D MRI slices, already split into `train` and `test`, with four classes: AD, MCI, EMCI and LMCI. It has no CN class.

Flow:

1. The patient takes the screening questionnaire.
2. If the screening result is normal, ADDS reports CN and no MRI is needed.
3. If the screening flags possible impairment, an MRI can be uploaded.
4. The model labels the scan EMCI, LMCI, MCI or AD, and Grad-CAM shows the regions it relied on.
5. The doctor's LLM-generated report combines the screening result and the MRI result.

Why this holds up: clinics also start with cognitive tests and usually order an MRI only when something looks wrong. CN is still a possible ADDS result; it comes from screening, not from the model.

Rules for Option B:

- **Upload gate (decided 30 Nov 2026, built in the 7th semester, module 4, feature F9):** both patients and doctors can upload an MRI, but only for a patient whose **latest** cognitive screening has `mriRecommended = true`. The backend enforces it; the UI explains it. It sits behind one setting, `MRI_UPLOAD_REQUIRES_FLAGGED_SCREENING=true` in the backend `.env`, so Option A can switch it off.
- Every report notes that the MRI model stages impairment but cannot confirm a healthy brain (8th semester).
- How AD appears (its own label, or reported as the most advanced stage) is open (decision D12 in `DECISIONS.md`). AD is not in the SRDS, so either choice is noted as a deviation in the final report.

## Switching from B to A later

The 7th-semester work does not depend on the dataset, so switching costs little. If Option A becomes available, update:

- **Model:** retrain on the new dataset; output classes become CN, EMCI, LMCI, MCI (+ AD if present).
- **Upload rule:** set `MRI_UPLOAD_REQUIRES_FLAGGED_SCREENING=false`.
- **Reports:** remove the "cannot confirm a healthy brain" note; update the LLM report prompt for the new classes.
- **Result labels:** add CN to the MRI result labels in the backend and the result screens.
- **Final report:** update the dataset description, class counts and any deviation notes.

Keep the class list in one config file (`shared/classes.json`, created in the 8th semester) used by both the backend and the frontend, so switching datasets means changing one file.

## Limitations (Option B)

- The model always outputs an impairment stage, even for a healthy scan uploaded by mistake.
- A confidence threshold cannot stand in for a CN class; low confidence does not mean "normal".
- The dataset is probably re-shared ADNI data. Cite ADNI as the original source.
- Slices from one patient may appear in both train and test, which would inflate accuracy. Split by patient if the file names allow it; if not, say so in the final report.

## Open actions

- [ ] Confirm with the supervisor that "screening covers CN" is an acceptable reading of the SRDS.
- [ ] Ask the supervisor to apply for ADNI access.
- [ ] Keep looking for a public single-source dataset with a CN class.
- [ ] Record the image count per class in Option B's dataset.
- [ ] Decide how AD is shown in reports (D12).
