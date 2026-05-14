import React, { useState } from 'react';
import {
  FieldError,
  UseFormRegister,
  FieldValues,
  Path,
} from 'react-hook-form';
import { Eye, EyeOff } from 'lucide-react';

interface CustomInputProps<TFieldValues extends FieldValues>
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name'> {
  name: Path<TFieldValues>;
  register: UseFormRegister<TFieldValues>;
  error?: FieldError;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  initialValue?: string;
}

export const CustomInput = <TFieldValues extends FieldValues = FieldValues>({
  name,
  register,
  error,
  label,
  icon,
  type,
  className,
  initialValue = '',
  ...props
}: CustomInputProps<TFieldValues>) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="flex w-full flex-col">
      {label && (
        <label
          htmlFor={name}
          className="mb-1 text-[13px] font-medium text-gray-700"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            {icon}
          </div>
        )}

        <input
          id={name}
          type={inputType}
          {...register(name, {
            setValueAs: (value: string) => {
              if (inputType !== 'number') return value;
              return value === '' || isNaN(Number(value)) ? '' : Number(value);
            },
          })}
          {...props}
          defaultValue={initialValue}
          className={`h-[45px] w-full rounded-md border px-3 py-2 ${
            error
              ? 'border-red-500 focus:outline-none'
              : 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none'
          } ${
            icon ? 'pl-10' : ''
          } ${isPassword ? 'pr-10' : ''} ${error ? 'border-red-500' : 'border-gray-300'} ${className || ''}`}
        />

        {isPassword && (
          <div
            className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3 text-gray-400"
            onClick={() => setShowPassword(prev => !prev)}
          >
            {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
          </div>
        )}
      </div>

      {error && <p className="mt-1 text-sm text-red-500">{error.message}</p>}
    </div>
  );
};
