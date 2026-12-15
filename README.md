# BrainsoulNYOU — Wellness Platform
live link-http://localhost:5173/

A React + Vite + Tailwind CSS frontend built from the supplied single-file React application.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Current implementation notes
- The supplied wellness catalog, dashboard, session studio, check-in flow, session history, assistant UI, and GraphQL-style inspector are retained in `src/App.jsx`.
- The GraphQL provider currently simulates cache/network operations in the browser. It is not connected to a GraphQL server.
- Registration/OTP is a client-side demonstration flow using browser storage. It is not secure production authentication and must be replaced with server-issued, verified OTPs before deployment with real accounts.
- The AI assistant includes a contextual local fallback. The source currently has no configured Gemini API key; do not place a private key in frontend code. Connect AI through a backend endpoint.
- User and wellness data are stored locally in the browser. A production release should use an authenticated backend, server-side authorization, validation, rate limiting, and privacy/security review.

## Suggested next production milestones
1. Add a backend (for example, Node.js/NestJS or Java/Spring Boot) and a real GraphQL/REST API.
2. Implement server-side OTP verification, secure session cookies, account recovery, and role-based authorization.
3. Persist member profiles, check-ins, session completion, and assistant history in a database.
4. Add automated tests (Vitest + React Testing Library) and end-to-end coverage (Playwright).
5. Add monitoring, accessibility checks, consent/privacy flows, and deployment configuration.
