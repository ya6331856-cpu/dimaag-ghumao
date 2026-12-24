import React, { useEffect, useMemo, useState } from "react";
import PuzzleScene from "./PuzzleScene.jsx";
import { PLAYABLE_LEVELS, TOTAL_LEVELS } from "./data/levels.js";

const SAVE_KEY = "dimaag-ghumao-brain-game-v3";
const DEFAULT_SAVE = {
  levelIndex: 0,
  coins: 170,
  completed: [],
  rewardsClaimed: [],
  soundEnabled: true,
};

const blankProgress = () => ({
  numbers: [],
  birdSelected: false,
  solved: false,
  windowClosed: false,
  logsAdded: false,
  removed: false,
  calmFruits: [],
});

function readProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(SAVE_KEY + "-progress") || "{}");
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}

function readSave() {
  try {
    const value = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (!value) return DEFAULT_SAVE;
    return {
      ...DEFAULT_SAVE,
      ...value,
      levelIndex: Math.max(0, Math.min(PLAYABLE_LEVELS.length - 1, Number(value.levelIndex) || 0)),
      coins: Math.max(0, Number(value.coins) || DEFAULT_SAVE.coins),
      completed: Array.isArray(value.completed) ? value.completed : [],
      rewardsClaimed: Array.isArray(value.rewardsClaimed) ? value.rewardsClaimed : [],
    };
  } catch {
    return DEFAULT_SAVE;
  }
}

function isSolved(level, progress) {
  switch (level.kind) {
    case "numbers": return (progress.numbers || []).length === 6;
    case "drummer": return Boolean(progress.solved);
    case "freezing": return Boolean(progress.windowClosed && progress.logsAdded);
    case "young": return Boolean(progress.removed);
    case "fruits": return (progress.calmFruits || []).length === 5;
    case "math": return Boolean(progress.solved);
    default: return false;
  }
}

function playSound(type = "tap") {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    const context = new Audio();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = type === "win" ? 760 : 460;
    gain.gain.setValueAtTime(.001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.07, context.currentTime + .02);
    gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .19);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + .2);
    oscillator.onended = () => context.close();
  } catch {}
}

