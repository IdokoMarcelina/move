import * as React from 'react'
import { useState } from 'react'
import { LandingPage } from './screens/LandingPage'
import { Garage } from './screens/Garage'
import { RaceScreen } from './screens/RaceScreen'
import { Navbar } from './components/ui/Navbar'
import { useAppStore, Car } from './store/useAppStore'

function App() {
    const [currentScreen, setCurrentScreen] = useState<'landing' | 'garage' | 'race' | 'betting' | 'leaderboard'>('landing')
    const [selectedCar, setSelectedCar] = useState<Car | null>(null)

    const { cars } = useAppStore()

    const handleStartRacing = () => {
        // Set first car as default and go straight to race
        if (cars.length > 0) {
            setSelectedCar(cars[0])
            setCurrentScreen('race')
        } else {
            setCurrentScreen('garage')
        }
    }

    const handleSelectCarForRace = (car: Car) => {
        setSelectedCar(car)
        setCurrentScreen('race')
    }

    const handleChangeCar = () => {
        setCurrentScreen('garage')
    }

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar
                onNavigate={(screen: any) => setCurrentScreen(screen)}
                currentScreen={currentScreen}
            />

            <main>
                {currentScreen === 'landing' && (
                    <LandingPage onStart={handleStartRacing} />
                )}

                {currentScreen === 'garage' && (
                    <Garage onRace={handleSelectCarForRace} />
                )}

                {currentScreen === 'race' && selectedCar && (
                    <RaceScreen
                        car={selectedCar}
                        onChangeCar={handleChangeCar}
                    />
                )}

                {(currentScreen === 'betting' || currentScreen === 'leaderboard') && (
                    <div className="pt-40 flex flex-col items-center justify-center text-center px-6">
                        <h2 className="text-4xl font-black italic text-accent-pink mb-4 uppercase">Coming Soon</h2>
                        <p className="text-white/50 max-w-md">The {currentScreen} module is being calibrated by AI. Deploying in the next update.</p>
                        <button
                            onClick={() => setCurrentScreen('landing')}
                            className="btn-neon btn-neon-cyan mt-8 px-8 py-3"
                        >
                            RETURN TO BASE
                        </button>
                    </div>
                )}
            </main>

            <div className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-neon opacity-20" />
        </div>
    )
}

export default App
