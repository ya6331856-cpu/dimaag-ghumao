import { useEffect, useState } from "react";
import { LEVEL_BANK, TOTAL_LEVELS, getLevel } from "./data/levels.js";

const SAVE_KEY = "dimaag-ghumao-save-v2";
const FIRST_SAVE = {
  coins: 170,
  currentLevel: 14,
  completedLevels: Array.from({ length: 13 }, function (_, index) { return index + 1; }),
  soundEnabled: false,
};

function readSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return FIRST_SAVE;
    const value = JSON.parse(raw);
    return {
      coins: Number.isFinite(value.coins) ? Math.max(0, value.coins) : FIRST_SAVE.coins,
      currentLevel: Number.isFinite(value.currentLevel) ? Math.min(TOTAL_LEVELS, Math.max(1, value.currentLevel)) : FIRST_SAVE.currentLevel,
      completedLevels: Array.isArray(value.completedLevels) ? value.completedLevels.filter(Number.isInteger) : FIRST_SAVE.completedLevels,
      soundEnabled: Boolean(value.soundEnabled),
    };
  } catch {
    return FIRST_SAVE;
  }
}

function normalizeAnswer(value) {
  return String(value || "")
    .trim()
    .replace(/\\s+/g, " ")
    .replace(/[.!?।,]/g, "")
    .toLocaleLowerCase("hi-IN");
}

function playTone(kind) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(kind === "win" ? 660 : 430, now);
    if (kind === "win") oscillator.frequency.exponentialRampToValueAtTime(990, now + 0.16);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.3);
    oscillator.onended = function () { context.close(); };
  } catch {
    // Audio is optional; the game must continue silently if a device blocks it.
  }
}

