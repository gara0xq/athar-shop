import React from 'react';

interface PaymentMethodBoxProps {
  value: string;
  label: string;
  selected: boolean;
  onSelect: (value: string) => void;
}

const PaymentMethodBox: React.FC<PaymentMethodBoxProps> = ({ value, label, selected, onSelect }) => {
  return (
    <button
      type="button"
      className={`p-8 rounded-xl border transition-all font-medium text-lg flex items-center justify-center mb-2 ${selected ? 'border-primary bg-primary/10 text-primary shadow-lg' : 'border-border bg-background text-muted-foreground hover:border-primary'}`}
      onClick={() => onSelect(value)}
      aria-pressed={selected}
    >
      {label}
    </button>
  );
};

export default PaymentMethodBox;
