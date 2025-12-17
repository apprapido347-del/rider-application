'use client';
import VehicleIcon from './VehicleIcon';
import type { Ride, Service } from '@/lib/types';
import { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';

type MapProps = {
  stage: 'idle' | 'searching' | 'selecting_service' | 'finding_captain' | 'in_ride' | 'trip_summary';
  activeRide?: Ride | null;
  selectedService?: Service['id'];
  center?: google.maps.LatLngLiteral | null;
  onCenterChange?: () => void;
};

type Vehicle = {
  id: number;
  type: Service['id'];
  position: { top: number; left: number; };
  rotation: number;
};

const initialVehicles: Vehicle[] = [
  { id: 1, type: 'Bike', position: { top: 20, left: 30 }, rotation: 45 },
  { id: 2, type: 'Auto', position: { top: 40, left: 70 }, rotation: 120 },
  { id: 3, type: 'Cab', position: { top: 65, left: 25 }, rotation: 270 },
  { id: 4, type: 'Bike', position: { top: 75, left: 80 }, rotation: 0 },
  { id: 5, type: 'Bike', position: { top: 55, left: 55 }, rotation: 180 },
  { id: 6, type: 'Auto', position: { top: 85, left: 40 }, rotation: 220 },
  { id: 7, type: 'Cab', position: { top: 15, left: 60 }, rotation: 90 },
];

const CAPTAIN_START_POS = { x: 80, y: 80 };
const PICKUP_POS = { x: 50, y: 50 };
const DESTINATION_POS = { x: 20, y: 20 };


export default function Map({ stage, activeRide, selectedService, center, onCenterChange }: MapProps) {
  const [captainPosition, setCaptainPosition] = useState({ x: CAPTAIN_START_POS.x, y: CAPTAIN_START_POS.y });
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const mapRef = useRef<google.maps.Map | null>(null);

  useEffect(() => {
    // Simulate real-time vehicle movement for idle stage
    const movementInterval = setInterval(() => {
      if (stage === 'idle' || stage === 'selecting_service') {
        setVehicles(prevVehicles =>
          prevVehicles.map(v => {
            const moveX = (Math.random() - 0.5) * 0.5;
            const moveY = (Math.random() - 0.5) * 0.5;
            return {
              ...v,
              position: {
                top: Math.max(10, Math.min(90, v.position.top + moveY)),
                left: Math.max(10, Math.min(90, v.position.left + moveX)),
              },
              rotation: (v.rotation + (Math.random() - 0.5) * 10) % 360,
            };
          })
        );
      }
    }, 2000); // Update every 2 seconds

    return () => clearInterval(movementInterval);
  }, [stage]);


  useEffect(() => {
    let animationFrameId: number;

    const animateToPickup = () => {
      setCaptainPosition(prev => {
        const dx = PICKUP_POS.x - prev.x;
        const dy = PICKUP_POS.y - prev.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 1) {
           if (activeRide?.status === 'ACCEPTED') {
            // Arrived at pickup, can update status here in a real app
           }
           animationFrameId = requestAnimationFrame(animateToDestination);
           return prev;
        }
        return {
          x: prev.x + dx * 0.01,
          y: prev.y + dy * 0.01,
        };
      });
      animationFrameId = requestAnimationFrame(animateToPickup);
    };
    
    const animateToDestination = () => {
        setCaptainPosition(prev => {
            const dx = DESTINATION_POS.x - prev.x;
            const dy = DESTINATION_POS.y - prev.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < 1) {
                cancelAnimationFrame(animationFrameId); // Reached destination
                return prev;
            }
            return {
            x: prev.x + dx * 0.01,
            y: prev.y + dy * 0.01,
            };
        });
        animationFrameId = requestAnimationFrame(animateToDestination);
    };

    if (stage === 'in_ride' && activeRide) {
       if (activeRide.status === 'ACCEPTED' || activeRide.status === 'ARRIVED') {
            animationFrameId = requestAnimationFrame(animateToPickup);
       } else if (activeRide.status === 'STARTED') {
            animationFrameId = requestAnimationFrame(animateToDestination);
       }
    } else {
      // Reset captain position when not in a ride
      setCaptainPosition({ x: CAPTAIN_START_POS.x, y: CAPTAIN_START_POS.y });
    }
    return () => cancelAnimationFrame(animationFrameId);
  }, [stage, activeRide]);

  useEffect(() => {
    if (mapRef.current && center) {
        mapRef.current.panTo(center);
        onCenterChange?.();
    }
  }, [center, onCenterChange]);


  const showPickupToDestinationRoute = ['selecting_service', 'finding_captain', 'in_ride'].includes(stage);
  const showCaptain = stage === 'in_ride' && activeRide;
  
  const showNearbyVehicles = stage === 'idle' || stage === 'selecting_service';
  const filteredVehicles = showNearbyVehicles 
    ? vehicles.filter(v => stage === 'idle' || v.type === selectedService) 
    : [];
    
  const getStatusText = () => {
      if (!activeRide || stage !== 'in_ride') return null;

      switch(activeRide.status) {
          case 'ACCEPTED':
              return 'Captain is arriving in ~5 min';
          case 'ARRIVED':
              return 'Captain has arrived at your pickup location';
          case 'STARTED':
               return 'You are on your way';
          default:
              return null;
      }
  }
  const statusText = getStatusText();


  return (
    <div className="relative h-full w-full">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124413.9877478676!2d77.51860882772594!3d12.96998634914164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sus!4v1716382582193!5m2!1sen!2sus"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={false}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={cn((stage === 'idle' || stage === 'selecting_service') ? '' : 'grayscale opacity-80')}
      ></iframe>
      
      {/* User's location pin (Pickup) */}
      <div className={cn("absolute z-20", stage === 'searching' ? 'hidden' : '', {
          'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2': !showCaptain,
          'top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2': showCaptain && (activeRide?.status === 'ACCEPTED' || activeRide?.status === 'ARRIVED'),
          'top-[20%] left-[20%] -translate-x-1/2 -translate-y-1/2': showCaptain && activeRide?.status === 'STARTED'
      })}>
        <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
        <div className="w-8 h-8 bg-green-500/20 rounded-full absolute -top-2 -left-2 animate-ping"></div>
      </div>

      {/* Destination selection pin */}
      {stage === 'searching' && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[100%] z-20 pointer-events-none">
            <div className="flex flex-col items-center">
                <div className="p-2 bg-red-500 text-white rounded-md text-xs font-bold shadow-lg">Drop</div>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#ef4444" className="-mt-1">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
            </div>
        </div>
      )}

      {/* Nearby vehicles */}
      {showNearbyVehicles && filteredVehicles.map(vehicle => (
        <div
          key={vehicle.id}
          className="absolute transition-all duration-2000 ease-linear z-20"
          style={{ 
            top: `${vehicle.position.top}%`, 
            left: `${vehicle.position.left}%`,
            transform: `rotate(${vehicle.rotation}deg)`
          }}
        >
          <VehicleIcon service={vehicle.type} />
        </div>
      ))}
      
      {/* Simulated Route */}
      {showPickupToDestinationRoute && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" >
              <line 
                x1={`${PICKUP_POS.x}%`} y1={`${PICKUP_POS.y}%`} 
                x2={`${DESTINATION_POS.x}%`} y2={`${DESTINATION_POS.y}%`}
                stroke="hsl(var(--foreground))" 
                strokeWidth="4"
                strokeDasharray="8 8"
                />
             <circle cx={`${DESTINATION_POS.x}%`} cy={`${DESTINATION_POS.y}%`} r="8" fill="hsl(var(--primary))" />
          </svg>
      )}

      {/* Captain's vehicle */}
      {showCaptain && (
        <div className="absolute transition-all duration-100 ease-linear pointer-events-none z-20" style={{ top: `${captainPosition.y}%`, left: `${captainPosition.x}%` }}>
            <VehicleIcon service={activeRide!.service} />
        </div>
      )}

      {/* Status Text on Map */}
       {statusText && (
        <div 
          className="absolute z-20 bg-background/80 backdrop-blur-sm p-2 px-4 rounded-full shadow-lg font-semibold"
          style={{
            top: `calc(${captainPosition.y}% - 50px)`,
            left: '50%',
            transform: `translateX(-50%)`,
            transition: 'top 0.1s linear'
          }}
        >
          {statusText}
        </div>
      )}
    </div>
  );
}
