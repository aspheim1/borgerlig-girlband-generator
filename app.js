"use strict";

const suggestions = [
  "atomkraft",
  "skattelettelser",
  "EU",
  "iværksætteri",
  "ytringsfrihed",
  "forsvar",
  "integration",
  "klima",
];

const values = ["frihed", "tryghed", "ansvar", "fællesskab", "muligheder"];
const people = ["mennesker", "familier", "unge", "den enkelte", "dem, der ikke råber højest"];
const endings = [
  "Det synes jeg, vi skal tage alvorligt.",
  "Det er i hvert fald den samtale, vi skal turde have.",
  "Det kalder på nysgerrighed, ikke færdige svar.",
  "Og det er måske i virkeligheden hele pointen.",
];

const borgerligeTurns = [
  (x) => `Og hvis borgerligheden ikke kan tale om ${x} på en måde, kvinder kan mærke, så er det måske ikke kvinderne, der er problemet.`,
  (x) => `Her har borgerlige et særligt ansvar: ${cap(x)} skal ikke bare forklares til kvinder. Kvinder skal kunne se sig selv i det.`,
  (x) => `For spørgsmålet er ikke kun, om ${x} er borgerligt. Spørgsmålet er, om borgerlighed er noget, kvinder oplever som deres.`,
  (x) => `Det er dér, den borgerlige samtale om ${x} taber kvinderne: Den taler om dem, men ikke altid med dem.`,
  (x) => `Borgerlige har været gode til at have ret om ${x}. Vi har været mindre gode til at få kvinder til at føle, at de også har ret til at være med.`,
  (x) => `Hvis flere kvinder skal vælge borgerligt, skal ${x} ikke bare give mening i hovedet. Det skal også give mening i livet.`,
  (x) => `Måske er ${x} netop stedet, hvor borgerlig politik skal blive bedre til kvinder uden at blive mindre borgerlig.`,
  (x) => `For kvinder efterspørger ikke nødvendigvis mindre borgerlighed i ${x}. De efterspørger en borgerlighed, der i højere grad efterspørger dem.`,
  (x) => `Den borgerlige udfordring er derfor ikke bare at få kvinder med på ${x}, men at få ${x} med dér, hvor kvinderne allerede er.`,
  (x) => `Og det er måske her, borgerlige skal lytte mere til kvinder: Ikke for at opgive ${x}, men for at forstå, hvad ${x} egentlig betyder.`,
  (x) => `En moderne borgerlighed må kunne rumme både ${x} og kvinder — også de kvinder, der endnu ikke oplever, at ${x} rummer dem.`,
  (x) => `Derfor er ${x} også et kvindespørgsmål. Og kvindespørgsmålet er i høj grad et spørgsmål om borgerlighed.`,
];

const forms = [
  ({ x, level, pick }) =>
    `Debatten om ${x} bliver tit gjort til et valg: Enten er man for ${x}, eller også er man imod. Men sådan tror jeg ikke, ${pick(people)} oplever det. Man kan godt ønske mere ${x} og samtidig efterlyse mindre ${x}. ${level >= 4 ? `Det er ikke et enten-eller. Det er et både-og, der også skal kunne være et hverken-eller. ` : ""}${pick(endings)}`,

  ({ x, X, level, pick }) => {
    const chosen = shuffle(values, pick).slice(0, 3);
    return `${cap(chosen[0])} til ${x}. ${cap(chosen[1])} omkring ${x}. Og ${chosen[2]} for den ${x}, der følger med. Tre ting, som lyder forskellige, men som i virkeligheden er det samme: at ${x} skal være for alle — også dem, det ikke er for.${level >= 4 ? ` For ${X} er ikke kun ${x}. ${X} er også alt det rundt om ${x}.` : ""}`;
  },

  ({ x, X, level }) =>
    `${X} er nyt. Eller — nyt er måske ikke ordet. For ${x} har jo altid været der. Det nye er, at vi nu ser ${x} på en ny måde.${level >= 3 ? ` Ikke nødvendigvis nyere. Men mere ny.` : ""} Og det sker i høj grad over en bred kam.`,

  ({ x, level, pick }) =>
    `Når jeg taler med kvinder om ${x}, siger de ikke, at de mangler ${x}. De siger, at ${x} mangler dem. Det er en lille sproglig forskel, men en meget stor forskel i virkeligheden.${level >= 4 ? ` Vi skal ikke bare lytte til ordene. Vi skal også høre det, der bliver sagt.` : ""} ${pick(endings)}`,

  ({ x, level }) =>
    `Man kan se ${x} oppefra: systemer, rammer, strukturer. Og man kan se ${x} nedefra: hverdagen, familien, det levede liv. Vi har været gode til det første. Nu skal vi i højere grad være bedre til begge dele.${level >= 5 ? ` For hvis ${x} kun ses fra én side, er det kun den anden side, man ikke ser.` : ""}`,

  ({ x, level, pick }) =>
    `Hvad er ${x} egentlig? Er det en politik? En følelse? Noget, der sker over en bred kam? Svaret er ja. Men især er ${x} noget, vi endnu ikke har et sprog for.${level >= 4 ? ` Og uden et sprog bliver samtalen hurtigt ordløs.` : ""} ${pick(endings)}`,

  ({ x, level }) =>
    `Vi skal ikke beslutte ${x}, før vi har haft samtalen om ${x}. Og vi kan ikke have samtalen, før vi ved, hvilken ${x} vi taler om. Det kræver, at vi kommer i gang nu.${level >= 4 ? ` Ikke med løsningen, men med processen frem mod at finde ud af, hvad processen skal løse.` : ""}`,

  ({ x, level, pick }) =>
    `Bag hver ${x} står et menneske. Og bag hvert menneske står en virkelighed, som ikke altid kan stå alene. Derfor skal ${x} møde ${pick(people)} dér, hvor ${x} er.${level >= 4 ? ` Det handler ikke om systemer. Det handler om de mennesker, systemerne handler om.` : ""}`,

  ({ x, level }) =>
    `Før var ${x} noget, man gjorde. Nu er ${x} noget, man er. I fremtiden bliver ${x} måske noget, vi er sammen.${level >= 3 ? ` Det er en udvikling, der både går hurtigt og har været længe undervejs.` : ""} Og det tror jeg vil appellere til flere kvinder.`,

  ({ x, level, pick }) =>
    `Jeg er grundlæggende optimistisk på ${x}s vegne. Men jeg er også bekymret. Ikke for ${x} som sådan — mere for alt det ved ${x}, der gør, at ${x} risikerer ikke at blive den ${x}, vi gerne vil have.${level >= 4 ? ` Det er en positiv bekymring. En bekymring, der tror på mulighederne.` : ""} ${pick(endings)}`,

  ({ x, level, pick }) => {
    const value = pick(values);
    return `For mig begynder ${x} tre steder: i ${value}, i fællesskabet og i den enkeltes mulighed for frit at vælge fællesskabet. Det er ikke ideologi. Det er pragmatik med værdier.${level >= 4 ? ` For værdier uden pragmatik er bare værdier, og pragmatik uden værdier er ikke vores værdier.` : ""}`;
  },

  ({ x, level }) =>
    `Vi skal have alle med: dem, der vil ${x}, dem, der ikke vil ${x}, og ikke mindst dem, der endnu ikke ved, om ${x} vil dem. Det gælder i høj grad kvinder.${level >= 4 ? ` For man er ikke med, bare fordi man ikke står udenfor. Man skal også kunne mærke, at man er inde.` : ""}`,

  ({ x, X, level }) =>
    `${X} er ikke en destination. Det er en bevægelse. Og en bevægelse bevæger kun noget, hvis den selv er i bevægelse. Ellers står vi stille, mens ${x} kører videre.${level >= 4 ? ` Det er derfor, stilstand nogle gange er den hurtigste vej baglæns.` : ""}`,

  ({ x, X, level }) =>
    `Tallene fortæller én historie om ${x}. Kvinder fortæller en anden. Begge historier er sande, men ingen af dem kan stå alene. Derfor har vi brug for et bredere talmateriale, der også kan mærkes.${level >= 4 ? ` Data er vigtige. Men data bliver først levende, når de opleves.` : ""}`,

  ({ x, X, level }) =>
    `${X} appellerer ikke til kvinder. Vi ser i høj grad ${x}. ${X} sker over en bred kam. ${X} sker i høj grad. ${X} er en ny ting.${level >= 4 ? ` Det er sådan en ny ting med ${x}.` : ""} ${X} er ikke noget for kvinder.`,
];