function App() {
  const [save, setSave] = useState(readSave);
  const [page, setPage] = useState("home");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("idle");
  const [newlyCleared, setNewlyCleared] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [toast, setToast] = useState("");

  const puzzle = getLevel(14);
  const completed = save.completedLevels.indexOf(14) !== -1;
  const progress = Math.min(100, (save.completedLevels.length / TOTAL_LEVELS) * 100);

  useEffect(function () {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  }, [save]);

  useEffect(function () {
    if (!toast) return undefined;
    const timer = window.setTimeout(function () { setToast(""); }, 2300);
    return function () { window.clearTimeout(timer); };
  }, [toast]);

  function notify(message) {
    setToast(message);
  }

  function goTo(nextPage) {
    setPage(nextPage);
    setFeedback("idle");
    setNewlyCleared(false);
    setHintOpen(false);
    setAnswer("");
    if (save.soundEnabled) playTone("tap");
  }

  function toggleSound() {
    setSave(function (current) {
      const next = { ...current, soundEnabled: !current.soundEnabled };
      if (next.soundEnabled) playTone("tap");
      return next;
    });
  }

  function checkAnswer(event) {
    event.preventDefault();
    if (!answer.trim()) {
      setNewlyCleared(false);
      setFeedback("empty");
      return;
    }
    const normalized = normalizeAnswer(answer);
    const isCorrect = puzzle.acceptedAnswers.some(function (item) {
      return normalizeAnswer(item) === normalized;
    });
    if (!isCorrect) {
      setNewlyCleared(false);
      setFeedback("wrong");
      if (save.soundEnabled) playTone("tap");
      return;
    }
    setFeedback("correct");
    if (!completed) {
      setNewlyCleared(true);
      setSave(function (current) {
        if (current.completedLevels.indexOf(14) !== -1) return current;
        return {
          ...current,
          coins: current.coins + 10,
          completedLevels: current.completedLevels.concat([14]),
        };
      });
    } else {
      setNewlyCleared(false);
    }
    if (save.soundEnabled) playTone("win");
  }

  function resetProgress() {
    const confirmed = window.confirm("Kya tum is phone par saved game progress reset karna chahte ho?");
    if (!confirmed) return;
    setSave(FIRST_SAVE);
    setAnswer("");
    setFeedback("idle");
    setNewlyCleared(false);
    notify("Progress reset ho gayi.");
  }

  function Header() {
    return (
      <header className="topbar">
        <button className="brand-button" onClick={() => goTo("home")} aria-label="Home par jao">
          <span className="brand-icon">🧠</span>
          <span className="brand-copy">
            <span className="brand-kicker">BRAIN • PLAY • REPEAT</span>
            <strong>Dimaag Ghumao</strong>
          </span>
        </button>
        <div className="header-actions">
          <div className="coin-chip"><span>🪙</span><strong>{save.coins}</strong></div>
          <button className="icon-button" onClick={() => goTo("settings")} aria-label="Settings">⚙</button>
        </div>
      </header>
    );
  }

  function HomePage() {
    return (
      <>
        <section className="welcome-line">
          <div>
            <p className="section-kicker">NAMASTE, PLAYER 👋</p>
            <h1>Ready ho dimaag<br /><span>ghumane ke liye?</span></h1>
          </div>
          <div className="streak-orb" aria-label="2000 levels"><span>🏆</span><small>2K</small></div>
        </section>

        <section className="hero-card">
          <div className="hero-glow" />
          <div className="hero-content">
            <span className="hero-tag">YOUR NEXT CHALLENGE</span>
            <h2>Har sawaal ka<br />ek twist hai.</h2>
            <p>Socho, samjho aur sahi jawab pakdo.</p>
            <button className="primary-button" onClick={() => goTo("play")}>
              {completed ? "Puzzle dobara dekho" : "Game shuru karo"} <span>→</span>
            </button>
          </div>
          <div className="hero-art" aria-hidden="true"><span className="spark spark-one">✦</span><span className="spark spark-two">✧</span><span className="hero-emoji">🛺</span></div>
          <div className="hero-bottom"><span>LEVEL 14</span><span>•</span><span>HINDI BRAIN TEASER</span></div>
        </section>

        <section className="stats-grid">
          <div className="stat-card"><span className="stat-icon purple">🎯</span><div><strong>{save.completedLevels.length}</strong><small>Levels cleared</small></div></div>
          <div className="stat-card"><span className="stat-icon gold">🪙</span><div><strong>{save.coins}</strong><small>Your coins</small></div></div>
          <div className="stat-card"><span className="stat-icon blue">🧩</span><div><strong>{TOTAL_LEVELS.toLocaleString("en-IN")}</strong><small>Total levels</small></div></div>
        </section>

        <section className="progress-card">
          <div className="section-heading"><div><p className="section-kicker">YOUR JOURNEY</p><h3>Level progress</h3></div><strong>14 / 2,000</strong></div>
          <div className="progress-track"><span style={{ width: Math.max(progress, 0.7) + "%" }} /></div>
          <p className="muted-note">Tumhara current puzzle Level 14 hai. Progress isi device par save hoti hai.</p>
        </section>

        <section className="quick-links">
          <button className="quick-link" onClick={() => goTo("levels")}><span>🗺️</span><div><strong>Level map</strong><small>Apni journey dekho</small></div><b>→</b></button>
          <button className="quick-link" onClick={() => goTo("settings")}><span>🔊</span><div><strong>Game settings</strong><small>Sound aur progress</small></div><b>→</b></button>
        </section>
      </>
    );
  }

  function PlayPage() {
    return (
      <section className="play-layout">
        <button className="back-link" onClick={() => goTo("home")}>← Home par wapas</button>
        <div className="play-heading">
          <div><p className="section-kicker">BRAIN TEASER</p><h1>Level 14 <span>/ 2,000</span></h1></div>
          <div className="level-badge">14</div>
        </div>

        <article className="puzzle-card">
          <div className="puzzle-topline"><span className="live-dot" /> CURRENT PUZZLE <span className="puzzle-type">LOGIC</span></div>
          <div className="puzzle-visual"><span>{puzzle.visual}</span><i>✦</i><b>?</b></div>
          <p className="question-label">SAWAAL</p>
          <h2>{puzzle.title}</h2>
          <p className="question-caption">Dhyaan se dekho. Jawab sawaal mein hi chhupa hai.</p>

          <form className="answer-form" onSubmit={checkAnswer}>
            <label htmlFor="answer">Tumhara jawab</label>
            <div className="answer-row">
              <input id="answer" value={answer} onChange={function (event) { setAnswer(event.target.value); if (feedback !== "idle") setFeedback("idle"); }} placeholder="Jawab yahan likho..." autoComplete="off" maxLength={40} />
              <button type="submit" className="check-button">Check <span>✓</span></button>
            </div>
          </form>

          {feedback === "correct" && <div className="feedback success" role="status"><span>🎉</span><div><strong>Bilkul sahi jawab!</strong><p>{puzzle.explanation} {newlyCleared ? "10 coins tumhare account mein add hue." : "Tum ye level pehle hi clear kar chuke ho."}</p></div></div>}
          {feedback === "wrong" && <div className="feedback error" role="status"><span>🤔</span><div><strong>Thoda aur socho!</strong><p>Answer match nahi hua. Hint try karo aur dobara koshish karo.</p></div></div>}
          {feedback === "empty" && <p className="input-error">Pehle apna jawab likho.</p>}

          <div className="puzzle-actions">
            <button type="button" className="hint-button" onClick={function () { setHintOpen(!hintOpen); if (save.soundEnabled) playTone("tap"); }}>{hintOpen ? "Hint chhupao" : "💡 Hint dekho"}</button>
            {feedback === "correct" && <span className="clear-label">✓ LEVEL CLEARED</span>}
          </div>
          {hintOpen && <div className="hint-panel"><span>💡</span><p>{puzzle.hint}</p></div>}
        </article>

        <div className="offline-note"><span>📴</span><p><strong>Offline ready</strong><br />Game progress tumhare phone mein save hoti hai.</p></div>
        <div className="next-level-note"><span>🔒</span><p><strong>Agla level abhi locked hai</strong><br />Level 15 ka original puzzle content add hone par unlock hoga.</p></div>
      </section>
    );
  }

  function LevelsPage() {
    return (
      <section className="subpage">
        <button className="back-link" onClick={() => goTo("home")}>← Home par wapas</button>
        <p className="section-kicker">2,000 LEVEL JOURNEY</p>
        <h1 className="subpage-title">Level map 🗺️</h1>
        <p className="muted-note">Tumhara current level 14 hai. Jo puzzle content available hai, wahi playable dikhaya gaya hai.</p>
        <div className="map-summary"><div><strong>{save.completedLevels.length}</strong><small>Cleared</small></div><div><strong>14</strong><small>Current</small></div><div><strong>{TOTAL_LEVELS - save.completedLevels.length}</strong><small>Remaining</small></div></div>
        <div className="level-grid">
          {Array.from({ length: 20 }, function (_, index) {
            const number = index + 1;
            const isDone = save.completedLevels.indexOf(number) !== -1;
            const isCurrent = number === 14;
            const isPlayable = Boolean(getLevel(number));
            return (
              <button key={number} className={"level-tile " + (isDone ? "done" : "") + (isCurrent ? " current" : "") + (!isDone && !isPlayable ? " locked" : "")} onClick={function () { if (isPlayable) goTo("play"); else notify(isDone ? "Is level ka puzzle text source file mein nahi mila." : "Is level ka puzzle abhi add nahi hua."); }} aria-label={"Level " + number}>
                {isDone ? "✓" : isPlayable ? number : "🔒"}
              </button>
            );
          })}
        </div>
        <p className="map-footnote">Map 2,000 levels ke liye ready hai. Abhi uploaded source mein Level 14 ka puzzle hi available hai.</p>
      </section>
    );
  }

  function SettingsPage() {
    return (
      <section className="subpage">
        <button className="back-link" onClick={() => goTo("home")}>← Home par wapas</button>
        <p className="section-kicker">MAKE IT YOURS</p>
        <h1 className="subpage-title">Settings ⚙️</h1>
        <div className="settings-card">
          <div className="setting-row"><div className="setting-icon">🔊</div><div className="setting-copy"><strong>Game sounds</strong><small>Buttons aur correct answer par sound</small></div><button className={"toggle " + (save.soundEnabled ? "on" : "")} onClick={toggleSound} role="switch" aria-checked={save.soundEnabled}><span /></button></div>
          <div className="setting-row"><div className="setting-icon">💾</div><div className="setting-copy"><strong>Offline save</strong><small>Progress isi phone mein save hoti hai</small></div><span className="status-pill">ON</span></div>
          <div className="setting-row"><div className="setting-icon">☁️</div><div className="setting-copy"><strong>Cloud backup</strong><small>Login / Supabase abhi zaroori nahi</small></div><span className="status-pill neutral">LATER</span></div>
        </div>
        <div className="danger-card"><div><strong>Reset game progress</strong><p>Coins aur saved progress ko is device par reset karega.</p></div><button onClick={resetProgress}>Reset</button></div>
        <p className="version-note">Dimaag Ghumao • Early build 0.1.0</p>
      </section>
    );
  }

  return (
    <div className="app-shell">
      <div className="ambient ambient-a" /><div className="ambient ambient-b" />
      {Header()}
      <main className="main-content">
        {page === "home" && HomePage()}
        {page === "play" && PlayPage()}
        {page === "levels" && LevelsPage()}
        {page === "settings" && SettingsPage()}
      </main>
      <nav className="bottom-nav" aria-label="Main navigation">
        <button className={page === "home" ? "active" : ""} onClick={() => goTo("home")}><span>⌂</span><small>Home</small></button>
        <button className={page === "play" ? "active" : ""} onClick={() => goTo("play")}><span>▶</span><small>Play</small></button>
        <button className={page === "levels" ? "active" : ""} onClick={() => goTo("levels")}><span>▦</span><small>Levels</small></button>
        <button className={page === "settings" ? "active" : ""} onClick={() => goTo("settings")}><span>⚙</span><small>Settings</small></button>
      </nav>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}

export default App;
