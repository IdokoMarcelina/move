import { create } from 'zustand'

export interface Car {
    id: string
    name: string
    brand: string
    speed: number
    acceleration: number
    handling: number
    rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary'
    image: string
    price: number
}

export interface Bet {
    id: string
    raceId: string
    amount: number
    prediction: string
    status: 'pending' | 'won' | 'lost'
}

interface AppState {
    walletAddress: string | null
    balance: number
    cars: Car[]
    bets: Bet[]
    setWallet: (address: string | null) => void
    addCar: (car: Car) => void
    addBet: (bet: Bet) => void
    updateBalance: (amount: number) => void
}

export const useAppStore = create<AppState>((set) => ({
    walletAddress: null,
    balance: 5000,
    cars: [
        { id: '1', brand: 'Lamborghini', name: 'Aventador SVJ', speed: 98, acceleration: 95, handling: 88, rarity: 'Legendary', image: '/cars/lambo.png', price: 2500 },
        { id: '2', brand: 'BMW', name: 'M4 Competition', speed: 88, acceleration: 85, handling: 92, rarity: 'Epic', image: '/cars/bmw.png', price: 1800 },
        { id: '3', brand: 'Lexus', name: 'LFA Nürburgring', speed: 92, acceleration: 82, handling: 96, rarity: 'Legendary', image: '/cars/lexus.png', price: 3000 },
        { id: '4', brand: 'Toyota', name: 'GR Supra V2', speed: 82, acceleration: 88, handling: 90, rarity: 'Epic', image: '/cars/toyota.png', price: 1500 },
        { id: '5', brand: 'Beast', name: 'Cyber SUV Alpha', speed: 75, acceleration: 70, handling: 65, rarity: 'Common', image: '/cars/suv.png', price: 800 },
        { id: '6', brand: 'Ferrari', name: 'SF90 Stradale', speed: 96, acceleration: 98, handling: 85, rarity: 'Legendary', image: '/cars/ferrari.png', price: 2800 },
        { id: '7', brand: 'Nissan', name: 'GT-R Nismo', speed: 90, acceleration: 92, handling: 88, rarity: 'Legendary', image: '/cars/nissan.png', price: 2200 },
        { id: '8', brand: 'Porsche', name: '911 GT3 RS', speed: 91, acceleration: 85, handling: 98, rarity: 'Legendary', image: '/cars/porsche.png', price: 2600 },
        { id: '9', brand: 'Audi', name: 'RS e-tron GT', speed: 85, acceleration: 94, handling: 82, rarity: 'Epic', image: '/cars/audi.png', price: 1700 },
        { id: '10', brand: 'McLaren', name: '720S Spider', speed: 95, acceleration: 90, handling: 91, rarity: 'Legendary', image: '/cars/mclaren.png', price: 2400 },
        { id: '11', brand: 'Dodge', name: 'Challenger SRT', speed: 85, acceleration: 95, handling: 60, rarity: 'Rare', image: '/cars/dodge.png', price: 1200 },
        { id: '12', brand: 'Subaru', name: 'WRX STI Custom', speed: 78, acceleration: 82, handling: 94, rarity: 'Rare', image: '/cars/subaru.png', price: 1100 },
        { id: '13', brand: 'Tesla', name: 'Roadster Gen2', speed: 100, acceleration: 100, handling: 75, rarity: 'Legendary', image: '/cars/tesla.png', price: 4000 },
        { id: '14', brand: 'Ford', name: 'GT Heritage', speed: 94, acceleration: 88, handling: 85, rarity: 'Legendary', image: '/cars/ford.png', price: 2100 },
        { id: '15', brand: 'Honda', name: 'NSX Type S', speed: 86, acceleration: 90, handling: 92, rarity: 'Epic', image: '/cars/honda.png', price: 1900 },
        { id: '16', brand: 'Bugatti', name: 'Chiron Pur Sport', speed: 99, acceleration: 99, handling: 80, rarity: 'Legendary', image: '/cars/bugatti.png', price: 5000 },
        { id: '17', brand: 'Aston Martin', name: 'Valkyrie AI', speed: 97, acceleration: 94, handling: 99, rarity: 'Legendary', image: '/cars/aston.png', price: 3500 },
        { id: '18', brand: 'Mercedes', name: 'AMG ONE', speed: 98, acceleration: 96, handling: 95, rarity: 'Legendary', image: '/cars/mercedes.png', price: 3800 },
        { id: '19', brand: 'Lotus', name: 'Evija Electric', speed: 95, acceleration: 98, handling: 93, rarity: 'Legendary', image: '/cars/lotus.png', price: 3200 },
        { id: '20', brand: 'Rover', name: 'Lunar Crawler SUV', speed: 60, acceleration: 50, handling: 70, rarity: 'Common', image: '/cars/rover.png', price: 500 }
    ],
    bets: [],
    setWallet: (address) => set({ walletAddress: address }),
    addCar: (car) => set((state) => ({ cars: [...state.cars, car] })),
    addBet: (bet) => set((state) => ({ bets: [...state.bets, bet] })),
    updateBalance: (amount) => set((state) => ({ balance: state.balance + amount })),
}))
