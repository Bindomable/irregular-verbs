const VERBS = [
  { base: "be", past: "was / were", participle: "been", es: "ser / estar" },
  { base: "have", past: "had", participle: "had", es: "tener / haber" },
  { base: "do", past: "did", participle: "done", es: "hacer" },
  { base: "say", past: "said", participle: "said", es: "decir" },
  { base: "go", past: "went", participle: "gone", es: "ir" },
  { base: "get", past: "got", participle: "got / gotten", es: "obtener / conseguir" },
  { base: "make", past: "made", participle: "made", es: "hacer / fabricar" },
  { base: "know", past: "knew", participle: "known", es: "saber / conocer" },
  { base: "think", past: "thought", participle: "thought", es: "pensar" },
  { base: "take", past: "took", participle: "taken", es: "tomar" },
  { base: "see", past: "saw", participle: "seen", es: "ver" },
  { base: "come", past: "came", participle: "come", es: "venir" },
  { base: "give", past: "gave", participle: "given", es: "dar" },
  { base: "find", past: "found", participle: "found", es: "encontrar" },
  { base: "tell", past: "told", participle: "told", es: "decir / contar" },
  { base: "feel", past: "felt", participle: "felt", es: "sentir" },
  { base: "leave", past: "left", participle: "left", es: "dejar / irse" },
  { base: "put", past: "put", participle: "put", es: "poner" },
  { base: "keep", past: "kept", participle: "kept", es: "mantener" },
  { base: "let", past: "let", participle: "let", es: "dejar / permitir" },
  { base: "begin", past: "began", participle: "begun", es: "empezar" },
  { base: "show", past: "showed", participle: "shown", es: "mostrar" },
  { base: "hear", past: "heard", participle: "heard", es: "oír" },
  { base: "run", past: "ran", participle: "run", es: "correr" },
  { base: "bring", past: "brought", participle: "brought", es: "traer" },
  { base: "write", past: "wrote", participle: "written", es: "escribir" },
  { base: "sit", past: "sat", participle: "sat", es: "sentarse" },
  { base: "stand", past: "stood", participle: "stood", es: "estar de pie" },
  { base: "lose", past: "lost", participle: "lost", es: "perder" },
  { base: "pay", past: "paid", participle: "paid", es: "pagar" },
  { base: "meet", past: "met", participle: "met", es: "conocer / reunirse" },
  { base: "set", past: "set", participle: "set", es: "establecer" },
  { base: "learn", past: "learned / learnt", participle: "learned / learnt", es: "aprender" },
  { base: "lead", past: "led", participle: "led", es: "liderar" },
  { base: "understand", past: "understood", participle: "understood", es: "entender" },
  { base: "speak", past: "spoke", participle: "spoken", es: "hablar" },
  { base: "read", past: "read", participle: "read", es: "leer" },
  { base: "spend", past: "spent", participle: "spent", es: "gastar / pasar tiempo" },
  { base: "grow", past: "grew", participle: "grown", es: "crecer" },
  { base: "win", past: "won", participle: "won", es: "ganar" },
  { base: "buy", past: "bought", participle: "bought", es: "comprar" },
  { base: "send", past: "sent", participle: "sent", es: "enviar" },
  { base: "build", past: "built", participle: "built", es: "construir" },
  { base: "fall", past: "fell", participle: "fallen", es: "caer" },
  { base: "cut", past: "cut", participle: "cut", es: "cortar" },
  { base: "sell", past: "sold", participle: "sold", es: "vender" },
  { base: "hold", past: "held", participle: "held", es: "sostener" },
  { base: "eat", past: "ate", participle: "eaten", es: "comer" },
  { base: "drink", past: "drank", participle: "drunk", es: "beber" },
  { base: "drive", past: "drove", participle: "driven", es: "conducir" },
  { base: "break", past: "broke", participle: "broken", es: "romper" },
  { base: "choose", past: "chose", participle: "chosen", es: "elegir" },
  { base: "forget", past: "forgot", participle: "forgotten", es: "olvidar" },
  { base: "freeze", past: "froze", participle: "frozen", es: "congelar" },
  { base: "hide", past: "hid", participle: "hidden", es: "esconder" },
  { base: "ride", past: "rode", participle: "ridden", es: "montar" },
  { base: "ring", past: "rang", participle: "rung", es: "sonar" },
  { base: "rise", past: "rose", participle: "risen", es: "elevarse" },
  { base: "shake", past: "shook", participle: "shaken", es: "sacudir" },
  { base: "shoot", past: "shot", participle: "shot", es: "disparar" },
  { base: "sing", past: "sang", participle: "sung", es: "cantar" },
  { base: "sleep", past: "slept", participle: "slept", es: "dormir" },
  { base: "swim", past: "swam", participle: "swum", es: "nadar" },
  { base: "throw", past: "threw", participle: "thrown", es: "lanzar" },
  { base: "wear", past: "wore", participle: "worn", es: "vestir" },
  { base: "wake", past: "woke", participle: "woken", es: "despertar" },
  { base: "steal", past: "stole", participle: "stolen", es: "robar" },
  { base: "stick", past: "stuck", participle: "stuck", es: "pegar / adherir" },
  { base: "teach", past: "taught", participle: "taught", es: "enseñar" }
];

