'use client';
import { Car, Bike } from 'lucide-react';
import type { Service } from '@/lib/types';

const AutoIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 17a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2h8v2z" />
    <path d="M18 11V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v6" />
    <path d="M6 11H2" />
    <path d="M22 11h-4" />
    <path d="M7 19H5" />
    <path d="M19 19h-2" />
    <path d="m9 5 3 6 3-6" />
  </svg>
);

type VehicleIconProps = {
  service: Service['id'];
  className?: string;
};

export default function VehicleIcon({ service, className }: VehicleIconProps) {
  const iconProps = {
    className: `h-8 w-8 bg-primary text-primary-foreground p-1.5 rounded-full shadow-lg ${className}`
  };
  
  switch (service) {
    case 'Bike':
      return <Bike {...iconProps} />;
    case 'Auto':
      return <AutoIcon {...iconProps} />;
    case 'Cab':
      return <Car {...iconProps} />;
    default:
      return null;
  }
}
