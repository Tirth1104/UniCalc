# Universal Calculator Hub

A full-stack MERN web application containing all major types of calculators in one place. Modular, scalable, and extensible.

## Features

- **13+ Calculator Types**: Basic, Scientific, Graphing, **Currency Converter** (Real-time), Financial, Statistics, Matrix, and more.
- **Glassmorphism UI**: Modern, beautiful interface with smooth animations and dark mode.
- **Keyboard Support**: Type numbers and operators directly from your keyboard.
- **Graphing Engine**: Interactive function plotting using Chart.js and Math.js.
- **History Tape**: Track your calculations and reuse results.
- **User Accounts**: Sign up to save your history and custom formulas to the cloud.
- **Theme Support**: Dark and Light mode.
- **Responsive Design**: Works on desktop and mobile.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Zustand, Math.js, Chart.js
- **Backend**: Node.js, Express, MongoDB, JSON Web Token (JWT)

## Getting Started

### Prerequisites

- Node.js (v14+)
- MongoDB (Local or Atlas)

### Installation

1.  **Clone the repository** (if applicable) or navigate to the project folder.

2.  **Install Backend Dependencies**
    ```bash
    cd server
    npm install
    ```

3.  **Install Frontend Dependencies**
    ```bash
    cd ../client
    npm install
    ```

4.  **Environment Setup**
    - Ensure `server/.env` exists and has the correct `MONGO_URI`.
    - Default port is 5000 for server and 5173 for client.

### Running the App

1.  **Start Backend**
    ```bash
    cd server
    npm run dev
    ```

2.  **Start Frontend**
    ```bash
    cd client
    npm run dev
    ```
    
3.  Open `http://localhost:5173` in your browser.

## Deployment

### Backend (Render/Heroku/Railway)
1.  Set build command: `npm install`
2.  Set start command: `node index.js`
3.  Add environment variables (`MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`).

### Frontend (Vercel/Netlify)
1.  Set build command: `npm run build`
2.  Set output directory: `dist`
3.  Add environment variables if needed.

## Extensibility

To add a new calculator:
1.  Create a config file in `client/src/calculators/[Name].js`.
2.  Export a configuration object with unique `name` and `buttons` array.
3.  Import and add it to `client/src/calculators/index.js`.
4.  Add an entry to `client/src/pages/Dashboard.jsx` (optional, for visibility).
