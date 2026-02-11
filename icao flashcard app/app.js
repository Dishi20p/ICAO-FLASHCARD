// ===============================
// 1. ICAO AIRPORT DATA (EDIT THIS)
// ===============================
const airports = {
  VAAH: "Ahmedabad",
  VABB: "Mumbai",
  VABO: "Vadodara",
  VABP: "Bhopal",
  VABV: "Bhavnagar",
  VABJ: "Bhuj",
  VABM: "Belgaum",
  VABU: "Bhavnagar",
  VADN: "Diu",
  VAGO: "Goa Dabolim",
  VAGN: "Guna",
  VAID: "Indore",
  VAJB: "Jabalpur",
  VAJM: "Jamnagar",
  VAKE: "Kandla",
  VAKJ: "Khajuraho",
  VAKP: "Kolhapur",
  VAKS: "Keshod",
  VAKT: "Kota",
  VAKV: "Kandla",
  VALT: "Latur",
  VAMD: "Mundra",
  VAND: "Nanded",
  VANG: "Nagpur",
  VANP: "Nashik",
  VAOJ: "Jalgaon",
  VAPO: "Pune",
  VAPR: "Porbandar",
  VARK: "Rajkot",
  VASU: "Surat",
  VATR: "Ratnagiri",
  VAUD: "Udaipur",
  VAWL: "Wardha",
  VEAT: "Agartala",
  VEBD: "Bagdogra",
  VEBS: "Bhubaneswar",
  VECC: "Kolkata",
  VECO: "Cooch Behar",
  VEDE: "Deoghar",
  VEDB: "Dhanbad",
  VEDG: "Durgapur",
  VEGT: "Gaya",
  VEIM: "Imphal",
  VEJH: "Jharsuguda",
  VEJS: "Jamshedpur",
  VEJT: "Jorhat",
  VEKI: "Kailashahar",
  VEKG: "Khowai",
  VEKU: "Kumarghat",
  VELP: "Lengpui",
  VEMH: "Malda",
  VEMZ: "Muzaffarpur",
  VEPH: "Pakyong",
  VEPT: "Patna",
  VERP: "Raipur",
  VETZ: "Tezpur",
  VEZO: "Zero",
  VIAG: "Agra",
  VIBK: "Nal Bikaner",
  VIBR: "Bareilly",
  VIBY: "Gwalior",
  VIDN: "Dehradun",
  VIDP: "Delhi",
  VIGG: "Kangra Gaggal",
  VIGR: "Gorakhpur",
  VIHR: "Hisar",
  VIJN: "Jhansi",
  VIJP: "Jaipur",
  VIJO: "Jodhpur",
  VIKA: "Kanpur",
  VIKO: "Kota",
  VILD: "Ludhiana",
  VILH: "Leh",
  VILK: "Lucknow",
  VIPK: "Pantnagar",
  VIPT: "Pathankot",
  VIRB: "Raxaul",
  VISM: "Shimla",
  VISM: "Shimla Jubbarhatti",
  VIUD: "Udaipur Dabok",
  VOBG: "Bidar",
  VOBL: "Bengaluru",
  VOBZ: "Vijayawada",
  VOCB: "Coimbatore",
  VOCI: "Kochi",
  VOCL: "Calicut",
  VOCP: "Kadapa",
  VOHS: "Hyderabad",
  VOJV: "Jalgaon",
  VOKN: "Kannur",
  VOMD: "Madurai",
  VOML: "Mangalore",
  VOMM: "Chennai",
  VONS: "Neyveli",
  VOPB: "Port Blair",
  VOPN: "Pondicherry",
  VORY: "Rajahmundry",
  VOSM: "Salem",
  VOTJ: "Tanjore",
  VOTR: "Tiruchirappalli",
  VOTP: "Tirupati",
  VOTV: "Thiruvananthapuram",
  VOVZ: "Visakhapatnam",
  VOYK: "Yelahanka"
  // ➕ Add full Indian ICAO list here
};

// ===============================
// 2. STATE
// ===============================
let remainingCodes = [...Object.keys(airports)];
let currentCode = "";
let score = 0;

// ===============================
// 3. DOM
// ===============================
const questionEl = document.getElementById("question");
const answerInput = document.getElementById("answerInput");
const feedbackEl = document.getElementById("feedback");
const optionsEl = document.getElementById("options");
const progressEl = document.getElementById("progress");

// ===============================
// 4. UTILITIES
// ===============================
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function fuzzyMatch(userInput, correctAnswer) {
  const u = normalize(userInput);
  const c = normalize(correctAnswer);

  if (!u) return false;

  // Exact or contained match
  if (u === c || c.includes(u) || u.includes(c)) return true;

  // Word overlap (>= 50%)
  const uWords = u.split(" ");
  const cWords = c.split(" ");

  let matches = 0;
  uWords.forEach(word => {
    if (cWords.includes(word)) matches++;
  });

  return matches >= Math.ceil(cWords.length / 2);
}

// ===============================
// 5. NEXT QUESTION
// ===============================
function nextQuestion() {
  optionsEl.innerHTML = "";
  optionsEl.classList.add("hidden");
  feedbackEl.innerHTML = "";
  answerInput.value = "";

  if (remainingCodes.length === 0) {
    questionEl.textContent = "DONE";
    feedbackEl.innerHTML = `✔ Quiz completed<br>Score: ${score}`;
    progressEl.textContent = "";
    return;
  }

  const index = Math.floor(Math.random() * remainingCodes.length);
  currentCode = remainingCodes.splice(index, 1)[0];

  questionEl.textContent = currentCode;
  progressEl.textContent = `Remaining: ${remainingCodes.length + 1}`;
}

// ===============================
// 6. SUBMIT ANSWER (TYPED)
// ===============================
document.getElementById("submitBtn").addEventListener("click", () => {
  const userAnswer = answerInput.value;
  const correct = airports[currentCode];

  if (fuzzyMatch(userAnswer, correct)) {
    feedbackEl.innerHTML = "✅ Correct";
    score++;
  } else {
    feedbackEl.innerHTML = `❌ Wrong<br><span style="color:#94a3b8">Correct: ${correct}</span>`;
  }

  setTimeout(nextQuestion, 1200);
});

// ===============================
// 7. HINT (4 OPTIONS)
// ===============================
document.getElementById("hintBtn").addEventListener("click", () => {
  optionsEl.innerHTML = "";
  optionsEl.classList.remove("hidden");

  const correct = airports[currentCode];
  const allNames = Object.values(airports).filter(n => n !== correct);
  const distractors = shuffle(allNames).slice(0, 3);
  const choices = shuffle([correct, ...distractors]);

  choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;

    btn.onclick = () => {
      if (choice === correct) {
        feedbackEl.innerHTML = "✅ Correct";
        score++;
      } else {
        feedbackEl.innerHTML = `❌ Wrong<br><span style="color:#94a3b8">Correct: ${correct}</span>`;
      }
      setTimeout(nextQuestion, 1200);
    };

    optionsEl.appendChild(btn);
  });
});

// ===============================
// 8. START
// ===============================
nextQuestion();
