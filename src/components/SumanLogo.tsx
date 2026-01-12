import { Truck } from 'lucide-react';

export function SumanLogo() {
  return (
    <div className="flex items-center gap-3" aria-label="Suman inventory management">
      <div className="bg-primary p-2 rounded-lg">
        <Truck className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="text-2xl font-bold text-primary font-headline">Suman</span>
    </div>
  );
}
