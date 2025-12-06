import React from "react";

export default function FormTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="font-normal text-xl text-white">{children}</h2>;
}
