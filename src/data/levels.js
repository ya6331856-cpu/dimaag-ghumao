export const PLAYABLE_LEVELS = [
  {
    id: 322,
    kind: "numbers",
    prompt: "Light up all of the numbers.",
    hint: "Har number ko ek baar tap karo.",
    solution: "Sabhi 6 number buttons ko light kar do.",
    explanation: "Shabash! Saare numbers light ho gaye.",
  },
  {
    id: 378,
    kind: "young",
    prompt: "Make her younger.",
    hint: "Cake par likhi age ko dhyaan se dekho.",
    solution: "Number 9 wali candle hata do.",
    explanation: "Ab cake par sirf 1 bacha hai. Woh bahut young ho gayi!",
  },
  {
    id: 432,
    kind: "freezing",
    prompt: "They are freezing! Help them!",
    hint: "Thandi hawa andar aa rahi hai, aur fireplace khaali hai.",
    solution: "Pehle window band karo, phir lakdi fireplace mein rakho.",
    explanation: "Window band aur fireplace warm — ab sab safe hain!",
  },
  {
    id: 521,
    kind: "fruits",
    prompt: "Calm down the angry fruits!",
    hint: "Har gusse wale fruit ko gently tap karo.",
    solution: "Bowl mein maujood sabhi 5 fruits ko calm karo.",
    explanation: "Great! Ab sab fruits shaant hain.",
  },
  {
    id: 552,
    kind: "math",
    prompt: "Who knows the correct answer?",
    hint: "Maths mein multiplication pehle hota hai.",
    solution: "10 + (10 × 3) = 40.",
    explanation: "Correct! Multiplication pehle solve hota hai.",
  },
  {
    id: 571,
    kind: "drummer",
    prompt: "Help the drummer.",
    hint: "Blue bird ko drummer ke paas le jao.",
    solution: "Bird ko select karo, phir drum par tap karo.",
    explanation: "Bird ne beat pakad li! Drummer ab akela nahi hai.",
  },
];

export const TOTAL_LEVELS = 2000;
export const LEVEL_BANK = Object.fromEntries(PLAYABLE_LEVELS.map((level) => [level.id, level]));

export function getLevel(levelId) {
  return LEVEL_BANK[levelId] || null;
}
