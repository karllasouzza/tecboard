import React from "react";

interface IFormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value?: string;
}
export default function FormField({ ...props }: IFormFieldProps) {
  return (
    <input
      className="rounded-lg bg-transparent border border-neutral-600 placeholder:text-neutral-600 font-normal text-base text-white py-2 px-4"
      {...props}
    />
  );
}
