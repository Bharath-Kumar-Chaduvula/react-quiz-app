# QuickQuiz Architecture

## System context

```mermaid
flowchart LR
    User[Quiz participant]
    Browser[Web browser]
    CDN[Static web host or CDN]
    Repo[GitHub repository]
    Actions[GitHub Actions]

    User -->|Uses| Browser
    Browser -->|Loads JavaScript and CSS| CDN
    Repo -->|Push or pull request| Actions
    Actions -->|Build and validate| Repo
    Actions -.->|Deployable dist bundle| CDN
```

## Component architecture

```mermaid
flowchart TD
    Main["main.jsx<br/>React root"]
    App["App.jsx<br/>Quiz state and flow"]
    Header["Header.jsx"]
    Progress["ProgressBar.jsx"]
    Card["QuestionCard.jsx"]
    Result["Result.jsx"]
    Questions["questions.js<br/>Quiz data"]

    Main --> App
    App --> Header
    App --> Progress
    App --> Card
    App --> Result
    Questions --> App
```

## Runtime state flow

```mermaid
stateDiagram-v2
    [*] --> QuestionOne
    QuestionOne --> AnswerSelected: User selects answer
    AnswerSelected --> QuestionTwo: Next question
    QuestionTwo --> AnswerSelected
    AnswerSelected --> Results: Final answer
    Results --> QuestionOne: Restart
```

## Answer interaction sequence

```mermaid
sequenceDiagram
    actor User
    participant Card as QuestionCard
    participant App
    participant State as React state

    User->>Card: Select an option
    Card->>App: onAnswer(option)
    App->>State: Lock selected answer
    App->>State: Increment score if correct
    State-->>Card: Re-render with feedback
    User->>App: Select Next question
    App->>State: Advance index or complete quiz
```

## Build and delivery pipeline

```mermaid
flowchart LR
    Source[Source files]
    Install[npm ci]
    Build[npm run build]
    Bundle[dist folder]
    Artifacts[GitHub build artifact]
    Host[Static host]

    Source --> Install
    Install --> Build
    Build --> Bundle
    Bundle --> Artifacts
    Artifacts --> Host
```

## CI/CD behavior

The GitHub Actions workflow is triggered by:

- pushes to `main`
- pull requests targeting `main`

The workflow checks out the source, configures Node.js, installs dependencies with `npm ci`, builds the Vite application, and uploads `dist` as a build artifact.

## Deployment model

This is a static single-page application. It has no backend, database, authentication service, or server-side state. All quiz state exists in browser memory and resets when the page reloads or the quiz is restarted.

The application can be hosted by GitHub Pages or any static hosting provider that serves `dist/index.html` and the generated hashed assets.
