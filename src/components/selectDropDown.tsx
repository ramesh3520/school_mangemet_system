// components/Dropdown.tsx
import React from 'react';

interface DropdownProps {
  options: string[];
  selected: string;
  onChange: (value: string) => void;
}

const SelectDropdown: React.FC<DropdownProps> = ({
  options,
  selected,
  onChange,
}) => (
  <div className="flex flex-col items-center justify-center">
    {/* <label className="mb-1 text-sm font-semibold text-white">{label}</label> */}
    <select
      value={selected}
      onChange={e => onChange(e.target.value)}
      className="rounded-lg bg-[#2B213C] px-3 py-2 text-white focus:outline-none"
    >
      <div>
        {options.map(opt => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </div>
    </select>
  </div>
);

export default SelectDropdown;
