import { Truck } from 'lucide-react';

export function SumanLogo() {
  return (
    <div className="flex items-center gap-2" aria-label="Suman inventory management">
      <div className="bg-primary p-2 rounded-lg">
        <Truck className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold text-primary font-headline">Suman</span>
    </div>
  );
}
