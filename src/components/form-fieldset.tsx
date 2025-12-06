import React from "react";

interface FormFieldsetProps
  extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  children: React.ReactNode;
}
export default function FormFieldset({ children }: FormFieldsetProps) {
  return <fieldset className="w-full flex flex-col gap-2 border-none p-0 m-0">{children}</fieldset>;
}
