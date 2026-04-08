const works = [
  {
    obra: "El conde Lucanor, Exemplo XXXV",
    autor: "Don Juan Manuel",
    epoca: "Edad Media",
    genero: "Narrativa",
    subgenero: "Prosa didáctica",
    temas: ["relaciones de poder", "literatura autoconsciente"]
  },
  {
    obra: "Romance del rey moro que perdió Alhama",
    autor: "Anónimo",
    epoca: "Edad Media",
    genero: "Poesía",
    subgenero: "Romance",
    temas: ["asimilación y marginación"]
  },
  {
    obra: "Segunda carta de relación",
    autor: "Hernán Cortés",
    epoca: "Renacimiento / Conquista",
    genero: "Narrativa",
    subgenero: "Narrativa epistolar",
    temas: ["sociedades en contacto", "asimilación y marginación", "imperialismo"]
  },
  {
    obra: "Visión de los vencidos, Los presagios según los informantes de Sahagún",
    autor: "Miguel León-Portilla",
    epoca: "Renacimiento / Conquista",
    genero: "Narrativa",
    subgenero: "Crónica",
    temas: ["espiritualidad y religión", "imperialismo", "asimilación y marginación"]
  },
  {
    obra: "Visión de los vencidos, Historia de Tlaxcala",
    autor: "Miguel León-Portilla",
    epoca: "Renacimiento / Conquista",
    genero: "Narrativa",
    subgenero: "Crónica",
    temas: ["espiritualidad y religión", "imperialismo", "asimilación y marginación"]
  },
  {
    obra: "Visión de los vencidos, Se ha perdido el pueblo mexica",
    autor: "Miguel León-Portilla",
    epoca: "Renacimiento / Conquista",
    genero: "Poesía",
    subgenero: "Poesía lírica",
    temas: ["sociedades en contacto", "imperialismo"]
  },
  {
    obra: "Lazarillo de Tormes",
    autor: "Anónimo",
    epoca: "Renacimiento",
    genero: "Narrativa",
    subgenero: "Novela picaresca",
    temas: [
      "individuo y comunidad",
      "asimilación y marginación",
      "divisiones socioeconómicas",
      "relaciones familiares",
      "individuo y entorno"
    ]
  },
  {
    obra: "Soneto XXIII, En tanto que de rosa y azucena",
    autor: "Garcilaso de la Vega",
    epoca: "Renacimiento",
    genero: "Poesía",
    subgenero: "Soneto",
    temas: ["tiempo y espacio", "paso del tiempo", "carpe diem"]
  },
  {
    obra: "Soneto CLXVI, Mientras por competir con tu cabello",
    autor: "Luis de Góngora",
    epoca: "Barroco",
    genero: "Poesía",
    subgenero: "Soneto",
    temas: ["tiempo y espacio", "paso del tiempo", "carpe diem", "memento mori"]
  },
  {
    obra: "Salmo XVII, Miré los muros de la patria mía",
    autor: "Quevedo",
    epoca: "Barroco",
    genero: "Poesía",
    subgenero: "Soneto",
    temas: ["inestabilidad", "descomposición", "paso del tiempo", "memento mori"]
  },
  {
    obra: "Sátira filosófica, Hombres necios que acusáis",
    autor: "Sor Juana Inés de la Cruz",
    epoca: "Barroco",
    genero: "Poesía",
    subgenero: "Redondilla",
    temas: ["machismo", "relaciones sociales", "relaciones de poder", "sistema patriarcal"]
  },
  {
    obra: "El ingenioso hidalgo don Quijote de la Mancha",
    autor: "Cervantes",
    epoca: "Barroco",
    genero: "Narrativa",
    subgenero: "Novela",
    temas: [
      "dualidad del ser",
      "construcción de la realidad",
      "creación literaria",
      "intertextualidad",
      "individuo y entorno"
    ]
  },
  {
    obra: "El burlador de Sevilla y convidado de piedra",
    autor: "Tirso de Molina",
    epoca: "Barroco",
    genero: "Drama",
    subgenero: "Comedia Nueva del Siglo de Oro",
    temas: [
      "machismo",
      "construcción del género",
      "relaciones sociales",
      "carpe diem",
      "memento mori",
      "relaciones de poder"
    ]
  }
];

const cardsContainer = document.getElementById("cards");
const searchInput = document.getElementById("search");
const epocaFilter = document.getElementById("epocaFilter");
const countText = document.getElementById("count");

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

let correct = 0;
let total = 0;
let currentAnswer = "";

function uniqueValues(arr) {
  return [...new Set(arr)];
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function loadEpocas() {
  const epocas = uniqueValues(works.map(w => w.epoca)).sort();
  epocas.forEach(epoca => {
    const option = document.createElement("option");
    option.value = epoca;
    option.textContent = epoca;
    epocaFilter.appendChild(option);
  });
}

function renderCards() {
  const query = searchInput.value.toLowerCase().trim();
  const selectedEpoca = epocaFilter.value;

  const filtered = works.filter(w => {
    const text = `${w.obra} ${w.autor} ${w.epoca}`.toLowerCase();
    const matchesSearch = text.includes(query);
    const matchesEpoca = selectedEpoca === "" || w.epoca === selectedEpoca;
    return matchesSearch && matchesEpoca;
  });

  countText.textContent = `Mostrando ${filtered.length} de ${works.length} obras`;

  cardsContainer.innerHTML = filtered.map(w => `
    <div class="card">
      <h3>${w.obra}</h3>
      <p><strong>Autor:</strong> ${w.autor}</p>
      <p><strong>Época:</strong> ${w.epoca}</p>
      <p><strong>Género:</strong> ${w.genero}</p>
      <p><strong>Subgénero:</strong> ${w.subgenero}</p>
      <div class="tags">
        ${w.temas.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

function newQuestion() {
  resultEl.textContent = "";

  const item = works[Math.floor(Math.random() * works.length)];
  const askType = Math.random() > 0.5 ? "autor" : "epoca";

  let options = [];

  if (askType === "autor") {
    questionEl.textContent = `¿Quién escribió "${item.obra}"?`;
    currentAnswer = item.autor;

    const wrong = uniqueValues(
      shuffle(works.filter(w => w.autor !== item.autor).map(w => w.autor))
    ).slice(0, 3);

    options = shuffle([item.autor, ...wrong]);
  } else {
    questionEl.textContent = `¿A qué época pertenece "${item.obra}"?`;
    currentAnswer = item.epoca;

    const wrong = uniqueValues(
      shuffle(works.filter(w => w.epoca !== item.epoca).map(w => w.epoca))
    ).slice(0, 3);

    options = shuffle([item.epoca, ...wrong]);
  }

  optionsEl.innerHTML = "";

  options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.addEventListener("click", () => checkAnswer(option));
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  total++;

  if (selected === currentAnswer) {
    correct++;
    resultEl.textContent = "Correcto";
    resultEl.style.color = "#22c55e";
  } else {
    resultEl.textContent = `Incorrecto, la respuesta era: ${currentAnswer}`;
    resultEl.style.color = "#ef4444";
  }

  scoreEl.textContent = `Puntaje: ${correct} / ${total}`;
}

searchInput.addEventListener("input", renderCards);
epocaFilter.addEventListener("change", renderCards);
nextBtn.addEventListener("click", newQuestion);

loadEpocas();
renderCards();
newQuestion();