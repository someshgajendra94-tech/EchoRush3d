import React, { useState, useEffect, Suspense, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment, Stars, Float, Text } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Settings, Trophy, User, Music, ChevronRight } from 'lucide-react'
import Scene3D from './game/Scene3D'
import Dashboard from './components/Dashboard'
import HUD from './components/HUD'
import GameOver from './components/GameOver'

const App = () => {
    const [gameState, setGameState] = useState('intro') // intro | playing | feedback | gameover
    const [score, setScore] = useState(0)
    const [lives, setLives] = useState(3)
    const [combo, setCombo] = useState(0)
    const [highScore, setHighScore] = useState(0)
    const [difficulty, setDifficulty] = useState('normal')

    const startGame = (diff) => {
        setDifficulty(diff || 'normal')
        setGameState('playing')
        setScore(0)
        setLives(3)
        setCombo(0)
    }

    const handleGameOver = () => {
        setGameState('gameover')
        if (score > highScore) setHighScore(score)
    }

    const restartGame = () => {
        setGameState('intro')
    }

    return (
        <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
            {/* 3D background/game layer */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <Canvas shadows gl={{ antialias: true, alpha: true }}>
                    <PerspectiveCamera makeDefault position={[0, 5, 20]} fov={50} />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f2ff" />
                    <pointLight position={[-10, 10, -10]} intensity={1} color="#ff00ea" />

                    <Suspense fallback={null}>
                        <Scene3D
                            gameState={gameState}
                            onScore={(pts) => setScore(s => s + pts)}
                            onCombo={(c) => setCombo(c)}
                            onLifeUpdate={(l) => setLives(l)}
                            onGameOver={handleGameOver}
                        />
                        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                        <Environment preset="city" />
                    </Suspense>

                    {gameState === 'intro' && (
                        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                            <Text
                                font="https://fonts.gstatic.com/s/orbitron/v30/yMJRMI_7SxBqY0Y09e5P4zJmR_Wk4A.woff"
                                position={[0, 8, 0]}
                                fontSize={3}
                                color="#00f2ff"
                                maxWidth={200}
                                textAlign="center"
                            >
                                ECHO RUSH 3D
                            </Text>
                        </Float>
                    )}
                </Canvas>
            </div>

            {/* UI layer */}
            <AnimatePresence>
                {gameState === 'intro' && (
                    <Dashboard key="intro" onStart={startGame} highScore={highScore} />
                )}

                {gameState === 'playing' && (
                    <HUD
                        key="hud"
                        score={score}
                        lives={lives}
                        combo={combo}
                        onQuit={() => setGameState('intro')}
                    />
                )}

                {gameState === 'gameover' && (
                    <GameOver
                        key="gameover"
                        score={score}
                        highScore={highScore}
                        onRetry={() => startGame(difficulty)}
                        onHome={restartGame}
                    />
                )}
            </AnimatePresence>

            <div className="overlay-scanline" />
        </div>
    )
}

export default App
