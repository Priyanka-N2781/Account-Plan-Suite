# 🤖 AI Company Research Assistant & Account Plan Generator

> An **agentic, multi-turn co-pilot** that researches target companies and dynamically generates tailored, strategic Account Plans — powered by the **Google Gemini API** with voice input/output support.

---

## 📸 Overview

This web application simulates an intelligent sales enablement assistant. Through a conversational chat interface, the agent guides users step-by-step from initial company research all the way through to a polished, exportable Account Plan — adapting its responses based on the detected user persona.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🧠 **Agentic Multi-Turn Conversation** | 5-state finite state machine manages the full conversation lifecycle |
| 👤 **Persona Detection** | Automatically detects user communication style (Efficient, Confused, Chatty, Edge-Case, Normal) and tailors responses accordingly |
| 🔬 **Simulated AI Research** | Simulates live agent research logs with animated steps (search, analysis, conflict detection) |
| ⚔️ **Conflict Resolution** | Surfaces strategic data conflicts and prompts the user to resolve ambiguity before plan generation |
| 📄 **Dynamic Account Plan Generation** | Renders a structured, section-based account plan in a live document workspace |
| ✏️ **Iterative Editing** | Supports natural language edit commands to refine sections of the generated plan |
| 🎙️ **Voice Input (STT)** | Microphone button for speech-to-text input using the Web Speech API |
| 🔊 **Voice Output (TTS)** | Toggleable AI voice feedback that reads agent responses aloud |
| 📋 **Copy & Download** | One-click copy to clipboard and `.txt` download for the generated plan |
| 🔑 **API Key Management** | Secure, client-side API key storage in `localStorage` |

---

## 🗺️ Agent State Machine

The conversation follows a strict 5-state flow:

```
State 1: Greeting & Persona Assessment
       ↓
State 2: Requisite Gathering (Company + Pitch Goal)
       ↓
State 3: Research & Synthesis (Simulated Agent Logs + Conflict)
       ↓
State 4: Draft Account Plan (Plan rendered to workspace)
       ↓
State 5: Iterative Editing (Natural language plan edits)
```

---

## 🏢 Pre-loaded Company Database

The agent ships with high-fidelity mock research data for the following companies:

- **Tesla, Inc.** — Automotive & Clean Energy
- **Salesforce, Inc.** — Enterprise Software / SaaS
- **Novartis AG** — Pharmaceuticals & Biotech
- **Wipro Limited** — IT Services & Consulting
- **Eightfold AI** — Talent Intelligence & HR Tech

> For any other company name, the agent generates a plausible generic profile using the Gemini API.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Structure** | HTML5 |
| **Styling** | Vanilla CSS (custom design system, dark mode, glassmorphism) |
| **Logic** | Vanilla JavaScript (ES Modules) |
| **Build Tool** | [Vite](https://vitejs.dev/) v8 |
| **AI / LLM** | [Google Gemini API](https://ai.google.dev/) (`gemini-2.0-flash`) |
| **Voice** | Web Speech API (SpeechSynthesis + SpeechRecognition) |
| **Deployment** | GitHub Pages (via GitHub Actions) |

---

## 📁 Project Structure

```
.
├── index.html                  # App shell & all UI markup
├── vite.config.js              # Vite build config (relative base path)
├── package.json                # Dependencies & npm scripts
├── .github/
│   └── workflows/
│       └── deploy.yml          # CI/CD: auto-deploy to GitHub Pages on push
└── src/
    ├── main.js                 # UI logic, event handlers, DOM orchestration
    ├── agentState.js           # Core agent brain: state machine, personas, plan generation
    ├── speech.js               # SpeechSynthesis & SpeechRecognition engine
    └── style.css               # Full design system & component styles
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- A **Google Gemini API Key** — get one free at [aistudio.google.com](https://aistudio.google.com/app/apikey)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` (or the next available port).

### Setting Your API Key

1. Open the app in your browser.
2. In the header, paste your **Gemini API Key** into the password field.
3. Click **Save** — the key is stored in your browser's `localStorage` (never sent to any server other than Google's API).

---

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
```

The production-ready files will be output to the `./dist` directory.

### Deploy to GitHub Pages

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that **automatically builds and deploys** the app to GitHub Pages on every push to `main` or `master`.

To enable it:
1. Go to your repository **Settings → Pages**.
2. Set the **Source** to **GitHub Actions**.
3. Push to `main` — the workflow handles the rest.

You can also deploy manually:
```bash
npm run deploy
```

---

## 🎙️ Voice Features

| Feature | Browser Support |
|---|---|
| **Speech-to-Text (Mic input)** | Chrome, Edge (requires microphone permission) |
| **Text-to-Speech (Voice output)** | All modern browsers |

> **Note:** Voice recognition is not supported in Firefox or Safari. The mic button will show an error message in unsupported browsers.

---

## 💬 Example Conversation

```
User:  "Research Tesla"
Agent: "I'd be glad to help research Tesla, Inc. What product, service, or solution are you pitching to them?"

User:  "Cloud storage infrastructure"
Agent: [Runs simulated research logs...]
       "⚔️ CONFLICT DETECTED: Tesla has both on-prem Dojo clusters and cloud workloads on AWS/Azure.
        Which direction should we focus on? [Option A] [Option B]"

User:  "Cloud"
Agent: [Generates full Account Plan in the right-hand workspace]
       "Your Account Plan is ready! You can edit any section. What would you like to refine?"

User:  "Update the Value Proposition section to emphasize cost savings"
Agent: [Updates the plan section live]
       "Done! The Value Proposition has been updated to highlight cost efficiency..."
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to open a pull request or file an issue.

---