const state = {
  mode: "game",
  round: 1,
  score: 0,
  streak: 0,
  answered: 0,
  practiceIndex: 0,
  selectedVoice: "",
  question: null,
  options: [],
  selectedOption: null,
  reveal: false,
  typedResult: null,
  deferredPrompt: null
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem("irregular_verbs_progress") || "{}");
    state.score = Number(saved.score || 0);
    state.streak = Number(saved.streak || 0);
    state.answered = Number(saved.answered || 0);
    state.round = Number(saved.round || 1);
    state.practiceIndex = Number(saved.practiceIndex || 0) % VERBS.length;
    state.selectedVoice = saved.selectedVoice || "";
  } catch (e) {}
}

function saveProgress() {
  localStorage.setItem("irregular_verbs_progress", JSON.stringify({
    score: state.score,
    streak: state.streak,
    answered: state.answered,
    round: state.round,
    practiceIndex: state.practiceIndex,
    selectedVoice: state.selectedVoice
  }));
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function sample(arr, n) {
  return shuffle(arr).slice(0, n);
}

function normalize(value) {
  return String(value || "").toLowerCase().trim().replace(/\s+/g, " ");
}

function acceptedAnswers(value) {
  return String(value).split("/").map(v => normalize(v)).filter(Boolean);
}

function isValidAnswer(input, correct) {
  return acceptedAnswers(correct).includes(normalize(input));
}

function accuracy() {
  return state.answered > 0 ? Math.round((state.score / state.answered) * 100) : 0;
}

function englishVoices() {
  if (!window.speechSynthesis) return [];
  return window.speechSynthesis.getVoices().filter(v => (v.lang || "").toLowerCase().startsWith("en"));
}

function updateVoiceSelect() {
  const select = document.getElementById("voiceSelect");
  const status = document.getElementById("voiceStatus");
  const voices = englishVoices();

  select.innerHTML = "";

  if (!voices.length) {
    const opt = document.createElement("option");
    opt.textContent = "Voz inglesa no disponible";
    opt.value = "";
    select.appendChild(opt);
    status.textContent = "No se ha detectado una voz inglesa todavía. En iPad normalmente aparece cuando se interactúa por primera vez con la página.";
    return;
  }

  const preferred =
    voices.find(v => v.name === state.selectedVoice) ||
    voices.find(v => /en-gb/i.test(v.lang)) ||
    voices.find(v => /en-us/i.test(v.lang)) ||
    voices[0];

  if (!state.selectedVoice && preferred) state.selectedVoice = preferred.name;

  voices.forEach(v => {
    const opt = document.createElement("option");
    opt.value = v.name;
    opt.textContent = `${v.name} (${v.lang})`;
    if (v.name === state.selectedVoice) opt.selected = true;
    select.appendChild(opt);
  });

  status.textContent = "La pronunciación usa la voz del navegador o del iPad. Si al principio no suena, pulsa una vez el botón de oír.";
  saveProgress();
}

function speak(text) {
  if (!window.speechSynthesis) return;
  const voices = englishVoices();
  const voice = voices.find(v => v.name === state.selectedVoice) || voices[0];
  const utter = new SpeechSynthesisUtterance(text);
  if (voice) utter.voice = voice;
  utter.lang = voice?.lang || "en-GB";
  utter.rate = 0.9;
  utter.pitch = 1;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

function speakVerb(verb) {
  speak(`${verb.base}. Past: ${verb.past}. Past participle: ${verb.participle}.`);
}

function newRound() {
  const q = VERBS[Math.floor(Math.random() * VERBS.length)];
  const distractors = sample(VERBS.filter(v => v.base !== q.base), 3);
  state.question = q;
  state.options = shuffle([
    { text: `${q.past} · ${q.participle}`, correct: true },
    ...distractors.map(v => ({ text: `${v.past} · ${v.participle}`, correct: false }))
  ]);
  state.selectedOption = null;
  state.reveal = false;
  render();
}

function updateStats() {
  document.getElementById("scoreValue").textContent = state.score;
  document.getElementById("streakValue").textContent = state.streak;
  document.getElementById("accuracyValue").textContent = `${accuracy()}%`;
  document.querySelectorAll(".tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === state.mode);
  });
}

function renderGame(container) {
  const q = state.question;
  container.innerHTML = `
    <div class="question-top">
      <div>
        <div class="round">Ronda ${state.round}</div>
        <div class="verb">${q.base}</div>
        <div class="translation">${q.es}</div>
      </div>
      <button class="btn-primary" id="hearGame">🔊 Oír</button>
    </div>
    <div class="options" id="optionsBox"></div>
    ${state.reveal ? `
      <div class="answer-box">
        <div class="small"><strong>Correcto:</strong> ${q.base} → ${q.past} → ${q.participle}</div>
        <div class="small muted" style="margin-top:6px">Traducción: ${q.es}</div>
        <div class="row" style="margin-top:12px">
          <button class="btn-full" id="repeatGame">🔊 Repetir</button>
          <button class="btn-primary btn-full" id="nextGame">Siguiente</button>
        </div>
      </div>` : ""}
  `;

  document.getElementById("hearGame").onclick = () => speakVerb(q);

  const box = document.getElementById("optionsBox");
  state.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option";
    if (state.reveal && opt.correct) btn.classList.add("correct");
    if (state.reveal && state.selectedOption === opt.text && !opt.correct) btn.classList.add("incorrect");
    btn.textContent = opt.text;
    btn.onclick = () => {
      if (state.reveal) return;
      state.selectedOption = opt.text;
      state.reveal = true;
      state.answered += 1;
      if (opt.correct) {
        state.score += 1;
        state.streak += 1;
      } else {
        state.streak = 0;
      }
      saveProgress();
      render();
    };
    box.appendChild(btn);
  });

  if (state.reveal) {
    document.getElementById("repeatGame").onclick = () => speakVerb(q);
    document.getElementById("nextGame").onclick = () => {
      state.round += 1;
      saveProgress();
      newRound();
    };
  }
}

