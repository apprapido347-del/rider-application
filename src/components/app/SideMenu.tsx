'use client';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  History,
  Wallet,
  Settings,
  HelpCircle,
  Shield,
  Gift,
  Award,
  Power,
  Coins,
  Bell,
  CreditCard,
  MessageSquareQuote,
  Star as StarIcon,
} from 'lucide-react';
import type { Screen, User as UserType } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Separator } from '../ui/separator';

type SideMenuProps = {
  user: UserType | null;
  navigateTo: (screen: Screen) => void;
  onLogout: () => void;
  children: React.ReactNode;
};

const menuItems = [
  { screen: 'ride-history' as Screen, label: 'My Rides', icon: History },
  { screen: 'wallet' as Screen, label: 'Wallet', icon: Wallet },
  { screen: 'payments' as Screen, label: 'Payments', icon: CreditCard },
  { screen: 'my-rating' as Screen, label: 'My Rating', icon: StarIcon },
  { screen: 'notifications' as Screen, label: 'Notifications', icon: Bell },
  { screen: 'rewards' as Screen, label: 'My Rewards', icon: Award },
  { screen: 'refer' as Screen, label: 'Refer and Earn', icon: Gift },
  { screen: 'power-pass' as Screen, label: 'Power Pass', icon: Power },
  { screen: 'coins' as Screen, label: 'RIDER APP Coins', icon: Coins },
  { screen: 'safety' as Screen, label: 'Safety', icon: Shield },
  { screen: 'help' as Screen, label: 'Help', icon: HelpCircle },
  { screen: 'claims' as Screen, label: 'Claims', icon: MessageSquareQuote },
  { screen: 'settings' as Screen, label: 'Settings', icon: Settings },
];

export default function SideMenu({ user, navigateTo, onLogout, children }: SideMenuProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] sm:w-[350px] p-0">
        <SheetHeader>
          <div className="flex items-center gap-4 p-4 bg-secondary">
             <Avatar className="h-16 w-16">
                <AvatarImage src="https://picsum.photos/seed/user/100/100" alt={user?.name} data-ai-hint="person portrait"/>
                <AvatarFallback>{user?.name?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
            <div>
                <p className="text-xl font-bold">{user?.name}</p>
                <p className="text-sm text-muted-foreground">{user?.phone}</p>
            </div>
          </div>
        </SheetHeader>
        <Separator/>
        <div className="py-4 px-2 space-y-1">
          {menuItems.map(({ screen, label, icon: Icon }) => (
            <Button
              key={screen}
              variant="ghost"
              className="w-full justify-start text-base h-12"
              onClick={() => navigateTo(screen)}
            >
              <Icon className="mr-4 h-5 w-5 text-muted-foreground" />
              {label}
            </Button>
          ))}
        </div>
        <Separator/>
        <div className="p-2">
           <Button variant="ghost" className="w-full justify-start text-base h-12 text-destructive hover:text-destructive" onClick={onLogout}>
              Logout
            </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
