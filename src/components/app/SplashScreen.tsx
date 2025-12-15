import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function SplashScreen() {
    const logo = PlaceHolderImages.find((img) => img.id === 'rider-app-logo');
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-primary">
            <div className="flex flex-col items-center">
                {logo && (
                    <div className="bg-foreground rounded-full p-4">
                        <Image
                            src={logo.imageUrl}
                            alt={logo.description}
                            width={120}
                            height={120}
                            data-ai-hint={logo.imageHint}
                            className="rounded-full"
                        />
                    </div>
                )}
                <h1 className="text-4xl font-bold text-foreground mt-4">RIDER APP</h1>
                <p className="text-foreground/80 mt-2">Fast. Affordable. Safe.</p>
            </div>
        </div>
    );
}
