import React, { useEffect, useMemo, useState } from "react";
import PuzzleScene from "./PuzzleScene.jsx";
import { PLAYABLE_LEVELS, TOTAL_LEVELS } from "./data/levels.js";

const SAVE_KEY = "dimaag-ghumao-brain-test-v4";
const DEFAULT_SAVE = {
  levelIndex: 0,
  coins: 50,
  completed: [],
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
  bloomed: false,
  wrongAnimal: null,
});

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
    };
  } catch {
    return DEFAULT_SAVE;
  }
}

function readProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(SAVE_KEY + "-progress") || "{}");
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}

function isSolved(level, progress) {
  switch (level.kind) {
    case "animals": return Boolean(progress.solved);
    case "flower": return Boolean(progress.bloomed);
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
    oscillator.frequency.value = type === "win" ? 780 : 440;
    gain.gain.setValueAtTime(.001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.065, context.currentTime + .02);
    gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .2);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + .21);
    oscillator.onended = () => context.close();
  } catch {}
}

function PaperHoles() {
  return <div className="paper-holes" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <span key={i} />)}</div>;
}

function Header({ page, level, coins, onSettings, onLevels }) {
  return (
    <header className="game-header">
      <div className="header-tools">
        <button className="yellow-tool gear-tool" onClick={onSettings} aria-label="Settings">⚙</button>
        <button className="yellow-tool dots-tool" onClick={onLevels} aria-label="Level menu">•••</button>
      </div>
      <div className="header-level">
        <strong>{page === "home" ? "BRAIN TEST" : page === "reward" ? "LEVEL COMPLETE" : "LEVEL " + level.id}</strong>
        {page === "home" && <small>ARE YOU READY?</small>}
      </div>
      <div className="coin-meter">
        <span>{coins}</span><b>💡</b>
      </div>
    </header>
  );
}

function Modal({ type, onClose, children }) {
  if (!type) return null;
  return (
    <div className="modal-shade" onClick={onClose}>
      <section className="paper-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close">×</button>
        {children}
      </section>
    </div>
  );
}

