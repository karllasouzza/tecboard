import React from "react";

interface FormField extends React.InputHTMLAttributes<HTMLInputElement> {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}
export default function FormFieldM({ value, setValue, ...props }: FormField) {
  return (
    <input
      className="rounded-lg bg-transparent border border-neutral-600 placeholder:text-neutral-600 font-normal text-base text-white py-2 px-4"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      {...props}
    />
  );
}
