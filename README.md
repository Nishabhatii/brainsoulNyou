
# BrainSoulNYOU — AI-Powered Wellness Platform

BrainSoulNYOU is a modern wellness platform built with **React, Vite, and Tailwind CSS**, designed to provide users with a personalized wellness experience through guided sessions, daily check-ins, wellness tracking, and an AI-powered assistant interface.
🌐 **Live Demo:** [http://localhost:5173/](http://localhost:5173/)
## 🚀 Features

- **Wellness Dashboard** – Personalized dashboard to explore wellness activities and track progress.
- **Wellness Catalog** – Browse available wellness programs and sessions.
- **Session Studio** – Interactive environment for wellness sessions.
- **Daily Check-ins** – Record daily wellness updates.
- **Session History** – Track previously completed sessions.
- **AI Wellness Assistant** – Context-aware assistant interface with a local fallback.
- **GraphQL-Style Inspector** – Demonstrates cache and network operation workflows.
- **Responsive UI** – Modern interface built using Tailwind CSS.

## 🛠️ Tech Stack

- React.js
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- GraphQL-style client simulation
- Browser Local Storage

## 📂 Project Structure

```text
BrainSoulNYOU/
├── public/
├── src/
│   ├── App.jsx
│   ├── components/
│   ├── assets/
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## ⚙️ Installation & Setup

**Prerequisites**
- Node.js 18.18+
- npm

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Navigate to the project**

```bash
cd BrainSoulNYOU
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local development URL displayed in your terminal (typically `http://localhost:5173/`).

## 🏗️ Production Build

```bash
npm run build
npm run preview
```

## 🔐 Current Implementation & Limitations

- The GraphQL-style provider currently simulates cache and network operations in the browser; it is not connected to a live GraphQL server.
- Registration and OTP functionality are demonstration flows using browser storage, not production authentication.
- The AI assistant currently uses a contextual local fallback. A backend integration is required to connect Gemini or another AI provider securely.
- User and wellness data are stored locally in the browser.

## 🔮 Future Enhancements

- Integrate a real GraphQL or REST API.
- Implement secure authentication and server-side OTP verification.
- Add database-backed user profiles and wellness tracking.
- Integrate Gemini AI through a secure backend.
- Add automated testing using Vitest and React Testing Library.
- Implement end-to-end testing with Playwright.
- Improve accessibility, monitoring, and data privacy.

## 👩‍💻 Developer

**Nisha Bhati**

Frontend Developer | React.js | JavaScript | Next.js

---

*BrainSoulNYOU — Your journey towards a healthier and more mindful you.*
