import * as React from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '../../store/useAppStore'
import { Wallet, Trophy, Car, Activity } from 'lucide-react'
import { cn } from '../../lib/utils'

export const Navbar = ({ onNavigate, currentScreen }: { onNavigate: (screen: string) => void, currentScreen: string }) => {
    const { walletAddress, balance, setWallet } = useAppStore()

    const connectWallet = () => {
        setWallet('0x71C...4f9')
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto glass-panel px-6 py-3 flex items-center justify-between border-white/5">
                <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => onNavigate('landing')}
                >
                    <div className="flex items-center text-2xl font-black italic tracking-tighter text-white uppercase group">
                        RA
                        <motion.div
                            whileHover={{ y: -2, scale: 1.1 }}
                            className="mx-0.5 text-accent-cyan"
                        >
                            <Car size={28} fill="currentColor" strokeWidth={1} />
                        </motion.div>
                        EX
                    </div>
                </div>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
                    <button
                        onClick={() => onNavigate('garage')}
                        className={cn("hover:text-accent-cyan transition-colors flex items-center gap-2", currentScreen === 'garage' && "text-accent-cyan")}
                    >
                        <ActivityIcon size={18} /> Garage
                    </button>
                    <button
                        onClick={() => onNavigate('leaderboard')}
                        className={cn("hover:text-accent-cyan transition-colors flex items-center gap-2", currentScreen === 'leaderboard' && "text-accent-cyan")}
                    >
                        <Trophy size={18} /> Leaderboard
                    </button>
                </div>

                <div className="flex items-center gap-4">
                    {walletAddress ? (
                        <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                            <div className="text-right">
                                <p className="text-[10px] text-white/50 uppercase font-bold">Balance</p>
                                <p className="text-sm font-bold text-accent-cyan">{balance} RXT</p>
                            </div>
                            <div className="w-px h-8 bg-white/10" />
                            <p className="text-sm font-bold text-white/90">{walletAddress}</p>
                        </div>
                    ) : (
                        <button
                            onClick={connectWallet}
                            className="btn-neon btn-neon-cyan flex items-center gap-2"
                        >
                            <Wallet size={18} />
                            Connect Wallet
                        </button>
                    )}
                </div>
            </div>
        </nav>
    )
}

const ActivityIcon = ({ size, className }: { size: number, className?: string }) => (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
)
