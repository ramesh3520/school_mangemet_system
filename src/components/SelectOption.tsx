import React, { useRef, useState } from 'react';
import Select, {
  SingleValue,
  StylesConfig,
  CSSObjectWithLabel,
  MultiValue,
} from 'react-select';
import { FieldError } from 'react-hook-form';
import { useClickOutside } from '@hooks/useClickOutside';

export type Option = {
  value: string;
  label: string;
};

type SelectOptionProps = {
  label?: string;
  placeholder?: string;
  required?: boolean;
  options: Option[];
  error?: FieldError;
  value: string | string[] | Option | Option[] | undefined;
  onChange: (
    newValue: string | string[] | Option | Option[] | undefined
  ) => void;
  isMulti?: boolean;
};

const customStyles = (error?: FieldError): StylesConfig<Option> => ({
  control: (provided: CSSObjectWithLabel): CSSObjectWithLabel => ({
    ...provided,
    height: 45,
    minHeight: 45,
    fontSize: '14px',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderColor: error ? '#ef4444' : provided.borderColor,
    boxShadow: 'none',
    '&:hover': {
      borderColor: error ? '#ef4444' : provided.borderColor,
    },
  }),
  valueContainer: (provided: CSSObjectWithLabel): CSSObjectWithLabel => ({
    ...provided,
    display: 'flex',
    flexWrap: 'nowrap',
    overflowX: 'auto',
    padding: '0 8px',
    height: 45,
    alignItems: 'center',
    scrollbarWidth: 'none',
    '-ms-overflow-style': 'none',
    '&::-webkit-scrollbar': {
      display: 'none',
    },
  }),
  multiValue: (provided: CSSObjectWithLabel): CSSObjectWithLabel => ({
    ...provided,
    display: 'inline-flex',
    alignItems: 'center',
    margin: '2px 4px',
    height: '28px',
    fontSize: '13px',
    backgroundColor: '#e0e0ff',
    borderRadius: '8px',
    flexShrink: 0,
  }),
  multiValueLabel: (provided: CSSObjectWithLabel): CSSObjectWithLabel => ({
    ...provided,
    padding: '0 6px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: '100px',
  }),
  multiValueRemove: (provided: CSSObjectWithLabel): CSSObjectWithLabel => ({
    ...provided,
    padding: '0 4px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  }),
  indicatorsContainer: (provided: CSSObjectWithLabel): CSSObjectWithLabel => ({
    ...provided,
    height: 45,
  }),
});

const SelectOption: React.FC<SelectOptionProps> = ({
  label,
  placeholder,
  required = false,
  options,
  value,
  error,
  onChange,
  isMulti = false,
}) => {
  const selectValue = React.useMemo(() => {
    if (isMulti) {
      if (Array.isArray(value)) {
        if (typeof value[0] === 'string') {
          return options.filter(option =>
            (value as string[]).includes(option.value)
          );
        } else {
          return value as Option[];
        }
      }
      return [];
    } else {
      if (value) {
        if (typeof value === 'string') {
          return options.find(option => option.value === value) || null;
        } else {
          return value as Option | null;
        }
      }
      return null;
    }
  }, [value, options, isMulti]);

  const handleChange = (newValue: SingleValue<Option> | MultiValue<Option>) => {
    if (isMulti) {
      const selectedValues = newValue as MultiValue<Option>;
      if (Array.isArray(value) && value.length > 0) {
        if (typeof value[0] === 'string') {
          const rawValues = selectedValues.map(option => option.value);
          onChange(rawValues.length > 0 ? rawValues : undefined);
        } else {
          const mutableSelectedValues: Option[] = [...selectedValues];
          onChange(
            mutableSelectedValues.length > 0 ? mutableSelectedValues : undefined
          );
        }
      } else {
        const rawValues = selectedValues.map(option => option.value);
        onChange(rawValues.length > 0 ? rawValues : undefined);
      }
    } else {
      const selectedValue = newValue as SingleValue<Option>;
      if (typeof value === 'string' || value === undefined) {
        onChange(selectedValue ? selectedValue.value : undefined);
      } else {
        onChange(selectedValue || undefined);
      }
    }
  };

  return (
    <div>
      {label && (
        <label className="mb-1 block text-[13px] font-medium text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <Select
        styles={customStyles(error)}
        value={selectValue}
        onChange={handleChange}
        options={options}
        placeholder={placeholder}
        isMulti={isMulti}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error.message}</p>}
    </div>
  );
};

export default SelectOption;

export function CommonSelect({
  value,
  onChange,
  Options,
}: {
  value: string;
  onChange: (val: string) => void;
  Options: string[];
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useClickOutside([dropdownRef], () => {
    if (open) {
      setOpen(false);
    }
  });
  // Keyboard navigation could be added here for accessibility

  return (
    <div className="relative inline-block min-w-52" ref={dropdownRef}>
      <button
        type="button"
        className="flex w-full items-center justify-between rounded-full border border-zinc-700 bg-black px-4 py-2 text-left text-[#7C738B] focus:ring-1 focus:ring-gray-500 focus:outline-none"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="capitalize">{value}</span>
        <svg
          className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M10 14a1 1 0 01-.707-.293l-5-5a1 1 0 111.414-1.414L10 11.586l4.293-4.293a1 1 0 111.414 1.414l-5 5A1 1 0 0110 14z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {open && (
        <ul
          className="bg-primary absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md border border-zinc-700 text-white shadow-lg"
          role="listbox"
          tabIndex={-1}
        >
          {Options.map(option => (
            <li
              key={option}
              role="option"
              aria-selected={value === option}
              className={`hover:bg-victoriaPurple cursor-pointer px-4 py-2 capitalize ${
                value === option ? 'bg-victoriaPurple' : ''
              }`}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
