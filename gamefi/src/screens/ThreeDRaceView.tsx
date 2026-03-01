// @ts-nocheck
import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, PerspectiveCamera, Text } from '@react-three/drei'
import * as THREE from 'three'
import { getCarImageUrl } from '../lib/utils'

function Road({ speed }: { speed: number }) {
    const roadRef = useRef<THREE.Mesh>(null!)

    const texture = useMemo(() => {
        const size = 512
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')!

        ctx.fillStyle = '#111'
        ctx.fillRect(0, 0, size, size)

        for (let i = 0; i < 5000; i++) {
            ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`
            ctx.fillRect(Math.random() * size, Math.random() * size, 1, 1)
        }

        ctx.fillStyle = '#00f2ff'
        ctx.fillRect(0, 0, 20, size)
        ctx.fillRect(size - 20, 0, 20, size)

        ctx.fillStyle = '#fff'
        ctx.fillRect(size / 2 - 5, 50, 10, 100)
        ctx.fillRect(size / 2 - 5, 250, 10, 100)
        ctx.fillRect(size / 2 - 5, 450, 10, 100)

        const tex = new THREE.CanvasTexture(canvas)
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping
        tex.repeat.set(1, 10)
        return tex
    }, [])

    useFrame((_state, delta) => {
        if (roadRef.current) {
            texture.offset.y -= delta * speed * 0.5
        }
    })

    return (
        <mesh ref={roadRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, -50]}>
            <planeGeometry args={[20, 200]} />
            <meshStandardMaterial map={texture} roughness={0.8} metalness={0.2} />
        </mesh>
    )
}

function Car3D({ url, position, color, name, isPlayer }: { url: string, position: [number, number, number], color: string, name: string, isPlayer?: boolean }) {
    const spriteRef = useRef<THREE.Group>(null!)
    const texture = useMemo(() => new THREE.TextureLoader().load(url), [url])

    useFrame((state) => {
        if (spriteRef.current && !isPlayer) {
            spriteRef.current.position.x += Math.sin(state.clock.elapsedTime) * 0.005
        }
    })

    return (
        <group ref={spriteRef} position={position}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, 0]}>
                <planeGeometry args={[3, 5]} />
                <meshBasicMaterial color={color} transparent opacity={0.2} />
            </mesh>

            <sprite scale={[4, 2.5, 1]}>
                <spriteMaterial map={texture} />
            </sprite>

            <Text
                position={[0, 2, 0]}
                fontSize={0.3}
                color="white"
            >
                {name.toUpperCase()}
            </Text>
        </group>
    )
}

function EnvironmentDecor() {
    return (
        <>
            {Array.from({ length: 10 }).map((_, i) => (
                <React.Fragment key={i}>
                    <mesh position={[-12, 5, -i * 20]}>
                        <cylinderGeometry args={[0.1, 0.1, 10]} />
                        <meshBasicMaterial color="#00f2ff" />
                        <pointLight distance={15} intensity={5} color="#00f2ff" />
                    </mesh>
                    <mesh position={[12, 5, -i * 20]}>
                        <cylinderGeometry args={[0.1, 0.1, 10]} />
                        <meshBasicMaterial color="#ff00cc" />
                        <pointLight distance={15} intensity={5} color="#ff00cc" />
                    </mesh>
                </React.Fragment>
            ))}
        </>
    )
}

export const ThreeDRaceView = ({
    playerCar,
    rivalCar,
    progress,
    gameState
}: {
    playerCar: any,
    rivalCar: any,
    progress: number,
    gameState: string
}) => {
    const speed = gameState === 'racing' ? 5 : 0
    const rivalZ = -10 - (progress * 50)

    return (
        <div className="w-full h-full bg-black">
            <Canvas shadows>
                <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={75} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <Road speed={speed} />
                <EnvironmentDecor />

                <Car3D
                    url={getCarImageUrl(playerCar.brand)}
                    position={[0, 0.5, 0]}
                    color="#00f2ff"
                    name={playerCar.name}
                    isPlayer
                />

                <Car3D
                    url={getCarImageUrl(rivalCar.brand)}
                    position={[2, 0.5, rivalZ]}
                    color="#ff00cc"
                    name={rivalCar.name}
                />

                <fog attach="fog" args={['#000', 10, 100]} />
            </Canvas>
        </div>
    )
}
