// The four stages ADDS reports (SRDS: CN, EMCI, MCI, LMCI), in severity order, as the public pages
// describe them. The percentages are the boards' static example output, not a real result.
export const STAGES = [
  { code: 'CN', name: 'Cognitively normal', note: 'No impairment detected.', level: 1, example: 6.1 },
  { code: 'EMCI', name: 'Early MCI', note: 'Subtle memory changes.', level: 2, example: 87.4 },
  { code: 'MCI', name: 'Mild cognitive impairment', note: 'Noticeable changes.', level: 3, example: 4.9 },
  { code: 'LMCI', name: 'Late MCI', note: 'Higher progression risk.', level: 4, example: 1.6 },
];
