export const TOTAL_LEVELS = 2000;

export const PLAYABLE_LEVELS = [
  {
    id: 1,
    kind: "animals",
    prompt: "Which one is the biggest?",
    hint: "Dhyaan se dekho — yahan size ka trick hai, real-life size ka nahi.",
    solution: "Screen par sabse bada shape lion ka hai.",
    explanation: "LION HAS THE BIGGEST SHAPE.",
  },
  {
    id: 2,
    kind: "flower",
    prompt: "How to blossom this flower?",
    hint: "Badal ko flower ke upar lao. Baarish se kali khil jayegi.",
    solution: "Blue cloud ko tap karke flower par rain karao.",
    explanation: "The flower blossomed! Great work.",
  },
  {
    id: 3,
    kind: "numbers",
    prompt: "Light up all of the numbers.",
    hint: "Har number ko ek baar tap karo.",
    solution: "Sabhi 6 number buttons ko light kar do.",
    explanation: "All numbers are glowing!",
  },
  {
    id: 4,
    kind: "young",
    prompt: "Make her younger.",
    hint: "Cake par likhi age ko dhyaan se dekho.",
    solution: "Number 9 wali candle hata do.",
    explanation: "You made her younger!",
  },
  {
    id: 5,
    kind: "freezing",
    prompt: "They are freezing! Help them!",
    hint: "Thandi hawa rokne ke liye window band karo.",
    solution: "Pehle window band karo, phir fireplace mein lakdi rakho.",
    explanation: "The room is warm again!",
  },
  {
    id: 6,
    kind: "fruits",
    prompt: "Calm down the angry fruits!",
    hint: "Har gusse wale fruit ko gently tap karo.",
    solution: "Bowl mein maujood sabhi 5 fruits ko calm karo.",
    explanation: "All fruits are calm now!",
  },
  {
    id: 7,
    kind: "math",
    prompt: "Who knows the correct answer?",
    hint: "Multiplication pehle hota hai.",
    solution: "10 + (10 × 3) = 40.",
    explanation: "40 is the correct answer!",
  },
  {
    id: 8,
    kind: "drummer",
    prompt: "Help the drummer.",
    hint: "Blue bird ko drummer ke paas le jao.",
    solution: "Bird ko select karo, phir drum par tap karo.",
    explanation: "The drummer has a new bandmate!",
  },
];

export function getLevel(levelId) {
  return PLAYABLE_LEVELS.find((level) => level.id === levelId) || null;
}
