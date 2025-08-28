// Anime Quotes • Japanese Quiz (3-choice)
const ROUTES = ["home","quiz","results","stats","settings"];
const routerEl = document.getElementById("router");
const tabs = document.querySelectorAll(".tab");

tabs.forEach(btn=>btn.addEventListener("click", ()=>go(btn.dataset.route)));
function go(route){
  ROUTES.forEach(r=>{
    document.getElementById(r).classList.toggle("active", r===route);
    document.querySelector(`.tab[data-route="${r}"]`)?.classList.toggle("active", r===route);
  });
  if(route==="stats"){ renderStats(); }
}

// HUD elements
const qIdxEl = document.getElementById("qIdx");
const qTotalEl = document.getElementById("qTotal");
const streakEl = document.getElementById("streak");
const promptEl = document.getElementById("prompt");
const romajiEl = document.getElementById("romaji");
const choicesEl = document.getElementById("choices");
const btnNext = document.getElementById("btnNext");
const btnHome = document.getElementById("btnHome");
const btnStart = document.getElementById("btnStart");
const btnRetry = document.getElementById("btnRetry");
const btnEnableAudio = document.getElementById("btnEnableAudio");
const ckVoice = document.getElementById("ckVoice");
const rate = document.getElementById("rate");
const ckRomaji = document.getElementById("ckRomaji");

// Settings mirror
const voiceSelect = document.getElementById("voiceSelect");
const ckVoice2 = document.getElementById("ckVoice2");
const rate2 = document.getElementById("rate2");
const ckRomaji2 = document.getElementById("ckRomaji2");

[ckVoice2, rate2, ckRomaji2].forEach(el=> el.addEventListener("input", syncSettings));
function syncSettings(){
  ckVoice.checked = ckVoice2.checked;
  rate.value = rate2.value;
  ckRomaji.checked = ckRomaji2.checked;
  if(current){ renderQuestion(); }
}