const levelNames = ["", "Nøgtern", "Spirende", "Flydende", "Visionær", "Mesterværk"];
const topicInput = document.querySelector("#topic");
const levelInput = document.querySelector("#level");
const levelName = document.querySelector("#level-name");
const resultElement = document.querySelector("#result");
const resultNumber = document.querySelector("#result-number");
const copyButton = document.querySelector("#copy");
const copyIcon = document.querySelector("#copy-icon");
const copyLabel = document.querySelector("#copy-label");

let formIndex = 0;
let version = 0;
let copiedTimer;

function cap(value) {
  return value.charAt(0).toLocaleUpperCase("da-DK") + value.slice(1);
}

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function hash(value) {
  return [...value].reduce((sum, char) => ((sum * 31) + char.charCodeAt(0)) >>> 0, 2166136261);
}

function shuffle(items, pick) {
  const remaining = [...items];
  const result = [];
  while (remaining.length) {
    const chosen = pick(remaining);
    result.push(chosen);
    remaining.splice(remaining.indexOf(chosen), 1);
  }
  return result;
}

function compose() {
  const x = topicInput.value.trim().replace(/[.!?]+$/, "") || "politik";
  const X = cap(x);
  const level = Number(levelInput.value);
  const random = seededRandom(hash(`${x}-${formIndex}-${version}-${level}`));
  const pick = (items) => items[Math.floor(random() * items.length)];
  const base = forms[formIndex]({ x, X, level, pick });
  return `${base} ${pick(borgerligeTurns)(x)}`;
}

function render() {
  const name = levelNames[Number(levelInput.value)];
  levelName.textContent = name;
  levelInput.setAttribute("aria-valuetext", name);
  resultNumber.textContent = `Udtalelse / ${String(version + 1).padStart(3, "0")}`;
  resultElement.textContent = `“${compose()}”`;
}

function regenerate() {
  let next = Math.floor(Math.random() * (forms.length - 1));
  if (next >= formIndex) next += 1;
  formIndex = next;
  version += 1;
  render();
}

async function copyText() {
  const text = resultElement.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }

  clearTimeout(copiedTimer);
  copyIcon.textContent = "✓";
  copyLabel.textContent = "Kopieret";
  copiedTimer = window.setTimeout(() => {
    copyIcon.textContent = "□";
    copyLabel.textContent = "Kopiér værket";
  }, 1400);
}

for (const suggestion of suggestions) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = suggestion;
  button.addEventListener("click", () => {
    topicInput.value = suggestion;
    regenerate();
  });
  document.querySelector("#suggestions").append(button);
}

topicInput.addEventListener("input", render);
topicInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") regenerate();
});
levelInput.addEventListener("input", render);
document.querySelector("#generate-top").addEventListener("click", regenerate);
document.querySelector("#generate-again").addEventListener("click", regenerate);
copyButton.addEventListener("click", copyText);

render();
