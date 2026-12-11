'use client';

// Narrows the Host list by company. HOH (Handful of Health) staff are the
// approvers in the 'HOH' warehouse; Candor Foods is every other warehouse.
// With neither box ticked, every host is listed.

export type HostCompany = 'HOH' | 'CANDOR' | null;

const HOH_WAREHOUSE = 'HOH';

const isHohWarehouse = (warehouse?: string | null) =>
  (warehouse || '').trim().toUpperCase() === HOH_WAREHOUSE;

export function matchesHostCompany(warehouse: string | null | undefined, company: HostCompany): boolean {
  if (company === 'HOH') return isHohWarehouse(warehouse);
  if (company === 'CANDOR') return !isHohWarehouse(warehouse);
  return true;
}

const OPTIONS: { value: Exclude<HostCompany, null>; label: string }[] = [
  { value: 'HOH', label: 'HOH' },
  { value: 'CANDOR', label: 'Candor Foods' },
];

interface HostCompanyFilterProps {
  value: HostCompany;
  onChange: (value: HostCompany) => void;
}

/** Two checkboxes that act as one choice: ticking one unticks the other, and ticking the ticked one clears it. */
export function HostCompanyFilter({ value, onChange }: HostCompanyFilterProps) {
  return (
    <div className="flex items-center gap-5 mb-2">
      {OPTIONS.map((option) => (
        <label key={option.value} className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={value === option.value}
            onChange={(e) => onChange(e.target.checked ? option.value : null)}
            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
          />
          <span className="text-sm text-gray-700">{option.label}</span>
        </label>
      ))}
    </div>
  );
}