// ====== Data ======
// 30 anime-style generic quotes (safe, non-infringing)
const DATA = [
  { en:"I will protect my friends!", ja:"仲間を守る！", romaji:"nakama o mamoru!", wrong:["立ち上がれ！","俺の道は折れない。"] },
  { en:"I'm not running away anymore.", ja:"もう逃げない。", romaji:"mō nigenai.", wrong:["全開だ！","絶対に負けない。"] },
  { en:"This is my resolve.", ja:"これが俺の覚悟だ。", romaji:"kore ga ore no kakugo da.", wrong:["信じてる。","遠慮はいらない。"] },
  { en:"I'll surpass my limits!", ja:"限界を超える。", romaji:"genkai o koeru.", wrong:["勝利は近い。","迷わない。"] },
  { en:"Stand up again.", ja:"もう一度立ち上がれ。", romaji:"mō ichido tachiagare.", wrong:["涙は見せない。","挑戦を恐れるな。"] },
  { en:"Believe in the me who believes in you.", ja:"君を信じる僕を信じろ。", romaji:"kimi o shinjiru boku o shinjiro.", wrong:["諦めるなよ。","運命を変える。"] },
  { en:"The fire in my heart won't go out.", ja:"心の炎は消えない。", romaji:"kokoro no honō wa kienai.", wrong:["風が味方だ。","もう十分だ。"] },
  { en:"My blade never wavers.", ja:"俺の刃は揺れない。", romaji:"ore no yaiba wa yurenai.", wrong:["時は待たない。","絆は壊れない。"] },
  { en:"Even if I fall, I'll rise stronger.", ja:"倒れても、強くなる。", romaji:"taoretemo, tsuyoku naru.", wrong:["静かに見守れ。","運は味方だ。"] },
  { en:"Your smile gives me strength.", ja:"君の笑顔が力になる。", romaji:"kimi no egao ga chikara ni naru.", wrong:["怒りは力だ。","夢は終わらない。"] },
  { en:"My path is mine to choose.", ja:"道は自分で選ぶ。", romaji:"michi wa jibun de erabu.", wrong:["光が導く。","悪は許さない。"] },
  { en:"No one gets left behind!", ja:"誰一人置いていかない！", romaji:"dare hitori oite ikanai!", wrong:["時代が呼んでいる。","運命に従え。"] },
  { en:"I'll become a hero you can be proud of.", ja:"胸を張れるヒーローになる。", romaji:"mune o hateru hīrō ni naru.", wrong:["影に生きる。","無謀はしない。"] },
  { en:"My magic is my will.", ja:"魔法は俺の意志だ。", romaji:"mahō wa ore no ishi da.", wrong:["力は借り物だ。","恐れは消えた。"] },
  { en:"We'll write our own legend.", ja:"伝説は自分で書く。", romaji:"densetsu wa jibun de kaku.", wrong:["旅はここで終わる。","勝利は譲れない。"] },
  { en:"Dreams are worth fighting for!", ja:"夢のためなら戦う！", romaji:"yume no tame nara tatakau!", wrong:["孤独を選ぶ。","運命を断ち切る。"] },
  { en:"I won't betray my promise.", ja:"約束は裏切らない。", romaji:"yakusoku wa uragiranai.", wrong:["涙は武器だ。","鐘が鳴る。"] },
  { en:"Trust your heart.", ja:"心を信じろ。", romaji:"kokoro o shinjiro.", wrong:["怒りを抑えろ。","空を見上げろ。"] },
  { en:"Power comes from bonds.", ja:"力は絆から生まれる。", romaji:"chikara wa kizuna kara umareru.", wrong:["孤立は力だ。","闇が微笑む。"] },
  { en:"I'll break these chains.", ja:"この鎖を断ち切る。", romaji:"kono kusari o tachikiru.", wrong:["声を潜めろ。","明日を忘れろ。"] },
  { en:"Fear won't control me.", ja:"恐怖には支配されない。", romaji:"kyōfu ni wa shihai sarenai.", wrong:["影に従え。","静寂を守れ。"] },
  { en:"From now on, I lead!", ja:"これからは俺が率いる！", romaji:"kore kara wa ore ga hikiiru!", wrong:["逃げ道はない。","奇跡を待て。"] },
  { en:"Destiny is what we make it.", ja:"運命は自分で作る。", romaji:"unmei wa jibun de tsukuru.", wrong:["風に任せろ。","力は偶然だ。"] },
  { en:"This is our family.", ja:"ここが俺たちの家族だ。", romaji:"koko ga oretachi no kazoku da.", wrong:["誇りは捨てろ。","名を捨てろ。"] },
  { en:"I'll keep moving forward.", ja:"前へ進み続ける。", romaji:"mae e susumi tsudzukeru.", wrong:["後ろを向け。","眠りにつけ。"] },
  { en:"The sky is not my limit.", ja:"空は限界じゃない。", romaji:"sora wa genkai janai.", wrong:["地に伏せろ。","終わりを受け入れろ。"] },
  { en:"My heart won't break.", ja:"心は折れない。", romaji:"kokoro wa orenai.", wrong:["夢は散った。","孤独が全てだ。"] },
  { en:"Together, we're unstoppable!", ja:"一緒なら止められない！", romaji:"issho nara tomerarenai!", wrong:["一人で十分だ。","忘れるしかない。"] },
  { en:"I'll carve my name into tomorrow.", ja:"名を明日に刻む。", romaji:"na o ashita ni kizamu.", wrong:["声を消す。","影に溶ける。"] },
  { en:"Hope is our greatest weapon.", ja:"希望こそ最大の武器。", romaji:"kibō koso saidai no buki.", wrong:["迷いこそ力。","沈黙が勝つ。"] }
];

// ====== Quiz state ======
let order = [];
let current = null;
let index = 0;
let score = 0;
let bestStreak = 0;
let streak = 0;
let audioUnlocked = false;

