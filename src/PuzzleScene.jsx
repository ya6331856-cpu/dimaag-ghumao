import React from "react";

function NumbersScene({ values, onAction }) {
  return (
    <div className="number-board" aria-label="Number buttons">
      {[1, 2, 3, 4, 5, 6].map((number) => (
        <button
          key={number}
          className={"number-key " + (values.includes(number) ? "lit" : "")}
          onClick={() => onAction("number", number)}
          aria-label={"Number " + number + (values.includes(number) ? " lit" : " unlit")}
        >
          <span>{number}</span>
          {values.includes(number) && <i>✦</i>}
        </button>
      ))}
    </div>
  );
}

function DrummerScene({ birdSelected, solved, onAction }) {
  return (
    <svg className="scene-svg" viewBox="0 0 620 570" role="img" aria-label="A band with a drummer, guitarist, bird and drums">
      <defs>
        <linearGradient id="drumMetal" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f4f2e8"/><stop offset="1" stopColor="#a9adb0"/>
        </linearGradient>
        <linearGradient id="lampGlow" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff6a8" stopOpacity=".8"/><stop offset="1" stopColor="#ffe36e" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d="M22 420 H598" stroke="#222" strokeWidth="3"/>
      <g opacity=".95">
        <path d="M70 42h70v24h-70z" fill="#252b31" stroke="#111" strokeWidth="5"/>
        <path d="M84 64h42l75 170H36z" fill="url(#lampGlow)"/>
        <path d="M480 42h70v24h-70z" fill="#252b31" stroke="#111" strokeWidth="5"/>
        <path d="M494 64h42l75 170H446z" fill="url(#lampGlow)"/>
      </g>
      <g>
        <ellipse cx="170" cy="418" rx="56" ry="20" fill="#777"/>
        <path d="M116 355h108v90H116z" fill="#66737d" stroke="#15191e" strokeWidth="6"/>
        <ellipse cx="170" cy="355" rx="54" ry="16" fill="#f4f1e8" stroke="#111" strokeWidth="6"/>
        <path d="M116 355v90M224 355v90" stroke="#d5d8d7" strokeWidth="4"/>
        <ellipse cx="280" cy="436" rx="52" ry="18" fill="#777"/>
        <path d="M230 374h100v75H230z" fill="#56636e" stroke="#15191e" strokeWidth="6"/>
        <ellipse cx="280" cy="374" rx="50" ry="15" fill="#f4f1e8" stroke="#111" strokeWidth="6"/>
        <path d="M230 374v75M330 374v75" stroke="#d5d8d7" strokeWidth="4"/>
        <ellipse cx="112" cy="491" rx="49" ry="17" fill="#777"/>
        <path d="M66 423h92v78H66z" fill="#56636e" stroke="#15191e" strokeWidth="6"/>
        <ellipse cx="112" cy="423" rx="46" ry="14" fill="#f4f1e8" stroke="#111" strokeWidth="6"/>
      </g>
      <g>
        <path d="M165 292q-14-52 20-82l42 5q27 33 10 79l-6 75-67-4z" fill="#ed7652" stroke="#151515" strokeWidth="6"/>
        <circle cx="204" cy="188" r="43" fill="#ffd3b4" stroke="#171717" strokeWidth="6"/>
        <path d="M166 174q12-51 64-35l22 25-9 20-34-17-36 19z" fill="#229f73" stroke="#151515" strokeWidth="6"/>
        <path d="M189 191l8 4m19-4 8 4" stroke="#191919" strokeWidth="5" strokeLinecap="round"/>
        <path d="M204 213q9 4 17 0" fill="none" stroke="#191919" strokeWidth="4" strokeLinecap="round"/>
        <path d="M172 360l-20 64m58-63 26 61" stroke="#171717" strokeWidth="12" strokeLinecap="round"/>
        <path d="M155 422l-36 16m116-12 32 11" stroke="#171717" strokeWidth="9" strokeLinecap="round"/>
        <path d="M170 302l-38 42m70-42 37 34" stroke="#ffd3b4" strokeWidth="15" strokeLinecap="round"/>
        <path d="M139 345l-34 13m122-8 34 5" stroke="#f1b17a" strokeWidth="7" strokeLinecap="round"/>
      </g>
      <g>
        <path d="M382 293q-28-25-8-59 25-30 57-4 22 18 3 53l-4 111h-60z" fill="#343b42" stroke="#111" strokeWidth="6"/>
        <circle cx="406" cy="192" r="41" fill="#f3c19b" stroke="#111" strokeWidth="6"/>
        <path d="M367 184q20-43 76-20l9 22-23-5-26 10-35 2z" fill="#2b3038" stroke="#111" strokeWidth="5"/>
        <path d="M378 190l18 4m22-4 18 4" stroke="#111" strokeWidth="5"/>
        <path d="M389 214q16 12 30-1" fill="none" stroke="#b52e44" strokeWidth="7" strokeLinecap="round"/>
        <path d="M380 392l-28 54m70-53 27 48" stroke="#20262d" strokeWidth="13" strokeLinecap="round"/>
        <path d="M350 450l-20 8m121-7 29 4" stroke="#20262d" strokeWidth="12" strokeLinecap="round"/>
        <path d="M365 300l-54 72m70-64 68 52" stroke="#f3c19b" strokeWidth="14" strokeLinecap="round"/>
        <g transform="rotate(-13 420 350)">
          <path d="M354 350q-36-33-53 3-13 31 19 41 17 7 33-9 14 42 52 27 35-18 10-51-20-24-43-11z" fill="#e72b56" stroke="#111" strokeWidth="6"/>
          <path d="M390 351l116-22 8 18-117 24z" fill="#ed3b67" stroke="#111" strokeWidth="5"/>
          <path d="M410 353l98-19" stroke="#ffe4e2" strokeWidth="3"/>
          <path d="M424 356l2 11m22-15 2 11m22-15 2 11" stroke="#222" strokeWidth="3"/>
        </g>
      </g>
      <g className={"bird-target " + (solved ? "bird-done" : "")} onClick={() => onAction("bird")}>
        <ellipse cx="286" cy="305" rx="42" ry="37" fill="#278ed7" stroke="#111" strokeWidth="5"/>
        <circle cx="303" cy="292" r="5" fill="#111"/>
        <path d="M321 304l22 8-22 8z" fill="#ffbc35" stroke="#111" strokeWidth="3"/>
        <path d="M253 306l-25-15 4 30 23-2" fill="#278ed7" stroke="#111" strokeWidth="4"/>
        <path d="M274 339l-5 16m23-15 7 14" stroke="#111" strokeWidth="5" strokeLinecap="round"/>
        {!solved && <text x="286" y="260" textAnchor="middle" fontSize="18" fill="#333">{birdSelected ? "TAP A DRUM!" : "TAP BIRD"}</text>}
      </g>
      <g className="svg-drum-target" onClick={() => onAction("drum")}>
        <ellipse cx="176" cy="354" rx="54" ry="16" fill="transparent" stroke="transparent"/>
      </g>
      <path d="M490 436l30-2 12 47h-52z" fill="#333" stroke="#111" strokeWidth="5"/>
      <path d="M542 356l-17 36m17-36 24 30" stroke="#1b1b1b" strokeWidth="7" strokeLinecap="round"/>
      <path d="M544 386v94m-20 0h39" stroke="#202020" strokeWidth="7" strokeLinecap="round"/>
      <g className="drum-hint-target" onClick={() => onAction("drum")}>
        <circle cx="170" cy="355" r="50" fill="transparent"/>
      </g>
      {birdSelected && !solved && <text x="310" y="535" textAnchor="middle" fontSize="20" fill="#2d5d80">Ab drum par tap karo</text>}
    </svg>
  );
}

