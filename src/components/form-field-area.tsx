import React from "react";

interface IFormFieldAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  value?: string;
}
export default function FormFieldArea({ ...props }: IFormFieldAreaProps) {
  return (
    <textarea
      className="rounded-lg bg-transparent border border-neutral-600 placeholder:text-neutral-600 font-normal text-base text-white py-2 px-4"
      {...props}
    />
  );
}