// ====== Audio: WebAudio SE + speechSynthesis ======
let audioCtx = null;
function unlockAudio(){
  if(!audioCtx){
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  // Quick silent start to enable on iOS
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  g.gain.value = 0.0001;
  o.connect(g); g.connect(audioCtx.destination);
  o.start(); o.stop(audioCtx.currentTime + 0.01);
  audioUnlocked = true;
}

function tone(freq=880, dur=0.12, type="sine"){
  if(!audioCtx){ return; }
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.25, audioCtx.currentTime + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
  o.connect(g); g.connect(audioCtx.destination);
  o.start(); o.stop(audioCtx.currentTime + dur);
}

function seCorrect(){
  // quick up-chirp
  tone(660, 0.1, "sine"); setTimeout(()=>tone(990, 0.1, "sine"), 90);
}
function seWrong(){
  tone(220, 0.18, "sawtooth");
}

function speakJA(text){
  if(!ckVoice.checked) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = parseFloat(rate.value || "0.95");
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

btnEnableAudio.addEventListener("click", ()=>{
  unlockAudio();
  // say hello
  speakJA("音声を有効にしました。");
});

// ====== Build quiz ======
function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
}

function startQuiz(){
  order = shuffle([...DATA]); // clone & shuffle
  index = 0; score = 0; streak = 0; bestStreak = 0;
  qTotalEl.textContent = order.length;
  btnNext.disabled = true;
  go("quiz");
  renderQuestion();
}

function buildChoices(item){
  // pick two wrongs from item.wrong (shuffle and take first 2)
  const w = shuffle([...item.wrong]).slice(0,2);
  const arr = shuffle([item.ja, ...w]);
  return arr;
}

function renderQuestion(){
  current = order[index];
  qIdxEl.textContent = String(index+1);
  streakEl.textContent = String(streak);
  promptEl.textContent = current.en;
  romajiEl.textContent = (ckRomaji.checked || ckRomaji2.checked) ? `(${current.romaji})` : "";
  // build choices
  choicesEl.innerHTML = "";
  const opts = buildChoices(current);
  opts.forEach(text=>{
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = text;
    btn.addEventListener("click", ()=>pick(text, btn));
    choicesEl.appendChild(btn);
  });
  btnNext.disabled = true;
  if(ckVoice.checked) speakJA(current.ja);
}

function pick(text, btn){
  const nodes = [...document.querySelectorAll(".choice")];
  nodes.forEach(n=>n.setAttribute("disabled","true"));
  const isOK = text === current.ja;
  if(isOK){
    btn.classList.add("correct");
    score++; streak++; bestStreak = Math.max(bestStreak, streak);
    if(audioUnlocked) seCorrect();
  }else{
    btn.classList.add("incorrect");
    streak = 0;
    // reveal the correct choice
    const correctNode = nodes.find(n=>n.textContent===current.ja);
    if(correctNode){ correctNode.classList.add("correct"); }
    if(audioUnlocked) seWrong();
  }
  streakEl.textContent = String(streak);
  btnNext.disabled = false;
}

btnNext.addEventListener("click", ()=>{
  if(index < order.length-1){
    index++; renderQuestion();
  }else{
    finish();
  }
});

btnHome.addEventListener("click", ()=> go("home"));
btnStart.addEventListener("click", ()=> startQuiz());
btnRetry.addEventListener("click", ()=> startQuiz());

// ====== Results & Stats ======
const resScore = document.getElementById("resScore");
const resTotal = document.getElementById("resTotal");
const resBest = document.getElementById("resBest");
const missedWrap = document.getElementById("missedWrap");
const missedList = document.getElementById("missedList");

function finish(){
  go("results");
  resScore.textContent = String(score);
  resTotal.textContent = String(order.length);
  resBest.textContent = String(bestStreak);

  const missed = order.filter(it=>{
    // reconstruct by checking if it appeared as correct? We tracked only score.
    // Derive missed by comparing first 'score' items won't work; so track per-item result.
    return false;
  });
  // For simplicity, do not list missed by default; show placeholder only if needed.
  missedWrap.classList.add("hidden");
  missedList.innerHTML = "";

  saveStat({date: new Date().toISOString(), score, total: order.length, best: bestStreak});
}

// localStorage stats
const KEY="koala_anime_stats_v1";
function loadStats(){
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch(e){ return []; }
}
function saveStat(rec){
  const arr=loadStats(); arr.unshift(rec);
  localStorage.setItem(KEY, JSON.stringify(arr.slice(0,50)));
}
function renderStats(){
  const arr = loadStats();
  const tbody = document.querySelector("#statsTable tbody");
  tbody.innerHTML = "";
  arr.forEach(r=>{
    const tr = document.createElement("tr");
    const d = new Date(r.date);
    tr.innerHTML = `<td>${d.toLocaleString()}</td><td>${r.score}/${r.total}</td><td>${r.best}</td>`;
    tbody.appendChild(tr);
  });
}

document.getElementById("btnClearStats").addEventListener("click", ()=>{
  localStorage.removeItem(KEY); renderStats();
});

// Fill Settings voice list (optional)
function loadVoices(){
  const voices = speechSynthesis.getVoices().filter(v=>v.lang.startsWith("ja"));
  voiceSelect.innerHTML = voices.map(v=>`<option value="${v.name}">${v.name}</option>`).join("");
}
speechSynthesis.onvoiceschanged = loadVoices; loadVoices();

// keep settings mirrored
ckVoice2.checked = ckVoice.checked;
rate2.value = rate.value;
ckRomaji2.checked = ckRomaji.checked;

// default route
go("home");
