"use strict";

/* =========================================================
   QuizNova — Question Intelligence Bank
========================================================= */

function deepFreeze(value) {
  if (
    value &&
    typeof value === "object" &&
    !Object.isFrozen(value)
  ) {
    Object.freeze(value);

    Object.values(value).forEach((child) => {
      deepFreeze(child);
    });
  }

  return value;
}

/* =========================================================
   Category information
========================================================= */

window.QUIZNOVA_CATEGORIES = deepFreeze([
  {
    id: "general-knowledge",
    name: "General Knowledge",
    icon: "🧠"
  },
  {
    id: "science",
    name: "Science",
    icon: "🔬"
  },
  {
    id: "technology",
    name: "Technology",
    icon: "💻"
  },
  {
    id: "history",
    name: "History",
    icon: "🏛️"
  },
  {
    id: "geography",
    name: "Geography",
    icon: "🌍"
  },
  {
    id: "sports",
    name: "Sports",
    icon: "🏆"
  }
]);

/* =========================================================
   Questions
========================================================= */

window.QUIZNOVA_QUESTIONS = deepFreeze([
  /* =======================================================
     GENERAL KNOWLEDGE — EASY
  ======================================================= */

  {
    id: "gk-easy-01",
    category: "general-knowledge",
    difficulty: "easy",
    question: "Which colour is created by mixing red and blue?",
    options: [
      "Green",
      "Purple",
      "Orange",
      "Yellow"
    ],
    correctAnswer: 1,
    explanation:
      "Red and blue are primary colours that combine to create purple."
  },
  {
    id: "gk-easy-02",
    category: "general-knowledge",
    difficulty: "easy",
    question: "How many days are there in a leap year?",
    options: [
      "364",
      "365",
      "366",
      "367"
    ],
    correctAnswer: 2,
    explanation:
      "A leap year contains 366 days because February has an additional day."
  },
  {
    id: "gk-easy-03",
    category: "general-knowledge",
    difficulty: "easy",
    question: "Which instrument is used to measure temperature?",
    options: [
      "Thermometer",
      "Barometer",
      "Compass",
      "Speedometer"
    ],
    correctAnswer: 0,
    explanation:
      "A thermometer is used to measure temperature."
  },
  {
    id: "gk-easy-04",
    category: "general-knowledge",
    difficulty: "easy",
    question: "Which animal is commonly called the King of the Jungle?",
    options: [
      "Tiger",
      "Elephant",
      "Lion",
      "Leopard"
    ],
    correctAnswer: 2,
    explanation:
      "The lion is traditionally known as the King of the Jungle."
  },
  {
    id: "gk-easy-05",
    category: "general-knowledge",
    difficulty: "easy",
    question: "How many letters are there in the English alphabet?",
    options: [
      "24",
      "25",
      "26",
      "27"
    ],
    correctAnswer: 2,
    explanation:
      "The modern English alphabet contains 26 letters."
  },

  /* =======================================================
     GENERAL KNOWLEDGE — MEDIUM
  ======================================================= */

  {
    id: "gk-medium-01",
    category: "general-knowledge",
    difficulty: "medium",
    question: "Which organisation awards the Nobel Prizes?",
    options: [
      "United Nations",
      "Nobel Foundation",
      "World Bank",
      "European Union"
    ],
    correctAnswer: 1,
    explanation:
      "The Nobel Foundation manages the finances and administration of the Nobel Prizes."
  },
  {
    id: "gk-medium-02",
    category: "general-knowledge",
    difficulty: "medium",
    question: "Which language has the greatest number of native speakers?",
    options: [
      "English",
      "Spanish",
      "Mandarin Chinese",
      "French"
    ],
    correctAnswer: 2,
    explanation:
      "Mandarin Chinese has the greatest number of native speakers."
  },
  {
    id: "gk-medium-03",
    category: "general-knowledge",
    difficulty: "medium",
    question: "Which metal is liquid at ordinary room temperature?",
    options: [
      "Mercury",
      "Aluminium",
      "Iron",
      "Copper"
    ],
    correctAnswer: 0,
    explanation:
      "Mercury remains liquid at ordinary room temperature."
  },
  {
    id: "gk-medium-04",
    category: "general-knowledge",
    difficulty: "medium",
    question: "Which country gifted the Statue of Liberty to the United States?",
    options: [
      "Italy",
      "France",
      "Spain",
      "Canada"
    ],
    correctAnswer: 1,
    explanation:
      "France gifted the Statue of Liberty to the United States."
  },
  {
    id: "gk-medium-05",
    category: "general-knowledge",
    difficulty: "medium",
    question: "What is the Roman numeral for 50?",
    options: [
      "C",
      "L",
      "D",
      "X"
    ],
    correctAnswer: 1,
    explanation:
      "The Roman numeral L represents the number 50."
  },

  /* =======================================================
     GENERAL KNOWLEDGE — HARD
  ======================================================= */

  {
    id: "gk-hard-01",
    category: "general-knowledge",
    difficulty: "hard",
    question: "What is the study of flags called?",
    options: [
      "Numismatics",
      "Vexillology",
      "Philately",
      "Cartography"
    ],
    correctAnswer: 1,
    explanation:
      "Vexillology is the study of flags, including their history and symbolism."
  },
  {
    id: "gk-hard-02",
    category: "general-knowledge",
    difficulty: "hard",
    question: "Which chess piece can jump over other pieces?",
    options: [
      "Bishop",
      "Rook",
      "Knight",
      "Queen"
    ],
    correctAnswer: 2,
    explanation:
      "The knight is the only standard chess piece that can jump over other pieces."
  },
  {
    id: "gk-hard-03",
    category: "general-knowledge",
    difficulty: "hard",
    question: "Which branch of knowledge studies the origin of words?",
    options: [
      "Etymology",
      "Syntax",
      "Phonetics",
      "Semantics"
    ],
    correctAnswer: 0,
    explanation:
      "Etymology studies the historical origin and development of words."
  },
  {
    id: "gk-hard-04",
    category: "general-knowledge",
    difficulty: "hard",
    question: "Which number is represented by the Roman numeral CM?",
    options: [
      "400",
      "600",
      "900",
      "1100"
    ],
    correctAnswer: 2,
    explanation:
      "CM means 1000 minus 100, which equals 900."
  },
  {
    id: "gk-hard-05",
    category: "general-knowledge",
    difficulty: "hard",
    question: "Which literary term describes a comparison using 'like' or 'as'?",
    options: [
      "Metaphor",
      "Simile",
      "Irony",
      "Alliteration"
    ],
    correctAnswer: 1,
    explanation:
      "A simile compares two things using words such as 'like' or 'as'."
  },

  /* =======================================================
     SCIENCE — EASY
  ======================================================= */

  {
    id: "science-easy-01",
    category: "science",
    difficulty: "easy",
    question: "Which planet is known as the Red Planet?",
    options: [
      "Venus",
      "Mars",
      "Jupiter",
      "Mercury"
    ],
    correctAnswer: 1,
    explanation:
      "Mars appears reddish because its surface contains iron oxide."
  },
  {
    id: "science-easy-02",
    category: "science",
    difficulty: "easy",
    question: "Which gas do humans need for respiration?",
    options: [
      "Oxygen",
      "Helium",
      "Hydrogen",
      "Neon"
    ],
    correctAnswer: 0,
    explanation:
      "Humans use oxygen during cellular respiration."
  },
  {
    id: "science-easy-03",
    category: "science",
    difficulty: "easy",
    question: "What is H2O commonly called?",
    options: [
      "Salt",
      "Water",
      "Oxygen",
      "Hydrogen"
    ],
    correctAnswer: 1,
    explanation:
      "H2O is the chemical formula for water."
  },
  {
    id: "science-easy-04",
    category: "science",
    difficulty: "easy",
    question: "Which organ pumps blood through the human body?",
    options: [
      "Lungs",
      "Brain",
      "Heart",
      "Liver"
    ],
    correctAnswer: 2,
    explanation:
      "The heart pumps blood throughout the circulatory system."
  },
  {
    id: "science-easy-05",
    category: "science",
    difficulty: "easy",
    question: "What force pulls objects toward Earth?",
    options: [
      "Magnetism",
      "Gravity",
      "Friction",
      "Electricity"
    ],
    correctAnswer: 1,
    explanation:
      "Gravity attracts objects toward Earth's centre."
  },

  /* =======================================================
     SCIENCE — MEDIUM
  ======================================================= */

  {
    id: "science-medium-01",
    category: "science",
    difficulty: "medium",
    question: "Which part of a plant mainly performs photosynthesis?",
    options: [
      "Roots",
      "Flowers",
      "Leaves",
      "Seeds"
    ],
    correctAnswer: 2,
    explanation:
      "Leaves contain chloroplasts that absorb light for photosynthesis."
  },
  {
    id: "science-medium-02",
    category: "science",
    difficulty: "medium",
    question: "What is the basic unit of life?",
    options: [
      "Atom",
      "Cell",
      "Tissue",
      "Organ"
    ],
    correctAnswer: 1,
    explanation:
      "The cell is the smallest structural and functional unit of life."
  },
  {
    id: "science-medium-03",
    category: "science",
    difficulty: "medium",
    question: "What is the approximate speed of light in a vacuum?",
    options: [
      "300 kilometres per second",
      "3,000 kilometres per second",
      "30,000 kilometres per second",
      "300,000 kilometres per second"
    ],
    correctAnswer: 3,
    explanation:
      "Light travels at approximately 300,000 kilometres per second in a vacuum."
  },
  {
    id: "science-medium-04",
    category: "science",
    difficulty: "medium",
    question: "Which blood cells primarily fight infections?",
    options: [
      "Red blood cells",
      "White blood cells",
      "Platelets",
      "Plasma cells"
    ],
    correctAnswer: 1,
    explanation:
      "White blood cells form an important part of the immune system."
  },
  {
    id: "science-medium-05",
    category: "science",
    difficulty: "medium",
    question: "Which element has the chemical symbol Na?",
    options: [
      "Nitrogen",
      "Neon",
      "Sodium",
      "Nickel"
    ],
    correctAnswer: 2,
    explanation:
      "Na is the chemical symbol for sodium."
  },

  /* =======================================================
     SCIENCE — HARD
  ======================================================= */

  {
    id: "science-hard-01",
    category: "science",
    difficulty: "hard",
    question: "Which particle carries a negative electric charge?",
    options: [
      "Proton",
      "Neutron",
      "Electron",
      "Photon"
    ],
    correctAnswer: 2,
    explanation:
      "Electrons carry a negative electric charge."
  },
  {
    id: "science-hard-02",
    category: "science",
    difficulty: "hard",
    question: "Which law states that pressure and volume are inversely proportional at constant temperature?",
    options: [
      "Charles's law",
      "Boyle's law",
      "Ohm's law",
      "Hooke's law"
    ],
    correctAnswer: 1,
    explanation:
      "Boyle's law states that pressure increases when volume decreases at constant temperature."
  },
  {
    id: "science-hard-03",
    category: "science",
    difficulty: "hard",
    question: "What is the most abundant element in the universe?",
    options: [
      "Oxygen",
      "Carbon",
      "Helium",
      "Hydrogen"
    ],
    correctAnswer: 3,
    explanation:
      "Hydrogen is the most abundant element in the observable universe."
  },
  {
    id: "science-hard-04",
    category: "science",
    difficulty: "hard",
    question: "Which organelle is often called the powerhouse of the cell?",
    options: [
      "Ribosome",
      "Mitochondrion",
      "Nucleus",
      "Golgi apparatus"
    ],
    correctAnswer: 1,
    explanation:
      "Mitochondria generate much of the cell's usable energy through cellular respiration."
  },
  {
    id: "science-hard-05",
    category: "science",
    difficulty: "hard",
    question: "Which scale measures the hardness of minerals?",
    options: [
      "Richter scale",
      "Mohs scale",
      "Kelvin scale",
      "Beaufort scale"
    ],
    correctAnswer: 1,
    explanation:
      "The Mohs scale ranks minerals according to scratch resistance."
  },

  /* =======================================================
     TECHNOLOGY — EASY
  ======================================================= */

  {
    id: "technology-easy-01",
    category: "technology",
    difficulty: "easy",
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Utility",
      "Central Program User",
      "Core Processing Utility"
    ],
    correctAnswer: 0,
    explanation:
      "CPU stands for Central Processing Unit."
  },
  {
    id: "technology-easy-02",
    category: "technology",
    difficulty: "easy",
    question: "Which language is primarily used to structure web pages?",
    options: [
      "HTML",
      "Python",
      "SQL",
      "Java"
    ],
    correctAnswer: 0,
    explanation:
      "HTML provides the structure and semantic content of web pages."
  },
  {
    id: "technology-easy-03",
    category: "technology",
    difficulty: "easy",
    question: "Which device is commonly used to move a pointer on a desktop computer?",
    options: [
      "Printer",
      "Scanner",
      "Mouse",
      "Router"
    ],
    correctAnswer: 2,
    explanation:
      "A mouse is a pointing device used to control the on-screen cursor."
  },
  {
    id: "technology-easy-04",
    category: "technology",
    difficulty: "easy",
    question: "What does Wi-Fi allow a device to do?",
    options: [
      "Print documents only",
      "Connect wirelessly to a network",
      "Increase battery size",
      "Repair damaged files"
    ],
    correctAnswer: 1,
    explanation:
      "Wi-Fi allows compatible devices to connect wirelessly to a network."
  },
  {
    id: "technology-easy-05",
    category: "technology",
    difficulty: "easy",
    question: "Which file extension is commonly used for JavaScript files?",
    options: [
      ".html",
      ".css",
      ".js",
      ".sql"
    ],
    correctAnswer: 2,
    explanation:
      "JavaScript source files commonly use the .js extension."
  },

  /* =======================================================
     TECHNOLOGY — MEDIUM
  ======================================================= */

  {
    id: "technology-medium-01",
    category: "technology",
    difficulty: "medium",
    question: "What does URL stand for?",
    options: [
      "Universal Resource Link",
      "Uniform Resource Locator",
      "User Routing Language",
      "Unified Reference Location"
    ],
    correctAnswer: 1,
    explanation:
      "URL stands for Uniform Resource Locator."
  },
  {
    id: "technology-medium-02",
    category: "technology",
    difficulty: "medium",
    question: "Which CSS layout system is designed for two-dimensional layouts?",
    options: [
      "Float",
      "Grid",
      "Inline",
      "Position"
    ],
    correctAnswer: 1,
    explanation:
      "CSS Grid is designed to control both rows and columns."
  },
  {
    id: "technology-medium-03",
    category: "technology",
    difficulty: "medium",
    question: "Which protocol is used for securely browsing websites?",
    options: [
      "FTP",
      "HTTP",
      "HTTPS",
      "SMTP"
    ],
    correctAnswer: 2,
    explanation:
      "HTTPS encrypts communication between the browser and the website."
  },
  {
    id: "technology-medium-04",
    category: "technology",
    difficulty: "medium",
    question: "Which database language is used to query relational databases?",
    options: [
      "CSS",
      "SQL",
      "XML",
      "Bash"
    ],
    correctAnswer: 1,
    explanation:
      "SQL is used to query and manage relational databases."
  },
  {
    id: "technology-medium-05",
    category: "technology",
    difficulty: "medium",
    question: "What is the main purpose of Git?",
    options: [
      "Image editing",
      "Version control",
      "Video streaming",
      "Database hosting"
    ],
    correctAnswer: 1,
    explanation:
      "Git records and manages changes made to files in a project."
  },

  /* =======================================================
     TECHNOLOGY — HARD
  ======================================================= */

  {
    id: "technology-hard-01",
    category: "technology",
    difficulty: "hard",
    question: "Which data structure follows the Last In, First Out principle?",
    options: [
      "Queue",
      "Stack",
      "Graph",
      "Tree"
    ],
    correctAnswer: 1,
    explanation:
      "A stack removes the most recently added item first."
  },
  {
    id: "technology-hard-02",
    category: "technology",
    difficulty: "hard",
    question: "What is the time complexity of binary search on a sorted array?",
    options: [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n²)"
    ],
    correctAnswer: 1,
    explanation:
      "Binary search halves the search space during each comparison, producing O(log n) complexity."
  },
  {
    id: "technology-hard-03",
    category: "technology",
    difficulty: "hard",
    question: "Which HTTP status code normally means 'Not Found'?",
    options: [
      "200",
      "301",
      "404",
      "500"
    ],
    correctAnswer: 2,
    explanation:
      "HTTP status code 404 indicates that the requested resource was not found."
  },
  {
    id: "technology-hard-04",
    category: "technology",
    difficulty: "hard",
    question: "Which operating-system component manages communication between hardware and software?",
    options: [
      "Kernel",
      "Compiler",
      "Browser",
      "Spreadsheet"
    ],
    correctAnswer: 0,
    explanation:
      "The kernel manages hardware resources and core operating-system operations."
  },
  {
    id: "technology-hard-05",
    category: "technology",
    difficulty: "hard",
    question: "Which normal form removes partial dependency in a relational database?",
    options: [
      "First Normal Form",
      "Second Normal Form",
      "Third Normal Form",
      "Boyce-Codd Normal Form"
    ],
    correctAnswer: 1,
    explanation:
      "Second Normal Form removes partial dependencies on a composite key."
  },

  /* =======================================================
     HISTORY — EASY
  ======================================================= */

  {
    id: "history-easy-01",
    category: "history",
    difficulty: "easy",
    question: "Who was the first President of the United States?",
    options: [
      "Abraham Lincoln",
      "George Washington",
      "Thomas Jefferson",
      "John Adams"
    ],
    correctAnswer: 1,
    explanation:
      "George Washington served as the first President of the United States."
  },
  {
    id: "history-easy-02",
    category: "history",
    difficulty: "easy",
    question: "Which ancient civilisation built the pyramids of Giza?",
    options: [
      "Romans",
      "Greeks",
      "Egyptians",
      "Vikings"
    ],
    correctAnswer: 2,
    explanation:
      "The pyramids of Giza were constructed in ancient Egypt."
  },
  {
    id: "history-easy-03",
    category: "history",
    difficulty: "easy",
    question: "In which country did the Renaissance begin?",
    options: [
      "France",
      "Italy",
      "Germany",
      "England"
    ],
    correctAnswer: 1,
    explanation:
      "The Renaissance began in Italian city-states before spreading through Europe."
  },
  {
    id: "history-easy-04",
    category: "history",
    difficulty: "easy",
    question: "Which Indian leader is widely known as the Father of the Nation?",
    options: [
      "Jawaharlal Nehru",
      "Mahatma Gandhi",
      "Sardar Patel",
      "Subhas Chandra Bose"
    ],
    correctAnswer: 1,
    explanation:
      "Mahatma Gandhi is widely honoured in India as the Father of the Nation."
  },
  {
    id: "history-easy-05",
    category: "history",
    difficulty: "easy",
    question: "Which wall divided Berlin during the Cold War?",
    options: [
      "Great Wall",
      "Berlin Wall",
      "Hadrian's Wall",
      "Western Wall"
    ],
    correctAnswer: 1,
    explanation:
      "The Berlin Wall divided East and West Berlin until 1989."
  },

  /* =======================================================
     HISTORY — MEDIUM
  ======================================================= */

  {
    id: "history-medium-01",
    category: "history",
    difficulty: "medium",
    question: "Which empire was ruled by Emperor Ashoka?",
    options: [
      "Gupta Empire",
      "Maurya Empire",
      "Mughal Empire",
      "Roman Empire"
    ],
    correctAnswer: 1,
    explanation:
      "Ashoka was one of the most influential rulers of the Maurya Empire."
  },
  {
    id: "history-medium-02",
    category: "history",
    difficulty: "medium",
    question: "In which year did India become independent?",
    options: [
      "1945",
      "1946",
      "1947",
      "1950"
    ],
    correctAnswer: 2,
    explanation:
      "India became independent on 15 August 1947."
  },
  {
    id: "history-medium-03",
    category: "history",
    difficulty: "medium",
    question: "Which event began in France in 1789?",
    options: [
      "Industrial Revolution",
      "French Revolution",
      "Russian Revolution",
      "American Civil War"
    ],
    correctAnswer: 1,
    explanation:
      "The French Revolution began in 1789."
  },
  {
    id: "history-medium-04",
    category: "history",
    difficulty: "medium",
    question: "Who wrote the Arthashastra?",
    options: [
      "Kalidasa",
      "Chanakya",
      "Tulsidas",
      "Aryabhata"
    ],
    correctAnswer: 1,
    explanation:
      "The Arthashastra is traditionally attributed to Chanakya, also known as Kautilya."
  },
  {
    id: "history-medium-05",
    category: "history",
    difficulty: "medium",
    question: "Which civilisation developed between the Tigris and Euphrates rivers?",
    options: [
      "Mesopotamian civilisation",
      "Indus Valley civilisation",
      "Mayan civilisation",
      "Chinese civilisation"
    ],
    correctAnswer: 0,
    explanation:
      "Ancient Mesopotamia developed in the region between the Tigris and Euphrates rivers."
  },

  /* =======================================================
     HISTORY — HARD
  ======================================================= */

  {
    id: "history-hard-01",
    category: "history",
    difficulty: "hard",
    question: "Which treaty formally ended World War I between Germany and the Allied powers?",
    options: [
      "Treaty of Paris",
      "Treaty of Versailles",
      "Treaty of Vienna",
      "Treaty of Rome"
    ],
    correctAnswer: 1,
    explanation:
      "The Treaty of Versailles formally ended the state of war between Germany and the Allied powers."
  },
  {
    id: "history-hard-02",
    category: "history",
    difficulty: "hard",
    question: "Which dynasty built much of the Khajuraho temple complex?",
    options: [
      "Chandelas",
      "Cholas",
      "Mauryas",
      "Palas"
    ],
    correctAnswer: 0,
    explanation:
      "The Chandela rulers constructed most of the Khajuraho temples."
  },
  {
    id: "history-hard-03",
    category: "history",
    difficulty: "hard",
    question: "The Magna Carta was originally issued in which year?",
    options: [
      "1066",
      "1215",
      "1492",
      "1648"
    ],
    correctAnswer: 1,
    explanation:
      "The Magna Carta was issued in England in 1215."
  },
  {
    id: "history-hard-04",
    category: "history",
    difficulty: "hard",
    question: "Which battle established British political dominance in Bengal?",
    options: [
      "Battle of Panipat",
      "Battle of Plassey",
      "Battle of Haldighati",
      "Battle of Talikota"
    ],
    correctAnswer: 1,
    explanation:
      "The Battle of Plassey in 1757 strengthened British political control in Bengal."
  },
  {
    id: "history-hard-05",
    category: "history",
    difficulty: "hard",
    question: "Which ancient historian is often called the Father of History?",
    options: [
      "Socrates",
      "Herodotus",
      "Plato",
      "Homer"
    ],
    correctAnswer: 1,
    explanation:
      "Herodotus is frequently called the Father of History."
  },

  /* =======================================================
     GEOGRAPHY — EASY
  ======================================================= */

  {
    id: "geography-easy-01",
    category: "geography",
    difficulty: "easy",
    question: "Which is the largest ocean on Earth?",
    options: [
      "Atlantic Ocean",
      "Indian Ocean",
      "Pacific Ocean",
      "Arctic Ocean"
    ],
    correctAnswer: 2,
    explanation:
      "The Pacific Ocean is the largest ocean on Earth."
  },
  {
    id: "geography-easy-02",
    category: "geography",
    difficulty: "easy",
    question: "What is the capital of India?",
    options: [
      "Mumbai",
      "New Delhi",
      "Kolkata",
      "Chennai"
    ],
    correctAnswer: 1,
    explanation:
      "New Delhi is the capital of India."
  },
  {
    id: "geography-easy-03",
    category: "geography",
    difficulty: "easy",
    question: "Which continent is the Sahara Desert located in?",
    options: [
      "Asia",
      "Africa",
      "Australia",
      "Europe"
    ],
    correctAnswer: 1,
    explanation:
      "The Sahara Desert is located across northern Africa."
  },
  {
    id: "geography-easy-04",
    category: "geography",
    difficulty: "easy",
    question: "Which is the highest mountain above sea level?",
    options: [
      "K2",
      "Mount Everest",
      "Kangchenjunga",
      "Makalu"
    ],
    correctAnswer: 1,
    explanation:
      "Mount Everest has the highest elevation above sea level."
  },
  {
    id: "geography-easy-05",
    category: "geography",
    difficulty: "easy",
    question: "Which imaginary line divides Earth into the Northern and Southern Hemispheres?",
    options: [
      "Prime Meridian",
      "Equator",
      "Tropic of Cancer",
      "International Date Line"
    ],
    correctAnswer: 1,
    explanation:
      "The Equator divides Earth into the Northern and Southern Hemispheres."
  },

  /* =======================================================
     GEOGRAPHY — MEDIUM
  ======================================================= */

  {
    id: "geography-medium-01",
    category: "geography",
    difficulty: "medium",
    question: "Which river flows through Egypt?",
    options: [
      "Amazon",
      "Danube",
      "Nile",
      "Yangtze"
    ],
    correctAnswer: 2,
    explanation:
      "The Nile River flows northward through Egypt."
  },
  {
    id: "geography-medium-02",
    category: "geography",
    difficulty: "medium",
    question: "Which country has the city of Istanbul?",
    options: [
      "Greece",
      "Türkiye",
      "Egypt",
      "Italy"
    ],
    correctAnswer: 1,
    explanation:
      "Istanbul is the largest city in Türkiye."
  },
  {
    id: "geography-medium-03",
    category: "geography",
    difficulty: "medium",
    question: "Which mountain range separates much of Europe from Asia?",
    options: [
      "Alps",
      "Andes",
      "Ural Mountains",
      "Rocky Mountains"
    ],
    correctAnswer: 2,
    explanation:
      "The Ural Mountains are commonly considered part of the boundary between Europe and Asia."
  },
  {
    id: "geography-medium-04",
    category: "geography",
    difficulty: "medium",
    question: "Which Indian state has the longest coastline?",
    options: [
      "Maharashtra",
      "Tamil Nadu",
      "Gujarat",
      "Kerala"
    ],
    correctAnswer: 2,
    explanation:
      "Gujarat has the longest coastline among Indian states."
  },
  {
    id: "geography-medium-05",
    category: "geography",
    difficulty: "medium",
    question: "Which country is shaped approximately like a boot?",
    options: [
      "Portugal",
      "Italy",
      "Norway",
      "Croatia"
    ],
    correctAnswer: 1,
    explanation:
      "Italy is commonly recognised by its boot-shaped peninsula."
  },

  /* =======================================================
     GEOGRAPHY — HARD
  ======================================================= */

  {
    id: "geography-hard-01",
    category: "geography",
    difficulty: "hard",
    question: "Which is the world's largest island that is not considered a continent?",
    options: [
      "Madagascar",
      "Greenland",
      "Borneo",
      "New Guinea"
    ],
    correctAnswer: 1,
    explanation:
      "Greenland is the world's largest island that is not classified as a continent."
  },
  {
    id: "geography-hard-02",
    category: "geography",
    difficulty: "hard",
    question: "Which strait separates Asia from North America?",
    options: [
      "Strait of Gibraltar",
      "Bering Strait",
      "Strait of Hormuz",
      "Malacca Strait"
    ],
    correctAnswer: 1,
    explanation:
      "The Bering Strait separates Russia in Asia from Alaska in North America."
  },
  {
    id: "geography-hard-03",
    category: "geography",
    difficulty: "hard",
    question: "What is the deepest known point in Earth's oceans?",
    options: [
      "Java Trench",
      "Puerto Rico Trench",
      "Challenger Deep",
      "Tonga Trench"
    ],
    correctAnswer: 2,
    explanation:
      "Challenger Deep in the Mariana Trench is the deepest known ocean point."
  },
  {
    id: "geography-hard-04",
    category: "geography",
    difficulty: "hard",
    question: "Which river passes through the greatest number of countries?",
    options: [
      "Nile",
      "Amazon",
      "Danube",
      "Mississippi"
    ],
    correctAnswer: 2,
    explanation:
      "The Danube flows through or forms borders with more countries than any other river."
  },
  {
    id: "geography-hard-05",
    category: "geography",
    difficulty: "hard",
    question: "Which plateau is often called the Roof of the World?",
    options: [
      "Deccan Plateau",
      "Tibetan Plateau",
      "Colorado Plateau",
      "Patagonian Plateau"
    ],
    correctAnswer: 1,
    explanation:
      "The Tibetan Plateau is often called the Roof of the World because of its great elevation."
  },

  /* =======================================================
     SPORTS — EASY
  ======================================================= */

  {
    id: "sports-easy-01",
    category: "sports",
    difficulty: "easy",
    question: "How many players does a football team normally have on the field?",
    options: [
      "9",
      "10",
      "11",
      "12"
    ],
    correctAnswer: 2,
    explanation:
      "A football team normally has 11 players on the field."
  },
  {
    id: "sports-easy-02",
    category: "sports",
    difficulty: "easy",
    question: "Which sport uses a bat, ball, and wickets?",
    options: [
      "Cricket",
      "Basketball",
      "Tennis",
      "Hockey"
    ],
    correctAnswer: 0,
    explanation:
      "Cricket is played using a bat, ball, and wickets."
  },
  {
    id: "sports-easy-03",
    category: "sports",
    difficulty: "easy",
    question: "How many rings are shown in the Olympic symbol?",
    options: [
      "Four",
      "Five",
      "Six",
      "Seven"
    ],
    correctAnswer: 1,
    explanation:
      "The Olympic symbol contains five interlocking rings."
  },
  {
    id: "sports-easy-04",
    category: "sports",
    difficulty: "easy",
    question: "Which sport is played at Wimbledon?",
    options: [
      "Golf",
      "Cricket",
      "Tennis",
      "Rugby"
    ],
    correctAnswer: 2,
    explanation:
      "Wimbledon is one of the major tennis championships."
  },
  {
    id: "sports-easy-05",
    category: "sports",
    difficulty: "easy",
    question: "In basketball, how many points is a free throw worth?",
    options: [
      "One",
      "Two",
      "Three",
      "Four"
    ],
    correctAnswer: 0,
    explanation:
      "A successful free throw is worth one point."
  },

  /* =======================================================
     SPORTS — MEDIUM
  ======================================================= */

  {
    id: "sports-medium-01",
    category: "sports",
    difficulty: "medium",
    question: "How many legal balls are there in a standard cricket over?",
    options: [
      "Five",
      "Six",
      "Seven",
      "Eight"
    ],
    correctAnswer: 1,
    explanation:
      "A standard cricket over consists of six legal deliveries."
  },
  {
    id: "sports-medium-02",
    category: "sports",
    difficulty: "medium",
    question: "Which country originated the martial art of judo?",
    options: [
      "China",
      "Japan",
      "Thailand",
      "South Korea"
    ],
    correctAnswer: 1,
    explanation:
      "Judo originated in Japan."
  },
  {
    id: "sports-medium-03",
    category: "sports",
    difficulty: "medium",
    question: "In which sport would you perform a slam dunk?",
    options: [
      "Volleyball",
      "Basketball",
      "Baseball",
      "Badminton"
    ],
    correctAnswer: 1,
    explanation:
      "A slam dunk is a scoring move in basketball."
  },
  {
    id: "sports-medium-04",
    category: "sports",
    difficulty: "medium",
    question: "Which chess piece starts in each corner of the board?",
    options: [
      "Bishop",
      "Knight",
      "Rook",
      "Queen"
    ],
    correctAnswer: 2,
    explanation:
      "Rooks begin in the four corners of a chessboard."
  },
  {
    id: "sports-medium-05",
    category: "sports",
    difficulty: "medium",
    question: "What is the maximum score possible with one dart?",
    options: [
      "50",
      "60",
      "75",
      "100"
    ],
    correctAnswer: 1,
    explanation:
      "The highest score from one dart is 60 by hitting triple 20."
  },

  /* =======================================================
     SPORTS — HARD
  ======================================================= */

  {
    id: "sports-hard-01",
    category: "sports",
    difficulty: "hard",
    question: "What is the official marathon distance?",
    options: [
      "40 kilometres",
      "41.195 kilometres",
      "42.195 kilometres",
      "43 kilometres"
    ],
    correctAnswer: 2,
    explanation:
      "The official marathon distance is 42.195 kilometres."
  },
  {
    id: "sports-hard-02",
    category: "sports",
    difficulty: "hard",
    question: "In cricket, what does LBW stand for?",
    options: [
      "Leg Before Wicket",
      "Long Ball Wide",
      "Left Batting Wing",
      "Leg Behind Wicket"
    ],
    correctAnswer: 0,
    explanation:
      "LBW stands for Leg Before Wicket."
  },
  {
    id: "sports-hard-03",
    category: "sports",
    difficulty: "hard",
    question: "Which athletics event combines ten different track-and-field disciplines?",
    options: [
      "Pentathlon",
      "Heptathlon",
      "Decathlon",
      "Triathlon"
    ],
    correctAnswer: 2,
    explanation:
      "The decathlon combines ten track-and-field events."
  },
  {
    id: "sports-hard-04",
    category: "sports",
    difficulty: "hard",
    question: "What is a score of zero called in tennis?",
    options: [
      "Nil",
      "Love",
      "Blank",
      "Duck"
    ],
    correctAnswer: 1,
    explanation:
      "In tennis scoring, zero is called love."
  },
  {
    id: "sports-hard-05",
    category: "sports",
    difficulty: "hard",
    question: "Which Formula One flag requires drivers to stop the session immediately?",
    options: [
      "Yellow flag",
      "Green flag",
      "Blue flag",
      "Red flag"
    ],
    correctAnswer: 3,
    explanation:
      "A red flag stops the Formula One session because conditions are unsafe or the track is blocked."
  }
]);

/* =========================================================
   Data helper functions
========================================================= */

window.QuizNovaData = Object.freeze({
  getAllQuestions() {
    return [...window.QUIZNOVA_QUESTIONS];
  },

  getAllCategories() {
    return [...window.QUIZNOVA_CATEGORIES];
  },

  getCategoryById(categoryId) {
    return (
      window.QUIZNOVA_CATEGORIES.find(
        (category) =>
          category.id === categoryId
      ) || null
    );
  },

  getQuestionById(questionId) {
    return (
      window.QUIZNOVA_QUESTIONS.find(
        (question) =>
          question.id === questionId
      ) || null
    );
  },

  getFilteredQuestions(
    category = "all",
    difficulty = "all"
  ) {
    return window.QUIZNOVA_QUESTIONS.filter(
      (question) => {
        const categoryMatches =
          category === "all" ||
          question.category === category;

        const difficultyMatches =
          difficulty === "all" ||
          question.difficulty === difficulty;

        return (
          categoryMatches &&
          difficultyMatches
        );
      }
    );
  },

  getAvailableQuestionCount(
    category = "all",
    difficulty = "all"
  ) {
    return this.getFilteredQuestions(
      category,
      difficulty
    ).length;
  }
});