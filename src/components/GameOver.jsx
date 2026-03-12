import React from 'react'
import { motion } from 'framer-motion'
import { RotateCw, Home, ChevronRight } from 'lucide-react'

const GameOver = ({ score, highScore, onRetry, onHome }) => {
    return (
        <div className="overlay" style={{ background: 'radial-gradient(circle, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.95) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'auto', zIndex: 1000 }}>
            <motion.div
                className="glass-panel"
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                style={{ width: '450px', padding: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px', border: '1px solid rgba(0, 242, 255, 0.3)' }}
            >
                <div style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '1.5rem', color: '#ff5050', letterSpacing: '8px', marginBottom: '10px' }}>GAME OVER</h1>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>MISSION FAILED</p>
                </div>

                <div style={{ padding: '30px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                        <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)' }}>FINAL SCORE</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: '900', color: '#00f2ff' }}>{score}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)' }}>HIGHSCORE</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: '900', color: '#ff00ea' }}>{highScore}</span>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '15px', width: '100%' }}>
                    <button
                        className="cyber-button"
                        onClick={(e) => { e.stopPropagation(); onRetry(); }}
                        style={{ flex: 1, background: 'var(--accent-cyan)', color: 'black' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            <RotateCw size={18} />
                            <span>RETRY</span>
                        </div>
                    </button>
                    <button
                        className="cyber-button"
                        onClick={(e) => { e.stopPropagation(); onHome(); }}
                        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        <Home size={18} />
                    </button>
                </div>
            </motion.div>
        </div>
    )
}

export default GameOver
