import React, { useRef, useState, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, MeshWobbleMaterial, MeshDistortMaterial, Trail, Points, PointMaterial, Text } from '@react-three/drei'
import * as THREE from 'three'
import { soundEngine } from './soundEngine'
import gsap from 'gsap'

const KEY_CFG = {
    'A': { freq: 262, color: '#ff5050', pos: [-4.5, 0, 0] },
    'S': { freq: 330, color: '#50dc78', pos: [-1.5, 0, 0] },
    'D': { freq: 392, color: '#50a0ff', pos: [1.5, 0, 0] },
    'F': { freq: 523, color: '#ffd23c', pos: [4.5, 0, 0] }
}

const Node = ({ name, active, pressed, wrong, t }) => {
    const meshRef = useRef()
    const cfg = KEY_CFG[name]

    useFrame((state) => {
        if (active) {
            const s = 1 + Math.sin(state.clock.elapsedTime * 10) * 0.1
            meshRef.current.scale.set(s, s, s)
        } else {
            meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1)
        }
    })

    let color = cfg.color
    if (active) color = '#ffffff'
    if (pressed) color = '#ffffff'
    if (wrong) color = '#ff0000'

    return (
        <group position={cfg.pos}>
            <mesh ref={meshRef}>
                <octahedronGeometry args={[1, 0]} />
                <MeshDistortMaterial
                    distort={active ? 0.3 : 0}
                    speed={active ? 5 : 0}
                    color={color}
                    emissive={color}
                    emissiveIntensity={active || pressed ? 1.5 : 0.2}
                    roughness={0}
                    transparent
                    opacity={0.8}
                />
            </mesh>

            {/* Glow effect */}
            <pointLight
                intensity={active || pressed ? 2 : 0.2}
                distance={5}
                color={cfg.color}
            />

            {/* Label above */}
            <Float speed={5} rotationIntensity={0.5} floatIntensity={0.5}>
                <Text
                    position={[0, 2.5, 0]}
                    fontSize={1.2}
                    color={active ? '#ffffff' : cfg.color}
                    font="https://fonts.gstatic.com/s/orbitron/v30/yMJRMI_7SxBqY0Y09e5P4zJmR_Wk4A.woff"
                    textAlign="center"
                    anchorX="center"
                    anchorY="middle"
                >
                    {name}
                </Text>
            </Float>
        </group>
    )
}

const Scene3D = ({ gameState, onScore, onCombo, onLifeUpdate, onGameOver }) => {
    const [currentKey, setCurrentKey] = useState(null)
    const [pressedKey, setPressedKey] = useState(null)
    const [wrongKey, setWrongKey] = useState(null)
    const lastTime = useRef(0)
    const timer = useRef(null)
    const speed = useRef(2.4)

    const keys = ['A', 'S', 'D', 'F']

    const nextRound = () => {
        const k = keys[Math.floor(Math.random() * keys.length)]
        setCurrentKey(k)
        setPressedKey(null)
        setWrongKey(null)
        soundEngine.playNote(KEY_CFG[k].freq)

        // Set timer
        if (timer.current) clearTimeout(timer.current)
        timer.current = setTimeout(() => {
            handleTimeout()
        }, speed.current * 1000)
    }

    const handleTimeout = () => {
        soundEngine.playFail()
        onLifeUpdate(l => {
            if (l <= 1) onGameOver()
            return l - 1
        })
        onCombo(0)
        nextRound()
    }

    const handleInput = (k) => {
        if (gameState !== 'playing') return

        if (k === currentKey) {
            soundEngine.playWin()
            onScore(120)
            onCombo(c => c + 1)
            setPressedKey(k)
            speed.current = Math.max(0.75, speed.current - 0.05)

            // Visual feedback via GSAP
            gsap.to(cameraRef.current.position, {
                z: 18,
                duration: 0.1,
                yoyo: true,
                repeat: 1
            })

            setTimeout(nextRound, 300)
        } else {
            soundEngine.playFail()
            setWrongKey(k)
            onLifeUpdate(l => {
                if (l <= 1) onGameOver()
                return l - 1
            })
            onCombo(0)
            setTimeout(nextRound, 500)
        }

        if (timer.current) clearTimeout(timer.current)
    }

    const cameraRef = useRef()
    useFrame((state) => {
        cameraRef.current = state.camera
        state.camera.position.x = Math.sin(state.clock.elapsedTime * 0.2) * 2
        state.camera.lookAt(0, 0, 0)
    })

    useEffect(() => {
        if (gameState === 'playing') {
            setCurrentKey(null)
            setPressedKey(null)
            setWrongKey(null)
            speed.current = 2.4
            nextRound()
        } else if (gameState === 'intro' || gameState === 'gameover') {
            if (timer.current) clearTimeout(timer.current)
            setCurrentKey(null)
            setPressedKey(null)
            setWrongKey(null)
        }

        return () => {
            if (timer.current) clearTimeout(timer.current)
        }
    }, [gameState])

    useEffect(() => {
        const handleKeyDown = (e) => {
            const keyMap = { 'a': 'A', 's': 'S', 'd': 'D', 'f': 'F' }
            const k = keyMap[e.key.toLowerCase()]
            if (k) handleInput(k)
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [currentKey, gameState])

    return (
        <>
            <group position={[0, -2, 0]}>
                {/* Track */}
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
                    <planeGeometry args={[20, 100]} />
                    <meshStandardMaterial
                        color="#050510"
                        metalness={0.8}
                        roughness={0.2}
                        emissive="#001122"
                    />
                </mesh>

                {/* Grid lines */}
                <gridHelper args={[20, 20, 0x00f2ff, 0x111122]} position={[0, -0.9, 0]} />

                {/* Nodes */}
                {keys.map(k => (
                    <Node
                        key={k}
                        name={k}
                        active={currentKey === k}
                        pressed={pressedKey === k}
                        wrong={wrongKey === k}
                    />
                ))}
            </group>

            {/* Background elements */}
            <Points count={1000}>
                <PointMaterial
                    transparent
                    vertexColors
                    size={0.15}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </>
    )
}

export default Scene3D