function FreezingScene({ windowClosed, logsAdded, onAction }) {
  return (
    <svg className="scene-svg" viewBox="0 0 620 570" role="img" aria-label="A cold room with a person, window, fireplace and logs">
      <path d="M28 96L310 20 592 95V500H28z" fill="#fffdf4" stroke="#222" strokeWidth="4"/>
      <path d="M310 20v480M28 96l282 95 282-96" fill="none" stroke="#222" strokeWidth="4"/>
      <g className="window-target" onClick={() => onAction("window")}>
        <rect x="58" y="115" width="165" height="184" rx="4" fill="#aee4f2" stroke="#9b4e2f" strokeWidth="12"/>
        <rect x="74" y="130" width="133" height="153" fill={windowClosed ? "#d5eff7" : "#90d3eb"} stroke="#723f29" strokeWidth="5"/>
        <path d="M140 130v153M74 204h133" stroke="#fff" strokeWidth="7"/>
        {!windowClosed ? <g stroke="#fff" strokeWidth="5" strokeLinecap="round"><path d="M98 155l18 22m-9-11h-18m28 30 25-23m-13 11h23m-38 53 20 14m-10-8h20"/></g> : <path d="M83 140l115 130" stroke="#7ab8cc" strokeWidth="3" opacity=".6"/>}
        <text x="140" y="321" textAnchor="middle" fontSize="17" fill="#555">{windowClosed ? "CLOSED ✓" : "TAP TO CLOSE"}</text>
      </g>
      <g>
        <path d="M390 275h176l-15 196H400z" fill="#92918a" stroke="#262626" strokeWidth="7"/>
        <path d="M374 274h208v25H374z" fill="#aaa9a1" stroke="#222" strokeWidth="7"/>
        <path d="M427 471V354q0-55 50-55t50 55v117z" fill="#272727" stroke="#222" strokeWidth="6"/>
        {logsAdded ? <g><path d="M442 446q39-92 70 0-12 42-34 28-28 12-36-28z" fill="#ff9c27"/><path d="M457 447q20-54 35 0-11 29-20 17-14 8-15-17z" fill="#ffdf66"/></g> : <path d="M446 452h62" stroke="#1c1c1c" strokeWidth="6"/>}
      </g>
      <g>
        <circle cx="314" cy="335" r="51" fill="#ffd6bc" stroke="#222" strokeWidth="5"/>
        <path d="M270 324q5-70 81-38l12 32-27-13-23 15-35-2z" fill="#83a5c8" stroke="#222" strokeWidth="5"/>
        <path d="M292 342l10 2m31-2 10 2" stroke="#222" strokeWidth="4" strokeLinecap="round"/>
        <path d="M301 368q16-11 31 0" fill="none" stroke="#2373a2" strokeWidth="4" strokeLinecap="round"/>
        <path d="M270 391q44-26 87 0l12 111H258z" fill="#61a9cb" stroke="#222" strokeWidth="6"/>
        <path d="M275 417l-27 68m102-68 28 65" stroke="#ffd6bc" strokeWidth="14" strokeLinecap="round"/>
        <path d="M287 501l-13 24m54-24 13 24" stroke="#222" strokeWidth="10" strokeLinecap="round"/>
        {!windowClosed && <g stroke="#5ca4c3" strokeWidth="4" strokeLinecap="round"><path d="M234 328l-16-10m12 28-22 4m24 17-16 13"/></g>}
      </g>
      <g className="log-target" onClick={() => onAction("logs")}>
        <path d="M80 470q15-24 34-8l92 57q-4 24-26 26l-97-54z" fill="#b66d33" stroke="#29201a" strokeWidth="5"/>
        <path d="M105 469l84 51m-62-66 82 53" stroke="#6b3b21" strokeWidth="4"/>
        <path d="M80 470q15-24 34-8l92 57q-4 24-26 26l-97-54z" fill="transparent"/>
        <text x="140" y="550" textAnchor="middle" fontSize="16" fill="#6d3b21">{logsAdded ? "FIRE LIT ✓" : "TAP LOGS"}</text>
      </g>
    </svg>
  );
}

