import { useEffect, useMemo, useState } from "react";

const SAVE_KEY = "dimaag-ghumao-save-v1";
const STARTING_SAVE = {
  coins: 170,
  currentLevel: 14,
  completedLevels: [],
};

const PUZZLE = {
  level: 14,
  title: "AUTO ka pahiya gayab hai!",
  visual: "🛺",
  hint: "Gol cheez sawaal mein hi chhupi hai.",
  acceptedAnswers: ["o", "ओ"],
  explanation: "AUTO mein 'O' gol hota hai — wahi pahiye ka clue hai!",
};

function readSave() {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (!saved) return STARTING_SAVE;
    const parsed = JSON.parse(saved);
    return {
      coins: Number.isFinite(parsed.coins) ? parsed.coins : STARTING_SAVE.coins,
      currentLevel: Number.isFinite(parsed.currentLevel) ? parsed.currentLevel : STARTING_SAVE.currentLevel,
      completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
    };
  } catch {
    return STARTING_SAVE;
  }
}

export default function App() {
  const [save, setSave] = useState(readSave);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState("idle");
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  }, [save]);

  const isCompleted = useMemo(
    () => save.completedLevels.includes(PUZZLE.level),
    [save.completedLevels]
  );

  function checkAnswer(event) {
    event.preventDefault();
    if (!answer.trim()) {
      setResult("empty");
      return;
    }

    const normalized = answer.trim().toLocaleLowerCase("hi");
    const correct = PUZZLE.acceptedAnswers.includes(normalized);

    if (!correct) {
      setResult("wrong");
      return;
    }

    setResult("correct");
    if (!isCompleted) {
      setSave((current) => ({
        ...current,
        coins: current.coins + 10,
        completedLevels: [...current.completedLevels, PUZZLE.level],
      }));
    }
  }

  function resetPuzzle() {
    setAnswer("");
    setResult("idle");
    setShowHint(false);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">🧠</div>
          <div>
            <p className="eyebrow">PUZZLE TIME</p>
            <h1>Dimaag Ghumao</h1>
          </div>
        </div>
        <div className="coin-pill" aria-label={`${save.coins} coins`}>
          <span>🪙</span>
          <strong>{save.coins}</strong>
        </div>
      </header>

      <section className="progress-panel">
        <div className="progress-copy">
          <span>LEVEL {PUZZLE.level}</span>
          <strong>2,000 levels ka challenge</strong>
        </div>
        <div className="progress-track" aria-label="Level progress">
          <div className="progress-fill" style={{ width: `${(PUZZLE.level / 2000) * 100}%` }} />
        </div>
      </section>

      <section className="game-card">
        <div className="card-topline">
          <span className="level-tag">LEVEL {PUZZLE.level}</span>
          <span className="difficulty">🟣 Brain teaser</span>
        </div>

        <div className="puzzle-art" aria-hidden="true">{PUZZLE.visual}</div>
        <p className="question-label">AAJ KA SAWAAL</p>
        <h2>{PUZZLE.title}</h2>
        <p className="question-subtitle">Dhyaan se dekho. Jawab shayad saamne hi hai.</p>

        <form onSubmit={checkAnswer} className="answer-form">
          <label htmlFor="answer">Apna jawab likho</label>
          <div className="answer-row">
            <input
              id="answer"
              type="text"
              value={answer}
              onChange={(event) => {
                setAnswer(event.target.value);
                if (result !== "idle") setResult("idle");
              }}
              placeholder="Yahan answer likho..."
              autoComplete="off"
              maxLength={30}
              disabled={result === "correct"}
            />
            <button type="submit" disabled={result === "correct"}>Check</button>
          </div>
        </form>

        {result === "correct" && (
          <div className="feedback success" role="status">
            <span className="feedback-icon">🎉</span>
            <div>
              <strong>Bilkul sahi!</strong>
              <p>{PUZZLE.explanation} {!isCompleted && "+10 coins mil gaye."}</p>
            </div>
          </div>
        )}
        {result === "wrong" && (
          <div className="feedback error" role="status">
            <span className="feedback-icon">🤔</span>
            <div>
              <strong>Abhi nahi!</strong>
              <p>Ek baar phir socho. Hint dekh sakte ho.</p>
            </div>
          </div>
        )}
        {result === "empty" && (
          <p className="inline-message" role="status">Pehle apna jawab likho.</p>
        )}

        <div className="action-row">
          <button className="secondary-button" type="button" onClick={() => setShowHint((value) => !value)}>
            {showHint ? "Hint chhupao" : "💡 Hint dekho"}
          </button>
          {result === "correct" && (
            <button className="secondary-button" type="button" onClick={resetPuzzle}>Dobara dekho</button>
          )}
        </div>

        {showHint && <div className="hint-box">💡 {PUZZLE.hint}</div>}
      </section>

      <footer className="footer-note">
        <span>Offline game</span>
        <span>•</span>
        <span>Progress isi device par save hoti hai</span>
      </footer>
    </main>
  );
}
