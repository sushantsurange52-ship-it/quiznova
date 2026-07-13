<div align="center">

# 🧠 QuizNova

### Interactive Knowledge Arena

A responsive and interactive quiz application built using HTML, CSS, and Vanilla JavaScript.

<br>

![HTML](https://img.shields.io/badge/HTML5-Structure-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-Design-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Interactive-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Design-Responsive-22C55E?style=for-the-badge)

<br>

**Think • Answer • Learn • Improve • Conquer**

</div>

---

## 🧠 About QuizNova

**QuizNova** is an interactive knowledge arena that allows users to test their knowledge through a modern, responsive, and engaging quiz interface.

The application contains multiple-choice questions from General Knowledge, Science, Technology, History, Geography, and Sports.

Users can select a category, choose a difficulty level, configure the number of questions, set a timer, answer questions one at a time, review explanations, and track their previous quiz performances.

---

## ✨ Main Features

| Feature | Description |
|---|---|
| 🧠 Multiple-Choice Quiz | Displays four answer options for each question |
| 📄 One Question at a Time | Shows a focused single-question interface |
| ⬅️ Previous and Next | Navigate between quiz questions |
| 🗺️ Question Map | Jump directly to any question |
| 🎯 Category Selection | Select a topic or combine all categories |
| 📊 Difficulty Selection | Choose Easy, Medium, Hard, or Mixed difficulty |
| 🔢 Question Count | Select 5, 10, or 15 questions |
| ⏱️ Question Timer | Choose no limit, 15, 30, or 60 seconds |
| 🔀 Randomised Questions | Questions appear in a different order |
| 🔄 Randomised Options | Answer options are shuffled automatically |
| ✅ Answer Feedback | Shows correct and incorrect answer states |
| 📘 Answer Explanations | Explains the correct answer after selection |
| 📈 Progress Tracking | Displays question number and progress bar |
| 🧮 Score Calculation | Calculates score and percentage automatically |
| 🏆 Performance Rank | Assigns a rank based on quiz accuracy |
| 📋 Answer Review | Review every selected and correct answer |
| 🔁 Retry Quiz | Restart the current quiz configuration |
| 🕘 Quiz History | Stores previous quiz attempts |
| 🌟 Best Score | Tracks the highest recorded score |
| 🌗 Theme Switching | Switch between dark and light themes |
| 💾 LocalStorage | Saves history, best score, and theme preference |
| ⌨️ Keyboard Controls | Use number and arrow keys during the quiz |
| 📱 Mobile Responsive | Works on mobile, tablet, laptop, and desktop |
| ♿ Accessibility | Includes keyboard support, ARIA labels, and focus states |
| ⚠️ Validation | Prevents unavailable quiz configurations |

---

## 🗂️ Quiz Categories

QuizNova includes the following categories:

- General Knowledge
- Science
- Technology
- History
- Geography
- Sports

---

## 📊 Difficulty Levels

Users can select:

- Easy
- Medium
- Hard
- Mixed

Each category contains questions from all three difficulty levels.

---

## 🎨 Design Highlights

The interface was designed to feel like a futuristic digital knowledge arena.

### Visual Elements

- Cinematic dark interface
- Light and dark themes
- Glassmorphism effects
- Animated knowledge-core illustration
- Gradient headings
- Glowing buttons
- Responsive cards
- Animated progress bar
- Interactive answer states
- Circular score indicator
- Slide-out quiz history panel
- Confirmation dialogs
- Toast notifications
- Smooth transitions
- Responsive typography
- Mobile-friendly controls

---

## 🛠️ Technologies Used

### Frontend

- HTML5
- CSS3
- Vanilla JavaScript

### Browser Features

- DOM Manipulation
- LocalStorage
- HTML Dialog Element
- Keyboard Events
- FormData API
- CSS Grid
- CSS Flexbox
- CSS Custom Properties
- CSS Animations
- CSS Media Queries
- `matchMedia`
- `Intl.DateTimeFormat`

---

## 📁 Project Structure

```text
quiznova/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── questions.js
│   └── app.js
│
├── assets/
│   └── images/
│
├── README.md
└── .gitignore
```

---

## ⚙️ JavaScript Files

### `questions.js`

Contains:

- Quiz categories
- 90 multiple-choice questions
- Easy, Medium, and Hard difficulty levels
- Answer options
- Correct-answer indexes
- Answer explanations
- Question-filtering functions
- Category helper functions
- Question availability checks

### `app.js`

Controls:

- Quiz configuration
- Question filtering
- Random question selection
- Answer-option randomisation
- Timer countdown
- Answer selection
- Correct and incorrect feedback
- Previous and Next navigation
- Question map
- Progress tracking
- Score calculation
- Performance ranks
- Result display
- Answer review
- Quiz retry
- Quiz history
- Best-score tracking
- Theme switching
- LocalStorage
- Keyboard navigation
- Toast notifications
- Confirmation dialogs

---

## 🎮 How QuizNova Works

1. Select a quiz category.
2. Choose a difficulty level.
3. Select the number of questions.
4. Choose a timer setting.
5. Press **Start Quiz**.
6. Select one answer for each question.
7. Navigate using Previous, Next, or the question map.
8. Submit the quiz.
9. View the final score and performance rank.
10. Review all answers and explanations.

---

## ⌨️ Keyboard Controls

| Key | Action |
|---|---|
| `1` | Select the first answer |
| `2` | Select the second answer |
| `3` | Select the third answer |
| `4` | Select the fourth answer |
| `←` | Go to the previous question |
| `→` | Go to the next question |
| `Esc` | Close the quiz-history panel |

---

## 🏆 Performance Ranks

| Score | Rank |
|---|---|
| 90%–100% | Master |
| 75%–89% | Expert |
| 60%–74% | Skilled |
| 40%–59% | Developing |
| Below 40% | Beginner |

---

## 💾 LocalStorage Features

QuizNova uses browser LocalStorage for:

| Stored Data | Purpose |
|---|---|
| Theme Preference | Saves the selected light or dark theme |
| Quiz History | Stores completed quiz attempts |
| Best Score | Calculates the highest saved quiz percentage |

Up to 20 recent quiz attempts are stored inside the browser.

---

## 🚀 How to Run the Project

### Using VS Code Live Server

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Install the **Live Server** extension.
4. Right-click `index.html`.
5. Select **Open with Live Server**.

### Using Python Local Server

Open the terminal inside the project folder and run:

```bash
python3 -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

---

## ✅ JavaScript Syntax Testing

Run:

```bash
node --check js/questions.js
node --check js/app.js
```

No terminal output means the JavaScript syntax is valid.

---

## 🧪 Testing Checklist

- [x] Quiz starts successfully
- [x] Category selection works
- [x] Difficulty selection works
- [x] Question-count selection works
- [x] Timer works correctly
- [x] Answer selection works
- [x] Correct and incorrect feedback appears
- [x] Previous and Next buttons work
- [x] Question map works
- [x] Score is calculated correctly
- [x] Results screen works
- [x] Answer-review screen works
- [x] Retry Quiz works
- [x] New Quiz works
- [x] Quiz history is saved
- [x] Best score updates
- [x] Theme switching works
- [x] Keyboard controls work
- [x] Responsive layout works

---

## 📱 Responsive Design

QuizNova is optimised for:

- Mobile phones
- Tablets
- Laptops
- Desktop monitors
- Touch-screen devices

Responsive behaviour is implemented using:

- CSS Grid
- Flexbox
- Fluid typography
- Flexible cards
- Responsive controls
- Media queries
- Mobile-friendly buttons

---

## ♿ Accessibility

The project includes:

- Semantic HTML
- Keyboard-accessible buttons
- ARIA labels and states
- Live screen-reader announcements
- Visible focus indicators
- Skip-navigation link
- Accessible radio controls
- Dialog-based confirmations
- Reduced-motion support
- Descriptive status messages

---

## 🎯 Task Requirements Completed

- [x] Interactive quiz website
- [x] Multiple-choice questions
- [x] One question displayed at a time
- [x] Previous button
- [x] Next button
- [x] Automatic score calculation
- [x] Final result screen
- [x] HTML structure
- [x] CSS styling
- [x] JavaScript functionality
- [x] Responsive design
- [x] Mobile optimisation
- [x] GitHub-ready project structure

---

## 🔮 Future Improvements

- User accounts and authentication
- Online leaderboard
- Multiplayer quiz mode
- Backend database integration
- Admin question dashboard
- Custom quiz creation
- Daily quiz challenges
- Achievement badges
- Sound effects
- Question images
- Cloud-based score synchronisation
- Progressive Web App support
- Offline quiz mode

---

## 👨‍💻 Author

### Sushant Surange

B.Tech Computer Science and Engineering student at  
**Amity University Mumbai**

Previously completed a Diploma in Mechanical Engineering.

### Areas of Interest

- Web Development
- Machine Learning
- Software Engineering
- Frontend Development
- Artificial Intelligence
- Responsive Design
- Engineering and Technology

---

## 📜 Disclaimer

QuizNova was created for educational, internship, and portfolio purposes.

The questions included in the application are demonstration content designed to showcase frontend-development skills.

---

<div align="center">

### ⭐ QuizNova

**Challenge your mind. Conquer the quiz.**

</div>