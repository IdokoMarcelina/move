import * as React from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Play, ShoppingBag, Zap, Shield, Cpu, ArrowDown, Wallet, MousePointer2, Trophy, Car } from 'lucide-react'

export const LandingPage = ({ onStart }: { onStart: () => void }) => {
    return (
        <div className="relative min-h-screen pt-32 overflow-hidden bg-[#050505] text-white">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full racing-grid-vertical" />
            </div>

            {/* Hero Glows */}
            <div className="absolute top-[20%] left-[-10%] w-[800px] h-[800px] bg-accent-cyan/10 blur-[180px] rounded-full animate-pulse pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-accent-pink/5 blur-[180px] rounded-full pointer-events-none" />

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-6 relative z-10 mb-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
                    {/* Left Column: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 mb-8">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-ping" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent-cyan">OneChain Protocol V2</span>
                        </div>

                        <h1 className="flex items-baseline flex-wrap gap-x-4 gap-y-2 mb-8 uppercase italic font-black tracking-tighter">
                            <div className="flex items-baseline gap-1 leading-none">
                                <span className="text-3xl md:text-5xl text-white">RACE</span>
                                <span className="text-3xl md:text-5xl text-accent-cyan">X</span>
                            </div>
                            <span className="text-base md:text-xl text-white/60 font-bold lowercase">
                                is not just a racing game.
                            </span>
                        </h1>

                        <p className="max-w-xl text-lg text-white/70 mb-12 font-medium leading-relaxed border-l-2 border-accent-cyan/30 pl-6">
                            It is a living, on-chain arena where players own intelligent racing machines,
                            compete in fast-paced matches, and earn real digital rewards through
                            skill, timing, and smart decision-making.
                        </p>

                        <div className="flex flex-wrap items-center gap-6">
                            <button
                                onClick={onStart}
                                className="btn-neon btn-neon-cyan px-10 py-5 text-lg"
                            >
                                <span className="flex items-center gap-3">
                                    <Play fill="black" size={20} />
                                    START GAME
                                </span>
                            </button>

                            <button
                                onClick={onStart}
                                className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black italic tracking-widest text-lg hover:bg-white/10 transition-all flex items-center gap-3"
                            >
                                <ShoppingBag size={20} />
                                GARAGE
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-16">
                            <FeatureMini icon={<Zap size={16} />} title="INSTANT" label="SETTLEMENT" />
                            <FeatureMini icon={<Shield size={16} />} title="OWNED" label="ASSETS" />
                            <FeatureMini icon={<Cpu size={16} />} title="NEURAL" label="COPILOT" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative z-10 w-full aspect-[4/3] group">
                            {/* Car image with fanned out mask for blending */}
                            <div className="absolute inset-0 bg-gradient-radial from-transparent to-[#050505] z-20 pointer-events-none" />
                            <img
                                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2083&auto=format&fit=crop"
                                alt="Challenger SRT"
                                className="w-full h-full object-cover opacity-80 transition-transform duration-1000 group-hover:scale-105"
                                style={{ maskImage: 'radial-gradient(circle, black 40%, transparent 80%)', WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 80%)' }}
                            />

                            {/* Subdued ambient glows instead of sharp borders */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent-cyan/5 blur-[120px] rounded-full pointer-events-none" />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* How to Play Section */}
            <section className="relative py-32 bg-white/[0.02] border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase mb-4">
                            HOW TO <span className="text-accent-cyan">PLAY</span>
                        </h2>
                        <p className="text-white/40 max-w-2xl mx-auto font-medium">Master the Neon City circuit in three simple steps. Connect, Select, and Dominate.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <InstructionCard
                            step="01"
                            icon={<Wallet className="text-accent-cyan" size={32} />}
                            title="CONNECT WALLET"
                            desc="Link your OneChain wallet to access your digital assets and rewards. Receive 5,000 RXT starting balance."
                        />
                        <InstructionCard
                            step="02"
                            icon={<MousePointer2 className="text-accent-cyan" size={32} />}
                            title="SELECT YOUR BEAST"
                            desc="Browse the 20+ luxury car catalog. Choose from BMW, Lexus, or the legendary Challenger SRT."
                        />
                        <InstructionCard
                            step="03"
                            icon={<Trophy className="text-accent-cyan" size={32} />}
                            title="WIN THE CIRCUIT"
                            desc="Execute the vertical race. Outpace rival AIs to earn RXT tokens and climb the global leaderboard."
                        />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center text-xl font-black italic tracking-tighter text-white uppercase group">
                        RA
                        <motion.div className="mx-0.5 text-accent-cyan">
                            <Car size={24} fill="currentColor" strokeWidth={1} />
                        </motion.div>
                        EX
                    </div>

                    <div className="text-white/30 text-xs font-black tracking-widest uppercase">
                        Built with <span className="text-accent-pink animate-pulse">❤</span> by <span className="text-white font-bold tracking-normal">Mimi</span>
                    </div>

                    <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-white/40">
                        <a href="#" className="hover:text-accent-cyan transition-colors">Terminals</a>
                        <a href="#" className="hover:text-accent-cyan transition-colors">Network</a>
                        <a href="#" className="hover:text-accent-cyan transition-colors">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}

const FeatureMini = ({ icon, title, label }: { icon: any, title: string, label: string }) => (
    <div className="flex items-center gap-3">
        <div className="text-accent-cyan">{icon}</div>
        <div>
            <p className="text-xs font-black italic uppercase leading-none text-white">{title}</p>
            <p className="text-[8px] font-bold text-white/30 uppercase tracking-tighter leading-none">{label}</p>
        </div>
    </div>
)

const InstructionCard = ({ step, icon, title, desc }: { step: string, icon: any, title: string, desc: string }) => (
    <div className="glass-panel p-10 border-white/5 relative group hover:border-accent-cyan/30 transition-all duration-500 overflow-hidden">
        <div className="absolute top-0 right-0 p-6 text-6xl font-black italic text-white/5 group-hover:text-accent-cyan/10 transition-colors">
            {step}
        </div>
        <div className="mb-8 p-4 w-fit rounded-2xl bg-white/5 border border-white/10 group-hover:border-accent-cyan/40 transition-colors">
            {icon}
        </div>
        <h3 className="text-2xl font-black italic mb-4 uppercase tracking-tight">{title}</h3>
        <p className="text-sm font-medium text-white/40 leading-relaxed group-hover:text-white/60 transition-colors">{desc}</p>
    </div>
)
