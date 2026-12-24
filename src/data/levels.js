export const TOTAL_LEVELS = 2000;

export const LEVEL_BANK = {
  14: {
    id: 14,
    title: "AUTO ka pahiya gayab hai!",
    visual: "🛺",
    hint: "Gol cheez sawaal mein hi chhupi hai.",
    acceptedAnswers: ["o", "ओ"],
    explanation: "AUTO ke word mein O gol hota hai — clue usi letter mein hai.",
  },
};

export function getLevel(levelNumber) {
  return LEVEL_BANK[levelNumber] || null;
}