function YoungScene({ removed, onAction }) {
  return (
    <svg className="scene-svg" viewBox="0 0 620 570" role="img" aria-label="An elderly woman beside a birthday cake with number candles">
      <ellipse cx="214" cy="475" rx="166" ry="17" fill="#c8c6c1"/>
      <g>
        <path d="M69 361q6-30 40-28h203q32-2 39 30l-14 102q-8 23-33 24H118q-27-2-34-28z" fill="#ed5e8e" stroke="#262626" strokeWidth="6"/>
        <path d="M75 369q12-28 32-24 13 47 29 0 17 44 34 0 17 46 34-1 18 42 34 0 17 44 35 0 18 39 35 0 12-27 37-18" fill="#fff7ed" stroke="#262626" strokeWidth="5"/>
        <path d="M85 419h254M87 448h248" stroke="#f8b4c9" strokeWidth="4"/>
        {!removed && <g className="candle-nine" onClick={() => onAction("candle")}>
          <path d="M116 352v-54q0-16 14-16t14 16v54" fill="#159e91" stroke="#222" strokeWidth="5"/>
          <path d="M137 285q-13-21 0-35 13 15 0 35" fill="#ffca40" stroke="#222" strokeWidth="3"/>
          <text x="130" y="341" fontSize="54" textAnchor="middle" fontWeight="900" fill="#f6fff2">9</text>
          <rect x="101" y="247" width="62" height="108" fill="transparent"/>
        </g>}
        <path d="M248 352v-54q0-16 14-16t14 16v54" fill="#159e91" stroke="#222" strokeWidth="5"/>
        <path d="M269 285q-13-21 0-35 13 15 0 35" fill="#ffca40" stroke="#222" strokeWidth="3"/>
        <text x="262" y="341" fontSize="54" textAnchor="middle" fontWeight="900" fill="#f6fff2">1</text>
      </g>
      <g>
        <path d="M412 190q-32-80 46-104 65-20 106 39 35 51-7 105l-4 20H427z" fill="#b7b8b9" stroke="#222" strokeWidth="6"/>
        <circle cx="471" cy="206" r="66" fill="#ffd5bd" stroke="#222" strokeWidth="6"/>
        <path d="M410 191q-13-53 43-76 42-22 95 15l-10 45-46-22-61 31z" fill="#b7b8b9" stroke="#222" strokeWidth="5"/>
        <path d="M448 207l11 2m38-2 11 2" stroke="#222" strokeWidth="4" strokeLinecap="round"/>
        <path d="M458 237q15 8 30 0" fill="none" stroke="#a65a55" strokeWidth="4" strokeLinecap="round"/>
        <path d="M404 275q60-44 125 0l17 160q-73 49-155 0z" fill="#72736f" stroke="#222" strokeWidth="6"/>
        <path d="M428 433l-9 67m91-67 15 67" stroke="#222" strokeWidth="20" strokeLinecap="round"/>
        <path d="M404 501h35m75 0h35" stroke="#222" strokeWidth="12" strokeLinecap="round"/>
      </g>
      {!removed && <text x="131" y="213" textAnchor="middle" fontSize="16" fill="#7b4b20">TAP THE 9</text>}
      {removed && <text x="204" y="198" textAnchor="middle" fontSize="20" fill="#21895f" fontWeight="bold">AGE 1!</text>}
    </svg>
  );
}

