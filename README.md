# AI Company Research Assistant & Account Plan Generator

An intelligent, multi-turn AI-powered sales enablement assistant that researches target companies and generates tailored Account Plans through a conversational workflow. The application leverages the Google Gemini API to simulate company research, detect user personas, resolve strategic conflicts, and produce editable account plans with optional voice interaction.

---

## Overview

The AI Company Research Assistant is designed to streamline the account planning process for sales professionals. Instead of manually researching organizations and preparing sales strategies, users interact with an AI agent that guides them through a structured conversation.

The assistant gathers company information, understands the sales objective, performs simulated research, identifies conflicting business insights, and generates a professional Account Plan that can be refined through natural language instructions.

---

## Features

### Multi-Turn Conversational Workflow

* Five-stage finite state machine for structured conversations
* Guided interaction from research initiation to account plan completion
* Context-aware responses throughout the conversation

### Persona Detection

* Automatically identifies user communication style
* Supports Efficient, Normal, Chatty, Confused, and Edge-Case personas
* Tailors responses based on detected behavior

### AI-Powered Research

* Uses the Google Gemini API for company research
* Simulates agent reasoning with animated research logs
* Generates structured company insights

### Conflict Resolution

* Detects conflicting strategic information
* Requests clarification before generating recommendations
* Produces more accurate account plans

### Dynamic Account Plan Generation

Generates structured account plans containing sections such as:

* Company Overview
* Business Challenges
* Opportunities
* Stakeholder Analysis
* Value Proposition
* Sales Strategy
* Next Steps

### Iterative Editing

* Modify any section using natural language
* Instant updates without regenerating the entire document

### Voice Support

* Speech-to-Text using the Web Speech API
* Text-to-Speech for AI responses
* Toggle voice feedback on or off

### Export Options

* Copy account plans to the clipboard
* Download plans as `.txt` files

### API Key Management

* Secure client-side storage using `localStorage`
* API key is never stored on a backend server

---

## Conversation Workflow

The application follows a five-stage conversational process.

```text
State 1
Greeting & Persona Assessment
        │
        ▼
State 2
Company & Pitch Goal Collection
        │
        ▼
State 3
Research & Strategic Analysis
        │
        ▼
State 4
Account Plan Generation
        │
        ▼
State 5
Iterative Editing
```

---

## Supported Companies

The application includes predefined research profiles for:

* Tesla, Inc.
* Salesforce, Inc.
* Novartis AG
* Wipro Limited
* Eightfold AI

For other organizations, the assistant dynamically generates a research profile using the Google Gemini API.

---

## Technology Stack

| Layer                | Technology                  |
| -------------------- | --------------------------- |
| Frontend             | HTML5                       |
| Styling              | Vanilla CSS                 |
| Programming Language | JavaScript (ES Modules)     |
| Build Tool           | Vite                        |
| AI Model             | Google Gemini 2.0 Flash API |
| Speech Recognition   | Web Speech API              |
| Speech Synthesis     | Web Speech API              |
| Deployment           | GitHub Pages                |

---

## Project Structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── .github/
│   └── workflows/
│       └── deploy.yml
└── src/
    ├── main.js
    ├── agentState.js
    ├── speech.js
    └── style.css
```

---

## Installation

### Prerequisites

* Node.js 18 or later
* Google Gemini API Key

### Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git

cd YOUR_REPOSITORY
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## Configuration

### Google Gemini API Key

1. Launch the application.
2. Enter your Google Gemini API Key.
3. Save the key.

The API key is stored securely in the browser using `localStorage` and is only used for requests to Google's Gemini API.

---

## Production Build

Create a production build:

```bash
npm run build
```

Compiled files will be generated inside the `dist` directory.

---

## Deployment

The project supports automatic deployment to GitHub Pages using GitHub Actions.

### Enable GitHub Pages

1. Open the repository settings.
2. Navigate to **Pages**.
3. Select **GitHub Actions** as the deployment source.
4. Push changes to the `main` or `master` branch.

The workflow will automatically build and deploy the application.

Manual deployment is also supported:

```bash
npm run deploy
```

---

## Browser Support

| Feature        | Chrome    | Edge      | Firefox       | Safari        |
| -------------- | --------- | --------- | ------------- | ------------- |
| Speech-to-Text | Supported | Supported | Not Supported | Not Supported |
| Text-to-Speech | Supported | Supported | Supported     | Supported     |

---

## Example Interaction

```text
User:
Research Tesla

Assistant:
What product or service are you planning to present to Tesla?

User:
Cloud Infrastructure

Assistant:
Research completed.

A strategic conflict has been identified between Tesla's on-premises infrastructure and cloud adoption strategy.

Which area should the account plan focus on?

User:
Cloud Strategy

Assistant:
Your Account Plan has been generated successfully.

You can now refine any section using natural language.
```

---

## Future Enhancements

* Live web research integration
* CRM integration (Salesforce, HubSpot)
* PDF and DOCX export
* Multi-language support
* Team collaboration features
* Authentication and user accounts
* Analytics dashboard
* Additional AI model support

---

## Contributing

Contributions are welcome.

To contribute:

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Submit a Pull Request.

---

## License

This project is licensed under the MIT License.

---

## Author

Developed as an AI-powered sales enablement application demonstrating conversational AI, state management, Google Gemini API integration, and modern frontend development.