export default function App() {
  const [save, setSave] = useState(readSave);
  const [progressByLevel, setProgressByLevel] = useState(readProgress);
  const [hintOpen, setHintOpen] = useState(false);
  const [modal, setModal] = useState("");
  const [notice, setNotice] = useState("");
  const [showWalkthrough, setShowWalkthrough] = useState(false);

  const level = PLAYABLE_LEVELS[save.levelIndex] || PLAYABLE_LEVELS[0];
  const progress = progressByLevel[level.id] || blankProgress();
  const solved = isSolved(level, progress);
  const isCompleted = save.completed.includes(level.id);

  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  }, [save]);

  useEffect(() => {
    localStorage.setItem(SAVE_KEY + "-progress", JSON.stringify(progressByLevel));
  }, [progressByLevel]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 2400);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (solved && !isCompleted) {
      setSave((current) => ({
        ...current,
        coins: current.coins + 10,
        completed: current.completed.concat(level.id),
      }));
      setNotice("Shabash! +10 coins 🎉");
      if (save.soundEnabled) playSound("win");
    }
  }, [solved, isCompleted, level.id, save.soundEnabled]);

  function updateProgress(updater) {
    setProgressByLevel((current) => {
      const previous = current[level.id] || blankProgress();
      const next = typeof updater === "function" ? updater(previous) : updater;
      return { ...current, [level.id]: next };
    });
  }

  function act(action, value) {
    if (solved) return;
    if (save.soundEnabled) playSound();
    switch (level.kind) {
      case "numbers":
        if (action === "number") updateProgress((p) => ({
          ...p,
          numbers: p.numbers.includes(value) ? p.numbers : p.numbers.concat(value),
        }));
        break;
      case "drummer":
        if (action === "bird") updateProgress((p) => ({ ...p, birdSelected: true }));
        if (action === "drum") {
          if (progress.birdSelected) updateProgress((p) => ({ ...p, solved: true }));
          else setNotice("Pehle blue bird ko tap karo.");
        }
        break;
      case "freezing":
        if (action === "window") updateProgress((p) => ({ ...p, windowClosed: !p.windowClosed }));
        if (action === "logs") {
          if (!progress.windowClosed) setNotice("Pehle thandi hawa aane wali window band karo.");
          else updateProgress((p) => ({ ...p, logsAdded: true }));
        }
        break;
      case "young":
        if (action === "candle") updateProgress((p) => ({ ...p, removed: true }));
        break;
      case "fruits":
        if (action === "fruit") updateProgress((p) => ({
          ...p,
          calmFruits: p.calmFruits.includes(value) ? p.calmFruits : p.calmFruits.concat(value),
        }));
        break;
      case "math":
        if (action === "answer" && value === "40") updateProgress((p) => ({ ...p, solved: true }));
        else if (action === "answer") setNotice("Ek baar BODMAS yaad karo!");
        break;
      default:
        break;
    }
  }

  function selectLevel(index) {
    setSave((current) => ({ ...current, levelIndex: index }));
    setHintOpen(false);
    setShowWalkthrough(false);
    setModal("");
  }

  function nextLevel(skip = false) {
    if (!solved && !skip) {
      setNotice("Pehle puzzle solve karo ya 50 coins se skip karo.");
      return;
    }
    if (skip && save.coins < 50) {
      setNotice("Skip karne ke liye 50 coins chahiye.");
      return;
    }
    const nextIndex = Math.min(PLAYABLE_LEVELS.length - 1, save.levelIndex + 1);
    if (nextIndex === save.levelIndex) {
      setNotice("Demo puzzles complete! More original levels will be added.");
      return;
    }
    setSave((current) => ({
      ...current,
      levelIndex: nextIndex,
      coins: skip ? current.coins - 50 : current.coins,
    }));
    setHintOpen(false);
    setShowWalkthrough(false);
  }

  function buyHint() {
    if (hintOpen) {
      setHintOpen(false);
      return;
    }
    if (save.coins < 10) {
      setNotice("Hint ke liye 10 coins chahiye.");
      return;
    }
    setSave((current) => ({ ...current, coins: current.coins - 10 }));
    setHintOpen(true);
  }

  function claimGift() {
    if (save.rewardsClaimed.includes(level.id)) {
      setNotice("Is level ka gift tum le chuke ho.");
      return;
    }
    setSave((current) => ({
      ...current,
      coins: current.coins + 25,
      rewardsClaimed: current.rewardsClaimed.concat(level.id),
    }));
    setNotice("+25 free coins 🎁");
  }

  function resetGame() {
    if (!window.confirm("Kya tum apni saved progress reset karna chahte ho?")) return;
    setSave(DEFAULT_SAVE);
    setProgressByLevel({});
    localStorage.removeItem(SAVE_KEY + "-progress");
    setHintOpen(false);
    setModal("");
    setNotice("Game reset ho gaya.");
  }

  const completedCount = save.completed.length;
  const currentHint = useMemo(() => level.hint, [level]);

  return (
    <main className="game-viewport">
      <div className="wood-frame">
        <section className="notebook-paper">
          <div className="paper-holes" aria-hidden="true">
            {Array.from({ length: 10 }, (_, index) => <span key={index} />)}
          </div>

          <header className="level-header">
            <div className="left-tools">
              <button className="round-tool gear-tool" onClick={() => setModal("settings")} aria-label="Settings">⚙</button>
              <button className="round-tool menu-tool" onClick={() => setModal("levels")} aria-label="Level list">•••</button>
            </div>
            <div className="level-title">
              <strong>LEVEL {level.id}</strong>
              <small>{completedCount} / {TOTAL_LEVELS} CLEARED</small>
            </div>
            <button className="hint-meter" onClick={buyHint} aria-label="Hint lightbulb">
              <span className="meter-fill" style={{ width: Math.min(100, (save.coins / 200) * 100) + "%" }} />
              <span className="bulb">💡</span>
            </button>
            <div className="coin-count">🪙 {save.coins}</div>
          </header>

          <div className="pink-divider" />
          <section className="prompt-block">
            <h1>{level.prompt}</h1>
            {showWalkthrough && <p className="walkthrough-line">TRY THIS: {level.solution}</p>}
          </section>

          <section className="puzzle-stage">
            <PuzzleScene level={level} progress={progress} onAction={act} />
          </section>

          {hintOpen && (
            <div className="hint-card">
              <span>💡</span>
              <p>{currentHint}</p>
              <button onClick={() => setHintOpen(false)} aria-label="Close hint">×</button>
            </div>
          )}

          {solved && (
            <div className="success-banner" role="status">
              <span>⭐</span>
              <div><strong>LEVEL COMPLETE!</strong><small>{level.explanation}</small></div>
              <button onClick={() => nextLevel(false)}>NEXT →</button>
            </div>
          )}

          <footer className="game-controls">
            <div className="control-hint">
              <small>💡 ×10</small>
              <button className="action-circle magnifier" onClick={buyHint} aria-label="Get hint">⌕</button>
            </div>
            <button className={"gift-control " + (save.rewardsClaimed.includes(level.id) ? "claimed" : "")}
              onClick={claimGift} aria-label="Claim gift">
              <span>🎁</span><small>+25</small>
            </button>
            <button className={"video-control " + (showWalkthrough ? "active" : "")}
              onClick={() => setShowWalkthrough((v) => !v)} aria-label="Walkthrough">
              <span>▣</span><i>▶</i>
            </button>
            <div className="control-next">
              <small>🪙 ×50</small>
              <button className="action-circle next-circle" onClick={() => nextLevel(!solved)} aria-label="Next level">
                {solved ? "▶▶" : "⏭"}
              </button>
            </div>
          </footer>
        </section>
      </div>

      {modal === "levels" && (
        <div className="modal-backdrop" onClick={() => setModal("")}>
          <section className="game-modal level-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal("")}>×</button>
            <p className="modal-eyebrow">PUZZLE COLLECTION</p>
            <h2>Choose a level</h2>
            <div className="level-picker">
              {PLAYABLE_LEVELS.map((item, index) => (
                <button key={item.id} className={index === save.levelIndex ? "selected" : ""} onClick={() => selectLevel(index)}>
                  <strong>{item.id}</strong><span>{item.prompt}</span>
                  {save.completed.includes(item.id) && <i>✓</i>}
                </button>
              ))}
            </div>
            <p className="modal-footnote">Abhi 6 playable sample puzzles diye gaye hain. Level system 2,000 levels ke liye ready hai.</p>
          </section>
        </div>
      )}

      {modal === "settings" && (
        <div className="modal-backdrop" onClick={() => setModal("")}>
          <section className="game-modal settings-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal("")}>×</button>
            <p className="modal-eyebrow">GAME SETTINGS</p>
            <h2>Settings ⚙</h2>
            <div className="setting-line"><span>Sound effects</span><button className={"switch " + (save.soundEnabled ? "on" : "")} onClick={() => setSave((s) => ({ ...s, soundEnabled: !s.soundEnabled }))}><i /></button></div>
            <div className="setting-line"><span>Coins</span><strong>🪙 {save.coins}</strong></div>
            <div className="setting-line"><span>Levels cleared</span><strong>{completedCount}</strong></div>
            <button className="reset-button" onClick={resetGame}>Reset saved progress</button>
          </section>
        </div>
      )}

      {notice && <div className="game-toast">{notice}</div>}
    </main>
  );
}
