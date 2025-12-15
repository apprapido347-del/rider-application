'use client';
import Image from 'next/image';
import VehicleIcon from './VehicleIcon';
import type { Service } from '@/lib/types';
import { useEffect, useState } from 'react';

type MapProps = {
  stage: 'idle' | 'searching' | 'selecting_service' | 'finding_captain' | 'in_ride' | 'trip_summary';
  selectedService?: Service['id'] | null;
};

const vehicles = [
  { id: 1, type: 'Bike' as const, position: { top: '20%', left: '30%' } },
  { id: 2, type: 'Auto' as const, position: { top: '40%', left: '70%' } },
  { id: 3, type: 'Cab' as const, position: { top: '65%', left: '25%' } },
  { id: 4, type: 'Bike' as const, position: { top: '75%', left: '80%' } },
];

export default function Map({ stage, selectedService }: MapProps) {
  const [captainPosition, setCaptainPosition] = useState({ x: 80, y: 80 });

  useEffect(() => {
    let animationFrameId: number;
    if (stage === 'in_ride') {
      const animate = () => {
        setCaptainPosition(prev => ({
          x: Math.max(50, prev.x - 0.1),
          y: Math.max(50, prev.y - 0.1),
        }));
        animationFrameId = requestAnimationFrame(animate);
      };
      animationFrameId = requestAnimationFrame(animate);
    } else {
      setCaptainPosition({ x: 80, y: 80 });
    }
    return () => cancelAnimationFrame(animationFrameId);
  }, [stage]);

  const showRoute = ['selecting_service', 'finding_captain', 'in_ride'].includes(stage);
  const showCaptain = stage === 'in_ride';

  return (
    <div className="relative h-full w-full bg-secondary/30">
      <Image
        src="https://picsum.photos/seed/map/1200/1200"
        alt="Map placeholder"
        fill
        sizes="100vw"
        style={{ objectFit: 'cover' }}
        className="opacity-30"
        data-ai-hint="map background"
        priority
      />
      
      {/* User's location pin */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg"></div>
        <div className="w-8 h-8 bg-blue-500/20 rounded-full absolute -top-2 -left-2 animate-ping"></div>
      </div>

      {/* Nearby vehicles */}
      {stage === 'idle' && vehicles.map(vehicle => (
        <div key={vehicle.id} className="absolute" style={vehicle.position}>
            <VehicleIcon service={vehicle.type} />
        </div>
      ))}
      
      {/* Simulated Route */}
      {showRoute && (
          <svg className="absolute inset-0 w-full h-full" >
              <line 
                x1="50%" y1="50%" 
                x2="80%" y2="80%"
                stroke="hsl(var(--foreground))" 
                strokeWidth="4"
                strokeDasharray="8 8"
                />
             <circle cx="80%" cy="80%" r="8" fill="hsl(var(--primary))" />
          </svg>
      )}

      {/* Captain's vehicle */}
      {showCaptain && selectedService && (
        <div className="absolute transition-all duration-1000 ease-linear" style={{ top: `${captainPosition.y}%`, left: `${captainPosition.x}%` }}>
            <VehicleIcon service={selectedService} />
        </div>
      )}
    </div>
  );
}
