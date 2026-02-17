# My Profile & Guestbook

A simple guestbook web application where users can leave messages and view entries from other visitors.

## Features

- Add guestbook entries with name and message
- View all entries in chronological order
- Input validation
- Responsive design
- Clean, simple interface

## Installation

```bash
npm install
```

## Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy

The application will be automatically deployed and accessible via a Vercel URL.

## Project Structure

```
src/
├── lib/
│   └── storage.ts         # Data storage
├── pages/
│   ├── api/
│   │   └── guestbook.ts   # API endpoints
│   ├── _app.tsx           # App wrapper
│   └── index.tsx          # Main page
├── styles/
│   └── globals.css        # Styles
└── types/
    └── guestbook.ts       # Type definitions
```

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## API Endpoints

### GET /api/guestbook
Returns all guestbook entries.

### POST /api/guestbook
Create a new guestbook entry.

Request body:
```json
{
  "name": "Your Name",
  "message": "Your message"
}
```