function renderPractice(container) {
  const v = VERBS[state.practiceIndex];
  container.innerHTML = `
    <div class="question-top">
      <div>
        <div class="round">Escribe las formas</div>
        <div class="verb">${v.base}</div>
        <div class="translation">${v.es}</div>
      </div>
      <button class="btn-primary" id="hearPractice">🔊 Oír</button>
    </div>
    <div style="margin-top:14px"><input id="pastInput" placeholder="Past simple" /></div>
    <div style="margin-top:10px"><input id="partInput" placeholder="Past participle" /></div>
    <div class="row" style="margin-top:12px">
      <button class="btn-primary btn-full" id="checkPractice">Comprobar</button>
      <button class="btn-full" id="nextPractice">Siguiente</button>
    </div>
    ${state.typedResult ? `
      <div class="check">
        <div>${state.typedResult.pastOk ? "✅" : "❌"} Past simple: <strong>${v.past}</strong></div>
        <div style="margin-top:8px">${state.typedResult.partOk ? "✅" : "❌"} Past participle: <strong>${v.participle}</strong></div>
      </div>` : ""}
  `;
  document.getElementById("hearPractice").onclick = () => speakVerb(v);
  document.getElementById("checkPractice").onclick = () => {
    const past = document.getElementById("pastInput").value;
    const part = document.getElementById("partInput").value;
    state.typedResult = {
      pastOk: isValidAnswer(past, v.past),
      partOk: isValidAnswer(part, v.participle)
    };
    render();
  };
  document.getElementById("nextPractice").onclick = () => {
    state.practiceIndex = (state.practiceIndex + 1) % VERBS.length;
    state.typedResult = null;
    saveProgress();
    render();
  };
}

