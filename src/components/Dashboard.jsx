import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Settings, Trophy, User, Music, ChevronRight } from 'lucide-react'

const Dashboard = ({ onStart, highScore }) => {
    const [activeTab, setActiveTab] = useState('home')

    const containerVariants = {
        hidden: { opacity: 0, x: -100 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.1 }
        },
        exit: { opacity: 0, x: -100, transition: { duration: 0.5 } }
    }

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0 }
    }

    return (
        <motion.div
            className="dashboard-container"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                padding: '0 8%',
                zIndex: 10,
                pointerEvents: 'none'
            }}
        >
            <div
                className="glass-panel"
                style={{
                    width: '420px',
                    height: '600px',
                    padding: '40px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '30px',
                    pointerEvents: 'auto'
                }}
            >
                <motion.div variants={itemVariants} className="logo-section">
                    <h1 className="glowing-text" style={{ fontSize: '2.5rem', marginBottom: '4px' }}>ECHO</h1>
                    <h2 style={{ fontSize: '1.2rem', color: '#ff00ea', letterSpacing: '8px' }}>RUSH 3D</h2>
                </motion.div>

                <motion.div variants={itemVariants} className="nav-section" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <button className="cyber-button" onClick={() => onStart('normal')} style={{ width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span>START GAME</span>
                        <Play size={18} fill="currentColor" />
                    </button>

                    <button className="cyber-button" style={{ width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span>LEADERBOARD</span>
                        <Trophy size={18} />
                    </button>

                    <button className="cyber-button" style={{ width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span>SETTINGS</span>
                        <Settings size={18} />
                    </button>

                    <button className="cyber-button" style={{ width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span>PROFILE</span>
                        <User size={18} />
                    </button>
                </motion.div>

                <motion.div variants={itemVariants} className="stats-section" style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                        <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>HIGHSCORE</span>
                        <span style={{ fontSize: '1rem', color: '#00f2ff', fontWeight: '700' }}>{highScore}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>BEST COMBO</span>
                        <span style={{ fontSize: '1rem', color: '#ff00ea', fontWeight: '700' }}>42x</span>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="footer-section" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.7rem' }}>
                    <Music size={12} />
                    <span style={{ color: 'rgba(255,255,255,0.4)' }}>CURRENT TRACK: SYNTHWAVE DREAMS</span>
                </motion.div>
            </div>

            {/* Decorative element */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.3, scale: 1 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                style={{
                    position: 'absolute',
                    right: '10%',
                    bottom: '10%',
                    width: '300px',
                    height: '300px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                    zIndex: -1
                }}
            />
        </motion.div>
    )
}

export default Dashboard
