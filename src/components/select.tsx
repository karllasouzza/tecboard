import React from "react";

interface ISelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  items: string[];
}

export default function Select({ items, className, ...props }: ISelectProps) {
  return (
    <select
      className={
        "rounded-lg bg-transparent border border-neutral-600 placeholder:text-neutral-600 font-normal text-base text-white py-2 px-4 " +
        className
      }
      {...props}
    >
      <option value="" disabled>Selecione uma opção</option>
      {items.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  );
}
