# SafeRide AI

SafeRide AI is a personal ride-safety and emergency response application featuring a mobile rider interface, a Wear OS smartwatch companion view, a Guardian dashboard, and a Node.js/Express backend with MongoDB and Twilio Verify OTP authentication.

## Live Deployment

- **Frontend App**: https://saferide-ai-frontend.onrender.com
- **Backend API**: https://saferide-ai-backend.onrender.com
- **Health Check**: https://saferide-ai-backend.onrender.com/api/health

## Features

- **Global Phone Auth & OTP**: International country-code selector and E.164 phone validation with account registration, login, and SMS OTP verification powered by Twilio Verify and MongoDB.
- **Dynamic Global Route Safety & Ride Monitoring**: Search any destination worldwide, compare route alternatives via Google Maps Directions API with safety scores, monitor live GPS location, and trigger unsafe-zone alerts.
- **Multi-Type Emergency SOS**: Trigger **Crash**, **Harassment**, or **Health** alerts with SOS countdown, active emergency tracking, fake-call screen, and resolution flow.
- **Guardian Management & Dashboard**: Add, update, and manage trusted emergency contacts via the backend API and switch to the Guardian Dashboard view to acknowledge and monitor alerts.
- **Wear OS Companion View**: Toggle between mobile and smartwatch frames (`ViewToggle`) to simulate watch pairing and wearable SOS triggers.
- **Android Build Support**: Packaged with Capacitor (`com.saferide.ai`) for Android deployment.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix UI), Framer Motion, React Router, TanStack Query, `@react-google-maps/api`, Lucide React
- **Mobile Wrapper**: Capacitor (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`)
- **Backend**: Node.js, Express 5, Mongoose (MongoDB), Twilio Verify, CORS, dotenv
- **Tooling & Testing**: Vitest, React Testing Library, ESLint

## Project Structure

```text
guardian-ride-flow-main/
├── android/                 # Capacitor Android project
├── backend/                 # Express + MongoDB + Twilio backend API
│   ├── models/              # Mongoose schemas (User, Guardian)
│   ├── routes/              # Auth and Guardian REST routes
│   ├── package.json
│   └── server.js
├── public/                  # Static assets
├── src/
│   ├── components/
│   │   ├── icons/           # Custom SVG icons
│   │   ├── maps/            # Google Maps integration (MapView)
│   │   ├── screens/         # Rider, Guardian, and Wear OS screens
│   │   └── ui/              # shadcn/ui and custom frame/modal components
│   ├── context/             # EmergencyContext state & escalation logic
│   ├── data/                # Route data
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # API helpers (settingsApi) & utilities
│   ├── pages/               # App routes (Index, NotFound)
│   └── types/               # Emergency & domain TypeScript types
├── capacitor.config.ts
├── package.json
└── vite.config.ts
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended) and npm
- MongoDB database (local or MongoDB Atlas)
- Google Maps API key (for map rendering)
- Twilio account with a Verify Service SID (for SMS OTP)

## Environment Variables

Create the following `.env` files locally (do **not** commit them to version control):

### Frontend (`.env` in project root)

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### Backend (`backend/.env`)

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_VERIFY_SERVICE_SID=your_twilio_verify_service_sid
CORS_ORIGIN=
```

## Deploying Globally on Render

This repository includes a [`render.yaml`](render.yaml) Blueprint that deploys both the Node/Express backend and the Vite React frontend so anyone can use the live link:

1. Push this repo to GitHub and open [Render Dashboard](https://dashboard.render.com).
2. Click **New + → Blueprint**, select this repository, and apply `render.yaml`.
3. Provide the prompted secrets:
   - **Backend (`saferide-ai-backend`)**: `MONGO_URI`, `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_VERIFY_SERVICE_SID` (and optionally `CORS_ORIGIN` set to your frontend URL, or leave blank to allow all origins).
   - **Frontend (`saferide-ai-frontend`)**: `VITE_GOOGLE_MAPS_API_KEY` (`VITE_API_BASE_URL` is automatically wired to `saferide-ai-backend`).
4. Ensure your MongoDB Atlas **Network Access** allows connections from Render (`0.0.0.0/0`).

## Getting Started

### 1. Start the Backend

```bash
cd backend
npm install
npm run dev
```

The backend server runs on `http://localhost:5000` by default (or the `PORT` defined in `backend/.env`).

### 2. Start the Frontend

From the project root:

```bash
npm install
npm run dev
```

Open the local Vite URL printed in the terminal (typically `http://localhost:8080` or `http://localhost:5173`).

## Available Scripts

### Root (Frontend)

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run build:dev` | Build bundle in development mode |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run test` | Run Vitest unit tests once |
| `npm run test:watch` | Run Vitest in watch mode |

### Backend (`backend/`)

| Command | Description |
| --- | --- |
| `npm start` | Start Express server with Node |
| `npm run dev` | Start Express server with Nodemon |

## API Endpoints

### Auth (`/api/auth`)

- `POST /api/auth/send-otp` — Send an SMS OTP to a 10-digit phone number
- `POST /api/auth/verify-otp` — Verify the submitted OTP code
- `POST /api/auth/register` — Register a new user (`name`, `phone`, `password`)
- `POST /api/auth/login` — Authenticate an existing user

### Guardians (`/api/guardians`)

- `GET /api/guardians` — List all saved guardians
- `POST /api/guardians` — Create a new guardian (`name`, `relationship`, `phone`, optional `email`)
- `PUT /api/guardians/:id` — Update a guardian by ID
- `DELETE /api/guardians/:id` — Delete a guardian by ID
