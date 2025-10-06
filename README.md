# SafarBuddy

AI-powered Indian travel planning web app with personalized itineraries, interactive maps, and rich state insights.

## Tech
- Frontend: React + Vite + Tailwind + Framer Motion + React Router
- Backend: Node.js + Express
- APIs: OpenAI, Google Maps

## Setup

### 1) Backend
```bash
cd backend
cp .env.example .env # create and fill secrets
npm i
npm run start
```
Required env:
- `OPENAI_API_KEY=...`
- `PORT=5000` (optional)

### 2) Frontend
```bash
cd frontend
cp .env.example .env # set VITE_ keys
npm i
npm run dev
```
Required env:
- `VITE_API_BASE=http://localhost:5000`
- `VITE_GOOGLE_MAPS_API_KEY=...`

## Dev URLs
- Frontend: http://localhost:5173 (or 5174 if busy)
- Backend: http://localhost:5000

## Features
- AI itinerary generation: day-wise plan, attractions, food, transport, cost
- Interactive Google Maps on state detail and planner
- Destinations with filters powered by recommendations endpoint
- Discover India index of states (to be expanded)
- Responsive UI, dark/light mode, smooth animations

## Scripts
- Backend: `npm run start`, `npm run dev`
- Frontend: `npm run dev`, `npm run build`, `npm run preview`

## Deployment
- Frontend: Vercel/Netlify
- Backend: Render/Fly/Any Node host

## Notes
- Add remaining states (28 + 8 UTs) to `backend/src/data/states.json`
- Ensure OpenAI responses include `itinerary[].mapPoints[]` with `{lat,lng}` for maps on Planner