function renderCards(container) {
  const v = VERBS[state.practiceIndex];
  container.innerHTML = `
    <div class="flash">
      <div class="pill">Tarjeta</div>
      <div class="big">${v.base}</div>
      <div class="translation">${v.es}</div>
      <div class="block">
        <div class="muted" style="font-size:14px">Past simple</div>
        <div style="font-size:30px;font-weight:800;margin-top:4px">${v.past}</div>
        <div class="muted" style="font-size:14px;margin-top:14px">Past participle</div>
        <div style="font-size:30px;font-weight:800;margin-top:4px">${v.participle}</div>
      </div>
    </div>
    <div class="row" style="margin-top:14px">
      <button class="btn-primary btn-full" id="hearCard">🔊 Pronunciar</button>
      <button class="btn-full" id="nextCard">Siguiente</button>
    </div>
  `;
  document.getElementById("hearCard").onclick = () => speakVerb(v);
  document.getElementById("nextCard").onclick = () => {
    state.practiceIndex = (state.practiceIndex + 1) % VERBS.length;
    saveProgress();
    render();
  };
}

function render() {
  updateStats();
  const container = document.getElementById("modeContainer");
  if (state.mode === "game") renderGame(container);
  if (state.mode === "practice") renderPractice(container);
  if (state.mode === "cards") renderCards(container);
}

function bindEvents() {
  document.querySelectorAll(".tab").forEach(btn => {
    btn.onclick = () => {
      state.mode = btn.dataset.mode;
      render();
    };
  });

  document.getElementById("voiceSelect").addEventListener("change", (e) => {
    state.selectedVoice = e.target.value;
    saveProgress();
  });

  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = updateVoiceSelect;
  }

  const installBtn = document.getElementById("installBtn");
  installBtn.addEventListener("click", async () => {
    if (state.deferredPrompt) {
      state.deferredPrompt.prompt();
      await state.deferredPrompt.userChoice;
      state.deferredPrompt = null;
      document.getElementById("installBanner").classList.remove("show");
    } else {
      alert("En iPad/iPhone, usa Safari y toca Compartir → Añadir a pantalla de inicio.");
    }
  });
}

function registerPWA() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    document.getElementById("installBanner").classList.add("show");
  });

  window.addEventListener("appinstalled", () => {
    state.deferredPrompt = null;
    document.getElementById("installBanner").classList.remove("show");
  });
}

function init() {
  loadProgress();
  bindEvents();
  updateVoiceSelect();
  newRound();
  render();
  registerPWA();
}

init();
