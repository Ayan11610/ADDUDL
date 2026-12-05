// Screening score as the boards write it: "18/30". The maximum follows the screening rules (D1,
// decided with F8); the boards use 30.
const MAX_SCORE = 30;

export const scoreText = (score) => `${Math.round(score)}/${MAX_SCORE}`;