export default function App() {
  const [save, setSave] = useState(readSave);
  const [progressByLevel, setProgressByLevel] = useState(readProgress);
  const [page, setPage] = useState("home");
  const [hintOpen, setHintOpen] = useState(false);
  const [modal, setModal] = useState("");
  const [notice, setNotice] = useState("");
  const [videoModal, setVideoModal] = useState(false);
  const [wrongTimer, setWrongTimer] = useState(null);

  const level = PLAYABLE_LEVELS[save.levelIndex] || PLAYABLE_LEVELS[0];
  const progress = progressByLevel[level.id] || blankProgress();
  const solved = isSolved(level, progress);
  const isCompleted = save.completed.includes(level.id);
  const completedCount = save.completed.length;
  const levelHint = useMemo(() => level.hint, [level]);

  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  }, [save]);

  useEffect(() => {
    localStorage.setItem(SAVE_KEY + "-progress", JSON.stringify(progressByLevel));
  }, [progressByLevel]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(""), 2500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (solved && !isCompleted && page === "play") {
      setSave((current) => ({
        ...current,
        coins: current.coins + 10,
        completed: current.completed.concat(level.id),
      }));
      setPage("reward");
      setHintOpen(false);
      if (save.soundEnabled) playSound("win");
    }
  }, [solved, isCompleted, page, level.id, save.soundEnabled]);

  useEffect(() => () => {
    if (wrongTimer) window.clearTimeout(wrongTimer);
  }, [wrongTimer]);

  function updateProgress(updater) {
    setProgressByLevel((current) => {
      const previous = current[level.id] || blankProgress();
      const next = typeof updater === "function" ? updater(previous) : updater;
      return { ...current, [level.id]: next };
    });
  }

  function tapFeedback() {
    if (save.soundEnabled) playSound("tap");
  }

  function act(action, value) {
    if (solved) return;
    tapFeedback();
    switch (level.kind) {
      case "animals":
        if (action === "animal" && value === "lion") {
          updateProgress((p) => ({ ...p, solved: true, wrongAnimal: "lion" }));
        } else if (action === "animal") {
          updateProgress((p) => ({ ...p, wrongAnimal: value }));
          if (wrongTimer) window.clearTimeout(wrongTimer);
          setWrongTimer(window.setTimeout(() => {
            setProgressByLevel((current) => ({
              ...current,
              [level.id]: { ...(current[level.id] || blankProgress()), wrongAnimal: null },
            }));
          }, 700));
        }
        break;
      case "flower":
        if (action === "cloud") updateProgress((p) => ({ ...p, bloomed: true }));
        break;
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
          if (!progress.windowClosed) setNotice("Pehle window band karo.");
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
        else if (action === "answer") setNotice("Ek baar multiplication pehle solve karke dekho.");
        break;
      default:
        break;
    }
  }

  function startGame() {
    tapFeedback();
    setPage("play");
    setHintOpen(false);
  }

  function goToLevel(index) {
    setSave((current) => ({ ...current, levelIndex: index }));
    setPage("play");
    setHintOpen(false);
    setModal("");
  }

  function nextLevel() {
    const nextIndex = save.levelIndex + 1;
    if (nextIndex >= PLAYABLE_LEVELS.length) {
      setPage("home");
      setNotice("Next puzzles are being added.");
      return;
    }
    setSave((current) => ({ ...current, levelIndex: nextIndex }));
    setPage("play");
    setHintOpen(false);
  }

  function getHint() {
    if (hintOpen) {
      setHintOpen(false);
      return;
    }
    if (save.coins < 25) {
      setNotice("Hint ke liye 25 coins chahiye.");
      return;
    }
    setSave((current) => ({ ...current, coins: current.coins - 25 }));
    setHintOpen(true);
    tapFeedback();
  }

  function skipLevel() {
    if (save.coins < 50) {
      setNotice("Skip karne ke liye 50 coins chahiye.");
      return;
    }
    setSave((current) => ({
      ...current,
      coins: current.coins - 50,
      completed: current.completed.includes(level.id) ? current.completed : current.completed.concat(level.id),
    }));
    setPage("reward");
    setHintOpen(false);
  }

  function resetGame() {
    if (!window.confirm("Kya tum saved game progress reset karna chahte ho?")) return;
    setSave(DEFAULT_SAVE);
    setProgressByLevel({});
    localStorage.removeItem(SAVE_KEY + "-progress");
    setPage("home");
    setHintOpen(false);
    setModal("");
    setNotice("Game reset ho gaya.");
  }

  async function shareGame() {
    const shareText = "I am playing Dimaag Ghumao. Try this brain puzzle game!";
    try {
      if (navigator.share) await navigator.share({ title: "Dimaag Ghumao", text: shareText });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setNotice("Share text copied.");
      } else setNotice(shareText);
    } catch {}
  }

  return (
    <main className="game-app">
      <div className="wood-grain" aria-hidden="true" />
      <div className="paper-stack">
        <section className="notebook">
          <PaperHoles />
          <Header page={page} level={level} coins={save.coins}
            onSettings={() => setModal("settings")} onLevels={() => setModal("levels")} />
          <div className="pink-rule" />

          {page === "home" && (
            <section className="home-screen">
              <div className="home-message">ARE YOU READY TO<br />TEST YOUR BRAIN?</div>
              <button className="start-level-button" onClick={startGame}>LEVEL {level.id}</button>
              <div className="vip-mascot" aria-label="VIP"><span>🧠</span><b>VIP</b></div>
              <button className="daily-row" onClick={() => setModal("daily")}>
                <span className="daily-icon">1</span>
                <strong>DAILY LEVEL AVAILABLE!</strong>
              </button>
              <div className="home-progress">{completedCount} LEVELS CLEARED</div>
            </section>
          )}

          {page === "play" && (
            <>
              <div className="puzzle-prompt">{level.prompt}</div>
              <section className="puzzle-art-area">
                <PuzzleScene level={level} progress={progress} onAction={act} />
              </section>
              {hintOpen && (
                <div className="hint-strip">
                  <span>💡</span><p>{levelHint}</p>
                  <button onClick={() => setHintOpen(false)}>×</button>
                </div>
              )}
              {isCompleted && solved && (
                <div className="already-solved">
                  <span>✓</span> LEVEL CLEARED
                  <button onClick={nextLevel}>NEXT →</button>
                </div>
              )}
              <footer className="puzzle-controls">
                <div className="control-item">
                  <small>💡 ×25</small>
                  <button className="control-circle hint-circle" onClick={getHint} aria-label="Hint">⌕</button>
                </div>
                <div className="control-item daily-control">
                  <small>DAILY</small>
                  <button className="control-square daily-square" onClick={() => setModal("daily")} aria-label="Daily puzzle"><span>1</span><b>!</b></button>
                </div>
                <div className="control-item video-control-wrap">
                  <small>🎁 +25</small>
                  <button className="video-gift-control" onClick={() => setVideoModal(true)} aria-label="Reward video"><span>▣</span><b>▶</b></button>
                </div>
                <div className="control-item">
                  <small>💡 ×50</small>
                  <button className="control-circle skip-circle" onClick={skipLevel} aria-label="Skip level">▶▶</button>
                </div>
              </footer>
            </>
          )}

          {page === "reward" && (
            <section className="reward-screen">
              <div className="confetti-layer" aria-hidden="true">
                {Array.from({length:32},(_,i)=><span key={i} style={{left:(i*31)%100+"%",top:(i*19)%45+"%",transform:"rotate("+(i*47)+"deg)"}} />)}
              </div>
              <div className="reward-title">LEVEL {level.id} COMPLETE!</div>
              <div className="reward-message">{level.explanation}</div>
              <div className="reward-track">
                {[15,20,25,40,25,20,15].map((amount,index)=><span key={index} className={index===3?"reward-active":""}>{amount}</span>)}
              </div>
              <button className="reward-video-button" onClick={() => setVideoModal(true)}>
                <span>▣</span><strong>+25</strong><small>💡 HINTS</small>
              </button>
              <button className="reward-next-button" onClick={nextLevel}>NEXT <span>➜</span></button>
              <button className="share-button" onClick={shareGame}>SHARE</button>
              <button className="remove-ads-button" onClick={() => setModal("vip")}>🚫 REMOVE ADS</button>
              <div className="clap-hands" aria-hidden="true">👏🏻　👏🏻　👏🏻</div>
            </section>
          )}
        </section>
      </div>

      <Modal type={modal} onClose={() => setModal("")}>
        {modal === "levels" && <>
          <p className="modal-kicker">BRAIN PUZZLE COLLECTION</p><h2>Choose a level</h2>
          <div className="level-list">
            {PLAYABLE_LEVELS.map((item,index)=><button key={item.id} onClick={()=>goToLevel(index)} className={index===save.levelIndex?"selected":""}>
              <strong>LEVEL {item.id}</strong><span>{item.prompt}</span>{save.completed.includes(item.id)&&<b>✓</b>}
            </button>)}
          </div>
          <p className="modal-foot">Game structure 2,000 levels tak extend ho sakta hai. Abhi pehle 8 puzzles playable hain.</p>
        </>}
        {modal === "settings" && <>
          <p className="modal-kicker">GAME SETTINGS</p><h2>Settings ⚙</h2>
          <div className="setting-row"><strong>Sound effects</strong><button className={"toggle-switch "+(save.soundEnabled?"on":"")} onClick={()=>setSave((s)=>({...s,soundEnabled:!s.soundEnabled}))}><i /></button></div>
          <div className="setting-row"><strong>Coins</strong><b>💡 {save.coins}</b></div>
          <div className="setting-row"><strong>Levels cleared</strong><b>{completedCount}</b></div>
          <button className="reset-game-button" onClick={resetGame}>RESET GAME</button>
        </>}
        {modal === "daily" && <>
          <p className="modal-kicker">DAILY CHALLENGE</p><h2>Daily level 🎁</h2>
          <p className="modal-copy">Daily puzzle ka system next update mein add hoga. Abhi main levels khelo aur coins collect karo.</p>
          <button className="modal-primary" onClick={()=>{setModal("");startGame();}}>PLAY LEVEL {level.id}</button>
        </>}
        {modal === "vip" && <>
          <p className="modal-kicker">DIMAAG GHUMAO VIP</p><h2>VIP coming soon</h2>
          <p className="modal-copy">No payment is active in this test build. VIP features can be added after the basic game is tested.</p>
          <button className="modal-primary" onClick={()=>setModal("")}>OK</button>
        </>}
      </Modal>

      {videoModal && (
        <div className="modal-shade" onClick={()=>setVideoModal(false)}>
          <section className="paper-modal" onClick={(e)=>e.stopPropagation()}>
            <button className="modal-x" onClick={()=>setVideoModal(false)}>×</button>
            <p className="modal-kicker">REWARD VIDEO</p>
            <h2>+25 hint bulbs</h2>
            <p className="modal-copy">Rewarded ads abhi connect nahi hain. Ad network setup hone ke baad video dekhkar coins milenge.</p>
            <button className="modal-primary" onClick={()=>setVideoModal(false)}>GOT IT</button>
          </section>
        </div>
      )}

      {notice && <div className="game-notice">{notice}</div>}
    </main>
  );
}
