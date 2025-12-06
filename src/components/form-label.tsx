import React from "react";

export interface FormFieldsetProps
  extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
}

export default function FormLabel({ children }: FormFieldsetProps) {
  return <label className="font-normal text-base text-white">{children}</label>;
}
