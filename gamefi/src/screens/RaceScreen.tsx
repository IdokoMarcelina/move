import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore, Car } from '../store/useAppStore'
import { Zap, Shield, Cpu, Timer, Flag, Award, Gauge, Navigation, Car as CarIcon } from 'lucide-react'
import { cn } from '../lib/utils'

export const RaceScreen = ({
    car,
    onChangeCar
}: {
    car: Car,
    onChangeCar: () => void
}) => {
    const canvasRef = React.useRef<HTMLCanvasElement>(null)
    const imageRefs = React.useRef<Record<string, HTMLImageElement>>({})
    const [gameState, setGameState] = React.useState<'idle' | 'countdown' | 'racing' | 'finished'>('idle')
    const [countdown, setCountdown] = React.useState(3)
    const [raceDistance, setRaceDistance] = React.useState(0) // in Meters
    const [totalDistance, setTotalDistance] = React.useState(2500) // Default 2.5 KM
    const [results, setResults] = React.useState<{ winner: string, position: number } | null>(null)
    const { updateBalance } = useAppStore()

    const RACE_DURATION = (totalDistance / 2500) * 12000 // Scale duration with distance
    const startTimeRef = React.useRef<number>(0)

    // Preload Images
    React.useEffect(() => {
        const carImage = new Image()
        carImage.src = getCarImageUrl(car.brand)
        imageRefs.current['player'] = carImage

        const rivalImage = new Image()
        rivalImage.src = getCarImageUrl('Lamborghini') // Static rival for now
        imageRefs.current['rival'] = rivalImage
    }, [car])

    React.useEffect(() => {
        if (gameState === 'countdown') {
            const timer = setInterval(() => {
                setCountdown((prev: number) => {
                    if (prev <= 1) {
                        clearInterval(timer)
                        setGameState('racing')
                        startTimeRef.current = Date.now()
                        return 0
                    }
                    return prev - 1
                })
            }, 1000)
            return () => clearInterval(timer)
        }
    }, [gameState])

    React.useEffect(() => {
        if (gameState !== 'racing') return

        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let animationFrameId: number

        const render = () => {
            const elapsed = Date.now() - startTimeRef.current
            const progress = Math.min(elapsed / RACE_DURATION, 1)
            const currentMeters = Math.floor(progress * totalDistance)
            setRaceDistance(currentMeters)

            // Clear Canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            // Vertical Track Background (Animated Offset)
            const offset = (elapsed * 0.8) % 80
            drawVerticalTrack(ctx, canvas, offset)

            // Vertical Positions
            // Track is vertical, so we move along Y axis. 0 is start (bottom), canvas.height is end (top)?
            // Actually easier to draw top-down: Y increasing is moving "down" the screen, but conceptually moving "up" the track.
            // Let's have the car stay central-ish and the track move, but we'll draw them moving up.

            const trackPadding = 100
            const trackWidth = canvas.width - (trackPadding * 2)

            // Players move "Up" (Y decreases)
            const playerX = canvas.width / 2 - 40
            const rivalX = canvas.width / 2 + 40

            const playerY = canvas.height - 150 - (progress * (canvas.height - 200))
            const rivalProgress = Math.min(progress * (0.92 + Math.random() * 0.16), 1)
            const rivalY = canvas.height - 150 - (rivalProgress * (canvas.height - 200))

            // Draw Finish Line (conceptually at the top)
            if (progress > 0.8) {
                ctx.strokeStyle = '#00f2ff'
                ctx.lineWidth = 10
                ctx.setLineDash([20, 10])
                ctx.beginPath()
                ctx.moveTo(trackPadding, 50)
                ctx.lineTo(canvas.width - trackPadding, 50)
                ctx.stroke()
                ctx.setLineDash([])
            }

            // Draw Cars using Images
            drawCarImage(ctx, playerX, playerY, 'player', car.name, '#00f2ff')
            drawCarImage(ctx, rivalX, rivalY, 'rival', 'Cyber Rival', '#ff00cc')

            if (progress >= 1) {
                setGameState('finished')
                const winner = rivalProgress < progress ? car.name : 'Cyber Rival'
                setResults({ winner, position: rivalProgress < progress ? 1 : 2 })
                if (winner === car.name) updateBalance(500)
                return
            }

            animationFrameId = requestAnimationFrame(render)
        }

        render()
        return () => cancelAnimationFrame(animationFrameId)
    }, [gameState, car, updateBalance])

    const drawVerticalTrack = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, offset: number) => {
        const trackPadding = 100
        // Asphalt
        ctx.fillStyle = '#0a0a0b'
        ctx.fillRect(trackPadding, 0, canvas.width - (trackPadding * 2), canvas.height)

        // Side Borders
        ctx.strokeStyle = 'rgba(0, 242, 255, 0.3)'
        ctx.lineWidth = 4
        ctx.beginPath()
        ctx.moveTo(trackPadding, 0)
        ctx.lineTo(trackPadding, canvas.height)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(canvas.width - trackPadding, 0)
        ctx.lineTo(canvas.width - trackPadding, canvas.height)
        ctx.stroke()

        // Dashed Center Line
        ctx.strokeStyle = 'white'
        ctx.lineWidth = 2
        ctx.setLineDash([40, 40])
        ctx.lineDashOffset = -offset
        ctx.beginPath()
        ctx.moveTo(canvas.width / 2, 0)
        ctx.lineTo(canvas.width / 2, canvas.height)
        ctx.stroke()
        ctx.setLineDash([])
    }

    const drawCarImage = (ctx: CanvasRenderingContext2D, x: number, y: number, key: string, name: string, color: string) => {
        const img = imageRefs.current[key]
        // Check if image is loaded AND not broken (naturalWidth > 0)
        if (img && img.complete && img.naturalWidth > 0) {
            // Draw Glow
            ctx.shadowBlur = 20
            ctx.shadowColor = color
            ctx.drawImage(img, x, y, 60, 100) // Vertical orientation
            ctx.shadowBlur = 0
        } else {
            // Fallback: Professional silhouette / box
            ctx.fillStyle = color
            ctx.globalAlpha = 0.2
            ctx.fillRect(x - 5, y - 5, 70, 110)
            ctx.globalAlpha = 1.0
            ctx.fillRect(x, y, 60, 100)

            // Add a small "Loading" or "Error" indicator
            ctx.fillStyle = 'white'
            ctx.font = '6px Space Grotesk'
            ctx.fillText('ASSET LOADING...', x + 30, y + 50)
        }

        // Name Tag
        ctx.fillStyle = 'white'
        ctx.font = '8px Space Grotesk'
        ctx.textAlign = 'center'
        ctx.fillText(name.toUpperCase(), x + 30, y - 10)
    }

    return (
        <div className="min-h-screen pt-32 pb-20 px-6 bg-[#050505] text-white overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                {/* Race Stats HUD */}
                <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <HUDCard icon={<Navigation size={18} />} label="DISTANCE" value={`${(raceDistance / 1000).toFixed(2)} KM`} sub={`${totalDistance / 1000} KM TOTAL`} />
                    <HUDCard icon={<Gauge size={18} />} label="SPEED" value={`${gameState === 'racing' ? Math.floor(240 + Math.random() * 60) : 0} KM/H`} sub="GEAR 7" />
                    <HUDCard icon={<Zap size={18} />} label="NITRO CORE" value="READY" sub="EST. GAIN +45%" active />
                    <HUDCard icon={<Timer size={18} />} label="LAP TIME" value="00:34.2" sub="BEST: 00:32.1" />
                </div>

                {/* Pre-race Controls */}
                {gameState === 'idle' && (
                    <div className="w-full flex flex-wrap items-center justify-between gap-6 mb-8 p-6 glass-panel border-white/5 bg-white/5 animate-in fade-in slide-in-from-top-4">
                        <div className="flex items-center gap-8">
                            <div className="flex flex-col gap-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Select Circuit Distance</span>
                                <div className="flex gap-2">
                                    {[1000, 2500, 5000].map((d) => (
                                        <button
                                            key={d}
                                            onClick={() => setTotalDistance(d)}
                                            className={cn(
                                                "px-4 py-2 text-xs font-black italic border transition-all",
                                                totalDistance === d
                                                    ? "bg-accent-cyan text-black border-accent-cyan"
                                                    : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
                                            )}
                                        >
                                            {d / 1000} KM
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={onChangeCar}
                                className="flex flex-col gap-2 items-start group"
                            >
                                <span className="text-[10px] font-black uppercase tracking-widest text-white/40 group-hover:text-accent-cyan transition-colors">Change Vehicle</span>
                                <div className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 group-hover:bg-white/10 transition-all">
                                    <CarIcon size={16} className="text-accent-cyan" />
                                    <span className="text-sm font-black italic uppercase">{car.name}</span>
                                </div>
                            </button>
                        </div>

                        <button
                            onClick={() => setGameState('countdown')}
                            className="btn-neon btn-neon-cyan px-12 py-4 text-black font-black italic tracking-widest uppercase hover:scale-105 transition-transform"
                        >
                            START RACE
                        </button>
                    </div>
                )}

                <div className="relative w-full max-w-4xl h-[700px] rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
                    <canvas
                        ref={canvasRef}
                        width={800}
                        height={700}
                        className="w-full h-full object-cover"
                    />

                    <AnimatePresence>
                        {gameState === 'countdown' && (
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 3, opacity: 0, filter: 'blur(10px)' }}
                                className="absolute inset-0 flex items-center justify-center z-20"
                            >
                                <div className="text-center">
                                    <p className="text-xs font-black tracking-[1em] text-accent-cyan mb-4 uppercase">Initializing Circuit</p>
                                    <span className="text-[180px] font-black italic text-white [text-shadow:0_0_50px_rgba(255,255,255,0.4)]">
                                        {countdown}
                                    </span>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatePresence>
                        {gameState === 'finished' && results && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="absolute inset-0 flex items-center justify-center z-30 bg-black/90 backdrop-blur-xl"
                            >
                                <div className="text-center px-12 py-16 glass-panel border-white/10">
                                    <motion.div
                                        initial={{ y: 20, scale: 0.8 }}
                                        animate={{ y: 0, scale: 1 }}
                                        className="inline-block p-6 rounded-full bg-accent-cyan/20 border border-accent-cyan/40 mb-8 shadow-neon-cyan"
                                    >
                                        <Award className="text-accent-cyan" size={64} />
                                    </motion.div>
                                    <h2 className="text-7xl font-black italic mb-2 tracking-tighter uppercase whitespace-nowrap">MISSION COMPLETE</h2>
                                    <p className="text-2xl font-bold text-white/50 mb-12">VICTOR: <span className="text-accent-cyan uppercase">{results.winner}</span></p>

                                    <div className="flex flex-col gap-4">
                                        <div className="flex justify-between items-center py-4 border-y border-white/5">
                                            <span className="text-xs font-black text-white/30 tracking-widest uppercase">Rewards</span>
                                            <span className="text-xl font-black italic text-accent-cyan">+500 RXT</span>
                                        </div>
                                        <button
                                            onClick={() => window.location.reload()}
                                            className="btn-neon btn-neon-cyan py-6 px-16 text-lg font-black tracking-widest uppercase mt-8"
                                        >
                                            RETURN TO BASE
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}

const HUDCard = ({ icon, label, value, sub, active }: { icon: any, label: string, value: string, sub: string, active?: boolean }) => (
    <div className="glass-panel p-5 border-white/5">
        <div className="flex items-center gap-3 mb-3 text-white/30">
            {icon}
            <p className="text-[10px] font-black uppercase tracking-[0.2em]">{label}</p>
        </div>
        <p className={cn("text-2xl font-black italic mb-1", active ? "text-accent-pink animate-pulse" : "text-white")}>{value}</p>
        <p className="text-[9px] font-bold text-white/20 uppercase tracking-widest">{sub}</p>
    </div>
)

const getCarImageUrl = (brand: string) => {
    const brandImages: Record<string, string> = {
        'Lamborghini': 'https://images.unsplash.com/photo-1544636331-e268592033c2?q=80&w=1974&auto=format&fit=crop',
        'BMW': 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=2070&auto=format&fit=crop',
        'Lexus': 'https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?q=80&w=1974&auto=format&fit=crop',
        'Toyota': 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop',
        'Beast': 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop',
        'Ferrari': 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=1974&auto=format&fit=crop',
        'Dodge': 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2083&auto=format&fit=crop',
    }
    return brandImages[brand] || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2083&auto=format&fit=crop'
}
