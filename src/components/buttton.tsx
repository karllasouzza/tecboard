import React from "react";

interface IButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function Button({ children, ...props }: IButtonProps) {
  return (
    <button
      className="font-semibold text-base hover:opacity-80 cursor-pointer py-2 px-4 bg-emerald-400 rounded-lg border-none"
      {...props}
    >
      {children}
    </button>
  );
}
