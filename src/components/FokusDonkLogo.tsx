import { Calculator } from 'lucide-react';

export const FokusDonkLogo = ({ className }: { className?: string }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="bg-gradient-primary p-2 rounded-xl shadow-button">
        <Calculator className="w-6 h-6 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        FokusDonk
      </span>
    </div>
  );
};
