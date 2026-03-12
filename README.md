# Echo Rush 3D 🎵

A cinematic, highly interactive 3D music-reaction game built with modern web technologies. Experience rhythm in a stunning neon-noir universe.

## 🌟 Features
- **Cinematic 3D UI**: Built with React Three Fiber and Three.js for a premium visual experience.
- **Dynamic Lighting & Particles**: Neon glows, floating particles, and immersive real-time feedback.
- **Scalable Backend**: Secure authentication (JWT), leaderboard tracking, and score management using Express and Prisma (SQLite).
- **Responsive Design**: Fluid UI that feels right on any device.
- **Cinematic Sound**: Real-time sound synthesis for an authentic rhythm-game feel.

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (Version 18 or higher)
- npm or yarn

### Installation
1.  **Extract/Navigate to the project directory**
2.  **Install dependencies** (from the root folder):
    ```bash
    npm install
    cd server
    npm install
    npx prisma migrate dev --name init
    cd ..
    ```

### Running the App
1.  **Start both Frontend and Backend concurrently**:
    ```bash
    npm run dev
    ```
2.  **Open your browser**:
    Navigate to `http://localhost:5173` to start playing.

## 🎮 Gameplay
- Watch for the glowing nodes on the 3D track.
- Press **[A]**, **[S]**, **[D]**, or **[F]** when corresponding nodes are active.
- Rack up combos to increase your score multiplier.
- Don't miss—mission failure happens when you run out of lives!

## 🛠️ Technology Stack
- **Frontend**: Vite, React, Three.js, React Three Fiber, Framer Motion, GSAP.
- **Backend**: Node.js, Express, Prisma (SQLite), JWT, Bcrypt.
- **Styling**: Vanilla CSS with modern Glassmorphism and Neon tokens.

---
Built with ❤️ by Antigravity
