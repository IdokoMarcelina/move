import * as React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore, Car } from '../store/useAppStore'
import { Plus, Zap, Gauge, Crosshair, Cpu, Check, ShoppingCart, Info, TrendingUp } from 'lucide-react'
import { cn } from '../lib/utils'

export const Garage = ({ onRace }: { onRace: (car: Car) => void }) => {
    const { cars, balance, addCar } = useAppStore()
    const [filter, setFilter] = React.useState<'All' | 'Legendary' | 'Epic' | 'Rare'>('All')
    const [selectedCar, setSelectedCar] = React.useState<Car | null>(cars[0])

    const filteredCars = filter === 'All' ? cars : cars.filter(c => c.rarity === filter)

    return (
        <div className="min-h-screen pt-32 pb-20 px-6 bg-[#050505] text-white">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 flex items-center justify-center border border-accent-cyan/20">
                                <TrendingUp className="text-accent-cyan" size={24} />
                            </div>
                            <h2 className="text-5xl font-black italic tracking-tighter uppercase whitespace-nowrap">Asset <span className="text-accent-cyan">Terminal</span></h2>
                        </div>
                        <p className="text-white/40 font-medium tracking-wide max-w-md">Manage your high-performance NFT fleet. Upgrade cores or acquire new models from the OneChain circuit.</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {['All', 'Legendary', 'Epic', 'Rare'].map((r) => (
                            <button
                                key={r}
                                onClick={() => setFilter(r as any)}
                                className={cn(
                                    "px-8 py-3 font-black text-xs tracking-[0.2em] uppercase transition-all duration-300",
                                    filter === r
                                        ? "bg-accent-cyan text-black"
                                        : "bg-white/5 border border-white/10 hover:bg-white/10"
                                )}
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Detailed View - Sticky Left */}
                    <div className="lg:col-span-5">
                        <AnimatePresence mode="wait">
                            {selectedCar && (
                                <motion.div
                                    key={selectedCar.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="sticky top-40 glass-panel p-8 border-white/5 overflow-hidden"
                                >
                                    {/* Brand Badge */}
                                    <div className="absolute top-0 right-0 px-8 py-3 bg-white/5 backdrop-blur-md rounded-bl-3xl border-l border-b border-white/10">
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-cyan">{selectedCar.brand}</p>
                                    </div>

                                    <div className="relative pt-8 mb-10 group">
                                        <img
                                            src={getCarImageUrl(selectedCar.brand)}
                                            alt={selectedCar.name}
                                            className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,242,255,0.2)] transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[80%] h-4 bg-accent-cyan/20 blur-xl rounded-full opacity-50" />
                                    </div>

                                    <div className="mb-10">
                                        <h3 className="text-4xl font-black italic mb-2 uppercase tracking-tighter">{selectedCar.name}</h3>
                                        <div className="flex items-center gap-4">
                                            <span className={cn(
                                                "px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest",
                                                selectedCar.rarity === 'Legendary' ? "bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20" : "bg-white/5 text-white/50 border border-white/10"
                                            )}>
                                                {selectedCar.rarity}
                                            </span>
                                            <p className="text-white/30 text-xs font-bold uppercase tracking-widest">Serial: #OX-2024-{(Number(selectedCar.id) * 13).toString(16).toUpperCase()}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-6 mb-12">
                                        <StatLine icon={<Zap size={16} />} label="Top Velocity" value={selectedCar.speed} color="cyan" />
                                        <StatLine icon={<Crosshair size={16} />} label="Torque Output" value={selectedCar.acceleration} color="cyan" />
                                        <StatLine icon={<Gauge size={16} />} label="G-Stabilization" value={selectedCar.handling} color="cyan" />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <button
                                            onClick={() => onRace(selectedCar)}
                                            className="btn-neon btn-neon-cyan py-5 text-sm font-black tracking-widest flex items-center justify-center gap-3"
                                        >
                                            <Zap fill="black" size={18} />
                                            DEPLOY NOW
                                        </button>
                                        <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-black tracking-widest text-sm uppercase">
                                            <Cpu size={18} />
                                            UPGRADE
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Grid View - Scrollable Right */}
                    <div className="lg:col-span-7">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredCars.map((car) => (
                                <div
                                    key={car.id}
                                    onClick={() => setSelectedCar(car)}
                                    className={cn(
                                        "glass-panel p-6 border-white/5 group relative cursor-pointer transition-all duration-500 overflow-hidden",
                                        selectedCar?.id === car.id ? "bg-accent-cyan/5 border-accent-cyan/30" : "hover:border-white/20 hover:bg-white/5"
                                    )}
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-accent-cyan mb-1">{car.brand}</p>
                                            <h4 className="text-lg font-black italic uppercase tracking-tight leading-none">{car.name}</h4>
                                        </div>
                                        <p className="text-xs font-black text-white/30 italic">Lvl 1</p>
                                    </div>

                                    <div className="h-32 flex items-center justify-center relative my-6">
                                        <img
                                            src={getCarImageUrl(car.brand)}
                                            alt={car.name}
                                            className={cn(
                                                "w-48 object-contain transition-all duration-500",
                                                selectedCar?.id === car.id ? "scale-110 drop-shadow-[0_10px_30px_rgba(0,242,255,0.3)]" : "opacity-60 scale-95"
                                            )}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                                        <div className="flex gap-2">
                                            <div className="flex flex-col">
                                                <span className="text-[8px] font-bold text-white/30 uppercase">SPD</span>
                                                <span className="text-xs font-black italic">{car.speed}</span>
                                            </div>
                                            <div className="flex flex-col pl-3 border-l border-white/10">
                                                <span className="text-[8px] font-bold text-white/30 uppercase">ACC</span>
                                                <span className="text-xs font-black italic">{car.acceleration}</span>
                                            </div>
                                        </div>
                                        <p className="text-sm font-black italic text-accent-cyan">{car.price} RXT</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

const StatLine = ({ icon, label, value, color }: { icon: any, label: string, value: number, color: 'cyan' | 'pink' }) => (
    <div>
        <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-3">
                <div className="text-white/40">{icon}</div>
                <span className="text-[10px] font-black tracking-widest uppercase text-white/60">{label}</span>
            </div>
            <span className="text-xs font-black italic">{value}/100</span>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${value}%` }}
                className={cn(
                    "h-full rounded-full",
                    color === 'cyan' ? "bg-accent-cyan shadow-neon-cyan" : "bg-accent-pink shadow-neon-pink"
                )}
            />
        </div>
    </div>
)

// Helper to map brands to actual high-end car images
const getCarImageUrl = (brand: string) => {
    const brandImages: Record<string, string> = {
        'Lamborghini': 'https://images.unsplash.com/photo-1544636331-e268592033c2?q=80&w=1974&auto=format&fit=crop',
        'BMW': 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=2070&auto=format&fit=crop',
        'Lexus': 'https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?q=80&w=1974&auto=format&fit=crop',
        'Toyota': 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop',
        'Beast': 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop', // SUV
        'Ferrari': 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=1974&auto=format&fit=crop',
        'Nissan': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop',
        'Porsche': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop',
        'Audi': 'https://images.unsplash.com/photo-1606148632349-54319b3eaa91?q=80&w=2070&auto=format&fit=crop',
        'McLaren': 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=1974&auto=format&fit=crop',
        'Dodge': 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2083&auto=format&fit=crop',
    }
    return brandImages[brand] || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2083&auto=format&fit=crop'
}
