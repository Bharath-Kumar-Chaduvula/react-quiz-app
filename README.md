# QuickQuiz — React Quiz Application

A responsive multiple-choice quiz app built with React, Vite, JavaScript, HTML, and CSS.

## GitHub workflow

- Pushes and pull requests to `main` run the CI workflow.
- CI installs dependencies, builds the application, and verifies the generated `dist` bundle.
- Pull requests are intended to run against an isolated branch before merge.

## Features

- Multiple-choice questions
- One answer per question
- Correct/incorrect feedback and explanations
- Progress indicator and live score
- Final results screen
- Restart quiz
- Responsive layout and keyboard focus styles

## Requirements

- Node.js (LTS recommended)
- npm
- Git (optional, for version control)

Check your installation:

```bash
node --version
npm --version
git --version
```

## Run locally

1. Open a terminal in this project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`; if that port is already in use, Vite selects the next available port automatically).

> **Windows PowerShell tip:** If PowerShell reports that `npm.ps1` cannot be loaded due to execution policy, use `npm.cmd` instead (for example, `npm.cmd install`, `npm.cmd run dev`, `npm.cmd run build`), or run `npm` from Command Prompt.

## Build for production

```bash
npm run build
npm run preview
```

The production-ready files are created in the `dist/` folder.

## Add or edit questions

Open `src/data/questions.js`. Each question has:

- `question`: the question text
- `options`: an array of answer choices
- `answer`: the exact correct option string
- `explanation`: feedback shown after an answer is selected

Make sure `answer` exactly matches one of the strings in `options`.

## Push to GitHub

Create an empty repository on GitHub named `react-quiz-app`. Do not add a README there if you already have this one locally.

Then run these commands from the project folder:

```bash
git init
git add .
git commit -m "Build responsive React quiz application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/react-quiz-app.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for component, state-flow, build, and deployment diagrams.

## Project structure

```text
docs/
  ARCHITECTURE.md
src/
  components/   Reusable UI components
  data/         Quiz questions
  App.jsx       Quiz state and application flow
  App.css       Component and page styles
  index.css     Global styles
  main.jsx      React entry point
index.html      HTML document
```

## How the quiz works

1. `questions.js` stores the quiz data.
2. `App.jsx` tracks the current question, selected answer, score, and completion state with React `useState`.
3. `QuestionCard.jsx` displays the question and answer choices.
4. `handleAnswer()` prevents repeat selections and updates the score when correct.
5. `handleNext()` moves forward or displays the result screen.
6. `handleRestart()` resets the quiz state.
