import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export const getCarImageUrl = (brand: string) => {
    const brandImages: Record<string, string> = {
        'Lamborghini': 'https://images.unsplash.com/photo-1544636331-e268592033c2?q=80&w=1974&auto=format&fit=crop',
        'BMW': 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=2070&auto=format&fit=crop',
        'Lexus': 'https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?q=80&w=1974&auto=format&fit=crop',
        'Toyota': 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop',
        'Beast': 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop',
        'Ferrari': 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=1974&auto=format&fit=crop',
        'Nissan': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop',
        'Porsche': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop',
        'Audi': 'https://images.unsplash.com/photo-1606148632349-54319b3eaa91?q=80&w=2070&auto=format&fit=crop',
        'McLaren': 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=1974&auto=format&fit=crop',
        'Dodge': 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2083&auto=format&fit=crop',
        'Subaru': 'https://images.unsplash.com/photo-1562911791-c7a97b729ec5?q=80&w=1974&auto=format&fit=crop',
        'Tesla': 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=2071&auto=format&fit=crop',
        'Ford': 'https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=2069&auto=format&fit=crop',
        'Honda': 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=2070&auto=format&fit=crop',
        'Bugatti': 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=2070&auto=format&fit=crop',
        'Aston Martin': 'https://images.unsplash.com/photo-1600706432502-77a0e2e327fc?q=80&w=1974&auto=format&fit=crop',
        'Mercedes': 'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?q=80&w=1974&auto=format&fit=crop',
        'Lotus': 'https://images.unsplash.com/photo-1594731802114-035546059630?q=80&w=1974&auto=format&fit=crop',
        'Rover': 'https://images.unsplash.com/photo-1546422904-90eab23c3d7e?q=80&w=2072&auto=format&fit=crop',
    }
    return brandImages[brand] || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2083&auto=format&fit=crop'
}
