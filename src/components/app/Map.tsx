'use client';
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
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124413.9877478676!2d77.51860882772594!3d12.96998634914164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sus!4v1716382582193!5m2!1sen!2sus"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={false}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="opacity-40 grayscale"
      ></iframe>
      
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
          <svg className="absolute inset-0 w-full h-full pointer-events-none" >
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
        <div className="absolute transition-all duration-1000 ease-linear pointer-events-none" style={{ top: `${captainPosition.y}%`, left: `${captainPosition.x}%` }}>
            <VehicleIcon service={selectedService} />
        </div>
      )}
    </div>
  );
}
