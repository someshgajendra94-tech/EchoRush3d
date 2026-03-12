import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Activity, Target } from 'lucide-react'

const HUD = ({ score, lives, combo, onQuit }) => {
    return (
        <div className="overlay" style={{ pointerEvents: 'none', padding: '30px' }}>
            {/* Top Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <motion.div
                    className="glass-panel"
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    style={{ padding: '15px 30px', display: 'flex', alignItems: 'center', gap: '20px' }}
                >
                    <div>
                        <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', display: 'block' }}>SCORE</span>
                        <span style={{ fontSize: '1.4rem', fontWeight: '700', color: '#00f2ff' }}>{score}</span>
                    </div>
                    <div style={{ width: '1px', height: '30px', background: 'rgba(255,255,255,0.1)' }} />
                    <div>
                        <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', display: 'block' }}>COMBO</span>
                        <span style={{ fontSize: '1.4rem', fontWeight: '700', color: '#ff00ea' }}>x{combo}</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="glass-panel"
                    style={{ padding: '15px 30px', display: 'flex', gap: '10px' }}
                >
                    {[...Array(3)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                scale: i < lives ? 1 : 0.8,
                                opacity: i < lives ? 1 : 0.2,
                                color: i < lives ? '#ff5050' : '#ffffff'
                            }}
                        >
                            <Heart fill={i < lives ? "currentColor" : "none"} strokeWidth={1.5} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Center Prompt */}
            {combo > 0 && combo % 5 === 0 && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0] }}
                    transition={{ duration: 1 }}
                    style={{
                        position: 'absolute',
                        top: '40%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        fontSize: '3rem',
                        fontWeight: '900',
                        color: '#00f2ff',
                        textShadow: '0 0 20px #00f2ff'
                    }}
                >
                    {combo >= 20 ? 'INSANE!' : combo >= 10 ? 'HOT!' : 'GREAT!'}
                </motion.div>
            )}

            {/* Bottom Controls Hint */}
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                style={{ marginTop: 'auto', textAlign: 'center' }}
            >
                <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', letterSpacing: '4px' }}>
                    [A] [S] [D] [F] TO PLAY
                </span>
            </motion.div>
        </div>
    )
}

export default HUD