function FruitsScene({ calmFruits, onAction }) {
  const fruits = [
    { id: "pear", x: 125, y: 273, r: 70, fill: "#6d9d3e", label: "🍐" },
    { id: "mango", x: 238, y: 218, r: 82, fill: "#f5c52a", label: "🥭" },
    { id: "apple", x: 338, y: 304, r: 70, fill: "#f14862", label: "🍎" },
    { id: "carrot", x: 445, y: 226, r: 68, fill: "#f18b2b", label: "🥕" },
    { id: "lemon", x: 511, y: 296, r: 54, fill: "#f5dd4a", label: "🍋" },
  ];
  return (
    <div className="fruit-scene">
      <div className="fruit-bowl">
        {fruits.map((fruit) => {
          const isCalm = calmFruits.includes(fruit.id);
          return (
            <button key={fruit.id} className={"fruit " + fruit.id + (isCalm ? " calm" : "")}
              onClick={() => onAction("fruit", fruit.id)}
              aria-label={"Calm " + fruit.id}>
              <span>{fruit.label}</span>
              <i>{isCalm ? "☺" : "☹"}</i>
            </button>
          );
        })}
      </div>
      <div className="fruit-counter">{calmFruits.length} / 5 fruits calm</div>
    </div>
  );
}

function MathScene({ solved, onAction }) {
  return (
    <div className="math-scene">
      <div className="math-equation">10 + 10 × 3</div>
      <div className="contestants">
        <div className="contestant">
          <div className="speech">40</div>
          <div className="person old">👨🏻‍🏫</div>
          <span>TEAM A</span>
        </div>
        <div className="contestant">
          <div className="speech">60</div>
          <div className="person young">👨🏼‍🎓</div>
          <span>TEAM B</span>
        </div>
      </div>
      <p className="math-question">Kaun sahi hai?</p>
      <div className="math-answers">
        <button className={solved ? "answer-correct" : ""} onClick={() => onAction("answer", "40")}>40</button>
        <button onClick={() => onAction("answer", "60")}>60</button>
      </div>
    </div>
  );
}

export default function PuzzleScene({ level, progress, onAction }) {
  switch (level.kind) {
    case "numbers":
      return <NumbersScene values={progress.numbers || []} onAction={onAction} />;
    case "drummer":
      return <DrummerScene birdSelected={progress.birdSelected} solved={progress.solved} onAction={onAction} />;
    case "freezing":
      return <FreezingScene windowClosed={progress.windowClosed} logsAdded={progress.logsAdded} onAction={onAction} />;
    case "young":
      return <YoungScene removed={progress.removed} onAction={onAction} />;
    case "fruits":
      return <FruitsScene calmFruits={progress.calmFruits || []} onAction={onAction} />;
    case "math":
      return <MathScene solved={progress.solved} onAction={onAction} />;
    default:
      return <div className="scene-placeholder">Puzzle artwork is not available.</div>;
  }
}
