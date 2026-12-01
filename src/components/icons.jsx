import {
  Archive,
  ArchiveRestore,
  Search,
  Bell,
  Menu,
  ChevronLeft,
  Wifi,
  Pencil,
  Plus,
  Gauge,
  Home,
  MapPinOff,
  MapPin,
  BatteryMedium,
  BarChart2,
} from 'lucide-react';
import { PiCowLight } from 'react-icons/pi';

// Ícones da aplicação vêm do lucide-react (lib tipo Icons8/Feather: traço fino,
// pontas arredondadas). O traço padrão da lib (2) é mais grosso que o resto da
// UI, então achatamos para 1.6 pra manter a mesma leveza visual em todo lugar.
const STROKE = 1.6;

export function SearchIcon({ className = 'h-4 w-4' }) {
  return <Search className={className} strokeWidth={STROKE} />;
}

export function BellIcon({ className = 'h-4 w-4' }) {
  return <Bell className={className} strokeWidth={STROKE} />;
}

export function MenuIcon({ className = 'h-4 w-4' }) {
  return <Menu className={className} strokeWidth={STROKE} />;
}

export function BackIcon({ className = 'h-4 w-4' }) {
  return <ChevronLeft className={className} strokeWidth={STROKE} />;
}

export function SensorIcon({ className = 'h-4 w-4' }) {
  return <Wifi className={className} strokeWidth={STROKE} />;
}

export function EditIcon({ className = 'h-4 w-4' }) {
  return <Pencil className={className} strokeWidth={STROKE} />;
}

export function ArchiveIcon({ className = 'h-4 w-4' }) {
  return <Archive className={className} strokeWidth={STROKE} />;
}

export function RestoreIcon({ className = 'h-4 w-4' }) {
  return <ArchiveRestore className={className} strokeWidth={STROKE} />;
}

export function HomeIcon({ className = 'h-4 w-4' }) {
  return <Home className={className} strokeWidth={STROKE} />;
}

export function PiqueteIcon({ className = 'h-4 w-4' }) {
  return <MapPin className={className} strokeWidth={STROKE} />;
}

export function BatteryIcon({ className = 'h-4 w-4' }) {
  return <BatteryMedium className={className} strokeWidth={STROKE} />;
}

export function GaugeIcon({ className = 'h-4 w-4' }) {
  return <Gauge className={className} strokeWidth={STROKE} />;
}

export function OutOfAreaIcon({ className = 'h-4 w-4' }) {
  return <MapPinOff className={className} strokeWidth={STROKE} />;
}

export function PlusIcon({ className = 'h-4 w-4' }) {
  return <Plus className={className} strokeWidth={2} />;
}

export function BarsIcon({ className = 'h-4 w-4' }) {
  return <BarChart2 className={className} strokeWidth={STROKE} />;
}

// Lucide não tem ícone de vaca/boi — esse é o único dos ícones que vem do
// Phosphor (react-icons/pi) em vez do lucide, mesmo peso visual das outras.
export function AnimalIcon({ className = 'h-4 w-4' }) {
  return <PiCowLight className={className} />;
}
