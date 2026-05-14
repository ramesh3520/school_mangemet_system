import React from 'react';
import { Controller, Control, FieldValues, FieldPath } from 'react-hook-form';

interface TextareaFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name: TName;
  control: Control<TFieldValues>;
  label?: React.ReactNode;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  className?: string;
}

const TextareaField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  control,
  label,
  placeholder,
  rows = 5,
  required = false,
  className,
}: TextareaFieldProps<TFieldValues, TName>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <div className={className}>
          {label && (
            <label htmlFor={name.toString()} className="mb-1 block">
              {label}
              {required && <span className="text-red-500"> *</span>}
            </label>
          )}
          <textarea
            id={name.toString()}
            {...field}
            rows={rows}
            placeholder={placeholder}
            className={`min-h-[120px] w-[100%] resize-none rounded-md border p-2 ${fieldState.error ? 'border-red-500' : 'border-[#CACACA] focus:ring focus:ring-blue-500 focus:outline-none'}`}
          />
          {fieldState.error && (
            <p className="text-destructive mt-1 text-sm font-medium">
              {fieldState.error.message}
            </p>
          )}
        </div>
      )}
    />
  );
};

export default TextareaField;
