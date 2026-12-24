import React from "react";

function ResultMark({ x, y, correct }) {
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      {correct ? (
        <g>
          <path d="M-35 0l23 23 49-54" fill="none" stroke="#101010" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
          <path d="M-35 0l23 23 49-54" fill="none" stroke="#42d957" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : (
        <g>
          <path d="M-29-29l58 58M29-29l-58 58" stroke="#111" strokeWidth="25" strokeLinecap="round" />
          <path d="M-29-29l58 58M29-29l-58 58" stroke="#e32828" strokeWidth="17" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

function AnimalsScene({ selected, solved, onAction }) {
  return (
    <svg className="scene-svg animals-scene" viewBox="0 0 620 560" role="img" aria-label="Elephant, lion, mouse, zebra and sloth. Tap the biggest shape.">
      <ellipse cx="310" cy="490" rx="275" ry="18" fill="#b8b2a6" opacity=".22" />
      <g className="animal-target" onClick={() => onAction("animal", "elephant")}>
        <ellipse cx="155" cy="235" rx="68" ry="48" fill="#8eb5d4" stroke="#171717" strokeWidth="5"/>
        <circle cx="104" cy="192" r="31" fill="#91b7d5" stroke="#171717" strokeWidth="5"/>
        <circle cx="105" cy="192" r="17" fill="#e6a9b0" stroke="#171717" strokeWidth="3"/>
        <circle cx="174" cy="191" r="29" fill="#8eb5d4" stroke="#171717" strokeWidth="5"/>
        <path d="M178 190q-3 54 18 67 18 13 12-8l-8-34q-2-20-14-25" fill="#91b7d5" stroke="#171717" strokeWidth="5"/>
        <circle cx="129" cy="216" r="5" fill="#171717"/>
        <path d="M107 273v37m49-33v36m32-37v33" stroke="#171717" strokeWidth="11" strokeLinecap="round"/>
        <path d="M90 231q-24 9-19 27" stroke="#171717" strokeWidth="4" fill="none"/>
        {selected === "elephant" && <ResultMark x={152} y={210} correct={solved}/>}
        <rect x="66" y="154" width="150" height="166" fill="transparent"/>
      </g>

      <g className="animal-target" onClick={() => onAction("animal", "lion")}>
        <ellipse cx="430" cy="303" rx="120" ry="105" fill="#f69b36" stroke="#171717" strokeWidth="6"/>
        <path d="M361 376q-10 72 0 105h36l12-72m75-30q16 43 11 103h-35l-17-73" fill="#e9a35f" stroke="#171717" strokeWidth="6"/>
        <ellipse cx="432" cy="261" rx="79" ry="78" fill="#ffc36d" stroke="#171717" strokeWidth="5"/>
        <path d="M369 226q-13-45 22-51 29-7 40 18 23-40 57-20 26 17 10 50-25-13-56-2-39-16-73 5z" fill="#f2a34c" stroke="#171717" strokeWidth="4"/>
        <circle cx="405" cy="257" r="7" fill="#171717"/><circle cx="461" cy="257" r="7" fill="#171717"/>
        <ellipse cx="433" cy="279" rx="13" ry="9" fill="#28201c"/>
        <path d="M433 288v16m0 0q-13 13-25 0m25 0q13 13 25 0" fill="none" stroke="#171717" strokeWidth="4" strokeLinecap="round"/>
        <path d="M381 245l-26-6m26 17-28 3m123-14 29-6m-29 17 29 3" stroke="#fff0d0" strokeWidth="3" strokeLinecap="round"/>
        <path d="M546 324q38 6 27 33-10 18-25 6" fill="none" stroke="#171717" strokeWidth="5"/>
        {selected === "lion" && <ResultMark x={473} y={280} correct={solved}/>}
        <rect x="300" y="165" width="285" height="340" fill="transparent"/>
      </g>

      <g className="animal-target" onClick={() => onAction("animal", "mouse")}>
        <ellipse cx="105" cy="374" rx="32" ry="22" fill="#c9b9b4" stroke="#171717" strokeWidth="4"/>
        <circle cx="83" cy="351" r="13" fill="#d7bcb7" stroke="#171717" strokeWidth="3"/>
        <circle cx="110" cy="348" r="13" fill="#d7bcb7" stroke="#171717" strokeWidth="3"/>
        <circle cx="83" cy="351" r="6" fill="#ef9fa6"/><circle cx="110" cy="348" r="6" fill="#ef9fa6"/>
        <circle cx="121" cy="372" r="3.5" fill="#171717"/>
        <path d="M76 392q-33 8-26 24" fill="none" stroke="#171717" strokeWidth="3"/>
        <path d="M138 378h21l10 7" stroke="#e5b53a" strokeWidth="9" strokeLinecap="round"/>
        {selected === "mouse" && <ResultMark x={106} y={368} correct={solved}/>}
        <rect x="48" y="330" width="125" height="95" fill="transparent"/>
      </g>

      <g className="animal-target" onClick={() => onAction("animal", "zebra")}>
        <ellipse cx="190" cy="467" rx="70" ry="34" fill="#f4f1e8" stroke="#171717" strokeWidth="5"/>
        <path d="M139 446l-13 43m34-48-8 61m35-62 8 63m28-58 18 46" stroke="#171717" strokeWidth="9"/>
        <path d="M240 451q20-47 46-27l-10 52-29 15z" fill="#f4f1e8" stroke="#171717" strokeWidth="5"/>
        <path d="M250 435l26 18m-31-2 25 17" stroke="#171717" strokeWidth="7"/>
        <path d="M144 492v34m36-22v22m33-22v22" stroke="#171717" strokeWidth="9" strokeLinecap="round"/>
        <path d="M121 526h22m25 0h21m34 0h18" stroke="#171717" strokeWidth="6" strokeLinecap="round"/>
        <path d="M279 430q20-11 20 8" fill="none" stroke="#171717" strokeWidth="4"/>
        {selected === "zebra" && <ResultMark x={200} y={464} correct={solved}/>}
        <rect x="112" y="410" width="193" height="128" fill="transparent"/>
      </g>

      <g className="animal-target" onClick={() => onAction("animal", "sloth")}>
        <path d="M360 392h207" stroke="#784c2d" strokeWidth="17" strokeLinecap="round"/>
        <path d="M388 392l-13-23m120 23 13-22" stroke="#4e7c3e" strokeWidth="8" strokeLinecap="round"/>
        <path d="M450 398q-2 32 10 45l-10 41q-9 15-30 9-22-7-10-26l18-36-9-23z" fill="#a17853" stroke="#171717" strokeWidth="5"/>
        <circle cx="429" cy="459" r="27" fill="#b58c69" stroke="#171717" strokeWidth="4"/>
        <path d="M409 452q18-15 39 1m-33 13q15 11 27 0" stroke="#171717" strokeWidth="3" fill="none"/>
        <path d="M451 412q31 3 43 25" stroke="#171717" strokeWidth="12" strokeLinecap="round"/>
        <path d="M471 431q17 19 30 4" stroke="#a17853" strokeWidth="11" strokeLinecap="round"/>
        <path d="M420 489q-13 14-26 3m47 4q14 14 27 1" stroke="#171717" strokeWidth="8" strokeLinecap="round"/>
        {selected === "sloth" && <ResultMark x={430} y={459} correct={solved}/>}
        <rect x="370" y="370" width="202" height="180" fill="transparent"/>
      </g>
    </svg>
  );
}

function FlowerScene({ bloomed, onAction }) {
  return (
    <svg className="scene-svg flower-scene" viewBox="0 0 620 560" role="img" aria-label="A flower under a rain cloud. Tap the blue cloud to make it bloom.">
      <g className="cloud-target" onClick={() => onAction("cloud")}>
        <g stroke="#171717" strokeWidth="5" strokeLinejoin="round">
          <path d="M92 177q-27-30 7-57 18-14 38-4 6-48 56-52 41-2 57 35 44-42 87 2 43-24 76 8 50 1 47 46-2 40-47 40H136q-47-1-44-38z" fill="#8dd8f5"/>
          <path d="M177 193q-25-22-1-47 16-16 40-8 10-34 44-34 33 0 47 29 30-18 55 6 37-2 43 28 4 28-30 31H205q-19 0-28-5z" fill="#d0e9f4"/>
        </g>
        <path d="M124 140q20-17 37-7m116-45q24-9 42 12m61 22q25-5 33 18" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".8"/>
        <rect x="75" y="55" width="470" height="165" fill="transparent"/>
      </g>

      {bloomed && (
        <g className="rain-drops" stroke="#4aaee4" strokeWidth="7" strokeLinecap="round">
          <path d="M190 240l-8 22m72-18-8 23m80-27-7 22m78-18-8 22m-44 7-8 22"/>
        </g>
      )}

      <g>
        <path d="M310 455q0-90 2-179" stroke="#287b3c" strokeWidth="12" strokeLinecap="round"/>
        <path d="M308 361q-63-62-78-12 20 42 78 36m6-50q60-61 76-12-21 42-76 36" fill="#5cae4e" stroke="#171717" strokeWidth="5"/>
        {bloomed ? (
          <g className="bloom">
            <g fill="#ff7b9b" stroke="#171717" strokeWidth="4">
              <ellipse cx="311" cy="259" rx="22" ry="43"/>
              <ellipse cx="311" cy="259" rx="22" ry="43" transform="rotate(60 311 259)"/>
              <ellipse cx="311" cy="259" rx="22" ry="43" transform="rotate(120 311 259)"/>
              <ellipse cx="311" cy="259" rx="22" ry="43" transform="rotate(180 311 259)"/>
              <ellipse cx="311" cy="259" rx="22" ry="43" transform="rotate(240 311 259)"/>
              <ellipse cx="311" cy="259" rx="22" ry="43" transform="rotate(300 311 259)"/>
            </g>
            <circle cx="311" cy="259" r="20" fill="#ffcf46" stroke="#171717" strokeWidth="4"/>
          </g>
        ) : (
          <g>
            <path d="M293 260q-23-34 4-51 29-14 35 16 4 29-20 39z" fill="#ed607c" stroke="#171717" strokeWidth="5"/>
            <path d="M299 255q-9-22 7-31" fill="none" stroke="#ffa9b8" strokeWidth="4"/>
          </g>
        )}
        <path d="M239 449h142l-15 83q-5 18-22 18h-68q-17 0-22-18z" fill="#66c3d8" stroke="#171717" strokeWidth="6"/>
        <path d="M230 450h160v22H230z" fill="#8dd7e2" stroke="#171717" strokeWidth="6"/>
        <path d="M258 482h104" stroke="#a3e1e8" strokeWidth="5" strokeLinecap="round"/>
      </g>
      <text x="310" y="550" fontSize="17" textAnchor="middle" fill="#536e78">{bloomed ? "A BEAUTIFUL BLOOM!" : "TAP THE CLOUD"}</text>
    </svg>
  );
}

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

function FruitFace({ x, y, calm }) {
  return (
    <g>
      <path d={`M ${x-17} ${y-7} l 11 4 M ${x+7} ${y-3} l 11 -4`} stroke="#171717" strokeWidth="5" strokeLinecap="round" />
      <circle cx={x-11} cy={y+4} r="3.8" fill="#171717" />
      <circle cx={x+12} cy={y+4} r="3.8" fill="#171717" />
      {calm
        ? <path d={`M ${x-10} ${y+21} Q ${x} ${y+31} ${x+10} ${y+21}`} fill="none" stroke="#171717" strokeWidth="4" strokeLinecap="round" />
        : <path d={`M ${x-10} ${y+27} Q ${x} ${y+14} ${x+10} ${y+27}`} fill="none" stroke="#171717" strokeWidth="4" strokeLinecap="round" />}
    </g>
  );
}

function FruitsScene({ calmFruits, onAction }) {
  const calm = (id) => calmFruits.includes(id);
  return (
    <div className="fruit-scene">
      <svg className="scene-svg fruit-art" viewBox="0 0 620 570" role="img" aria-label="Five angry fruits in a bowl. Tap each fruit to calm it down.">
        <ellipse cx="310" cy="445" rx="258" ry="31" fill="#8eaa5c" opacity=".3"/>
        <path d="M53 330q8-48 58-42h400q51-5 57 44l-37 151q-17 63-93 68H188q-79-6-98-68z" fill="#d6e8a3" stroke="#263b21" strokeWidth="7"/>
        <path d="M58 333q15-44 53-41h397q44-2 61 42" fill="none" stroke="#40562b" strokeWidth="10"/>
        <g className="fruit-piece" onClick={() => onAction("fruit","pear")}>
          <path d="M93 309q-41-32-20-91 17-49 66-48 42 1 54 46 12 41-16 77-17 23-84 16z" fill="#679d3c" stroke="#202a1c" strokeWidth="6"/>
          <path d="M130 175q-15-36-3-56" stroke="#3c5425" strokeWidth="8" strokeLinecap="round"/>
          <path d="M126 130q18-38 63-25-6 32-46 35z" fill="#46823b" stroke="#202a1c" strokeWidth="5"/>
          <path d="M104 217q18 10 29 0m15 0q16 10 27 0" stroke="#1d2419" strokeWidth="5" fill="none"/>
          <FruitFace x={132} y={231} calm={calm("pear")} />
          <rect x="73" y="158" width="127" height="172" fill="transparent"/>
        </g>
        <g className="fruit-piece" onClick={() => onAction("fruit","mango")}>
          <path d="M204 291q-45-42-19-113 25-67 97-69 75-2 95 65 20 67-28 117-52 47-145 0z" fill="#f4c52d" stroke="#252318" strokeWidth="6"/>
          <path d="M284 118q-13-29 9-53" stroke="#3d5927" strokeWidth="8" strokeLinecap="round"/>
          <path d="M287 72q38-28 72 0-25 27-62 16z" fill="#4d893f" stroke="#252318" strokeWidth="5"/>
          <path d="M238 195q18 10 31-1m39 1q16 10 29-1" stroke="#222" strokeWidth="5" fill="none"/>
          <FruitFace x={284} y={211} calm={calm("mango")} />
          <rect x="185" y="106" width="205" height="224" fill="transparent"/>
        </g>
        <g className="fruit-piece" onClick={() => onAction("fruit","carrot")}>
          <path d="M416 181q-10-25 7-49 25-34 53-5 36 36 13 100l-40 89q-13 21-28-1l-32-96q-17-50 27-67z" fill="#ed842d" stroke="#252019" strokeWidth="6"/>
          <path d="M457 126q-18-35-1-58m7 58q11-41 42-44m-51 44q-33-26-53-5" stroke="#4e8b3e" strokeWidth="9" strokeLinecap="round" fill="none"/>
          <FruitFace x={456} y={199} calm={calm("carrot")} />
          <rect x="386" y="105" width="125" height="228" fill="transparent"/>
        </g>
        <g className="fruit-piece" onClick={() => onAction("fruit","lemon")}>
          <path d="M497 286q-28-36 2-92 27-48 75-20 44 27 15 83-35 66-92 29z" fill="#f1d848" stroke="#292719" strokeWidth="6"/>
          <path d="M550 187q9-31 30-38" stroke="#4c6b2a" strokeWidth="7" strokeLinecap="round"/>
          <FruitFace x={547} y={238} calm={calm("lemon")} />
          <rect x="481" y="159" width="127" height="166" fill="transparent"/>
        </g>
        <g className="fruit-piece" onClick={() => onAction("fruit","apple")}>
          <path d="M248 325q-23-48 17-82 42-29 73 3 36-34 73-7 37 28 7 83-44 78-91 43-39 34-79-40z" fill="#ec3d5d" stroke="#261b1d" strokeWidth="7"/>
          <path d="M336 247q-10-36 8-65" stroke="#374927" strokeWidth="9" strokeLinecap="round"/>
          <path d="M345 202q38-20 61 3-23 30-53 20z" fill="#428341" stroke="#242b1d" strokeWidth="5"/>
          <FruitFace x={337} y={309} calm={calm("apple")} />
          <rect x="241" y="245" width="174" height="151" fill="transparent"/>
        </g>
        <path d="M61 337q245 88 499 0l-34 142q-20 72-91 76H189q-71-4-91-76z" fill="url(#bowlFill)" stroke="#263b21" strokeWidth="7"/>
        <defs><linearGradient id="bowlFill" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#e8f4bf"/><stop offset="1" stopColor="#bad77f"/></linearGradient></defs>
        <path d="M83 473q226 78 454 0" fill="none" stroke="#9bb76c" strokeWidth="6"/>
      </svg>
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
    case "animals":
      return <AnimalsScene selected={progress.wrongAnimal} solved={progress.solved} onAction={onAction} />;
    case "flower":
      return <FlowerScene bloomed={progress.bloomed} onAction={onAction} />;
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
