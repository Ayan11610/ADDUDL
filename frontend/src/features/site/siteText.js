// Text of the FAQ and the legal pages: the D17 draft in docs/LEGAL-TEXT.md (8 Dec 2026), waiting
// for team approval. Change it there first, then here.
export const SUPPORT_EMAIL = 'adds.cuiwah@gmail.com';
export const LEGAL_UPDATED = 'Updated 8 Dec 2026';

export const FAQ = [
  ['Is ADDS a diagnosis?', 'No. ADDS gives supporting information only. A doctor makes any diagnosis; see the Medical disclaimer.'],
  ['Which MRI files are supported?', 'Brain MRI images as JPG or PNG files, up to 50 MB each. Uploading opens once your screening recommends an MRI.'],
  ['How long does analysis take?', 'MRI analysis comes in a later release. Until then, your scans are stored securely for your doctor to see.'],
  ['Who sees my results?', 'Only you and the doctors who have confirmed an appointment with you. The administrator manages accounts.'],
  ['How do I book a doctor?', 'Log in as a patient, open Find a doctor, choose a doctor and a free time, and send the request. The doctor then confirms it.'],
  ['Can I download my report?', 'Reports come in a later release. You can already see your screening results and scans in your account.'],
];

export const LEGAL = {
  disclaimer: {
    title: 'Medical disclaimer',
    clauses: [
      ['Not a diagnosis', 'ADDS is a decision-support tool built as a university project. Its screening results and any analysis it shows are supporting information only. They are not a medical diagnosis and do not replace an examination by a qualified doctor.'],
      ['Screening results', 'The cognitive screening is a short questionnaire scored by fixed rules. A low or high result shows whether further assessment, such as an MRI scan, may be worth discussing with a doctor. A low result does not rule out a condition.'],
      ['The doctor decides', 'Final diagnostic and treatment decisions remain the responsibility of the doctor who reviews your case. Doctors on ADDS are checked by the administrator before they can see patient records.'],
      ['Emergencies', 'ADDS is not an emergency service. If you or someone you care for needs urgent help, contact your doctor or the nearest emergency service.'],
      ['Contact', `Questions about this disclaimer can be sent to ${SUPPORT_EMAIL}.`],
    ],
  },
  privacy: {
    title: 'Privacy policy',
    clauses: [
      ['Scope', 'This policy covers the personal and health information that patients, doctors and the administrator give to ADDS when they register and use the system.'],
      ['Data we collect', [
        'All accounts: name, email address, role and account status.',
        'Patients: age, gender, phone number and optional medical history; screening answers and results; MRI scans uploaded by the patient or their doctor; appointment dates, times and reasons.',
        'Doctors: specialization and PMDC licence number.',
        'Passwords: handled by the sign-in service and never stored by ADDS in readable form.',
      ]],
      ['How data is used', "Your data is used only to run ADDS: to sign you in, score screenings, store scans, arrange appointments, and let your doctor review your case. It is not sold or shared for advertising. All traffic uses HTTPS. Data sits in a protected database, and MRI scans sit in private storage that only ADDS's server can reach."],
      ['Your rights', 'Only you and the doctors who have confirmed an appointment with you can see your screenings and scans. The administrator manages accounts. You can view and correct your profile at any time in Settings. For any other request about your data, contact us.'],
      ['Contact', `Send privacy questions or requests to ${SUPPORT_EMAIL}.`],
    ],
  },
  terms: {
    title: 'Terms of use',
    clauses: [
      ['Who can use ADDS', 'Patients aged 18 or over and qualified doctors may register. Doctor accounts can use clinical features only after the administrator has verified their PMDC licence number.'],
      ['Your account', 'Keep your password private and give accurate information. You are responsible for what is done with your account. Sessions end after a period of inactivity to protect your data.'],
      ['Acceptable use', 'Upload only brain MRI images you are entitled to share, for the patient they belong to. Do not try to reach records that are not yours or misuse the system. The administrator may block accounts that break these terms.'],
      ['Medical use', 'ADDS supports, but does not replace, medical advice; see the Medical disclaimer. Appointments are requests until the doctor confirms them.'],
      ['Contact', `Questions about these terms can be sent to ${SUPPORT_EMAIL}.`],
    ],
  },
};
