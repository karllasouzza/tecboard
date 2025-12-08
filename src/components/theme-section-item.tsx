import React from "react";
import type { IEvent } from "../types/events.types";

interface IThemeSectionItemProps {
  title: string;
  items: IEvent[];
}

export default function ThemeSectionItem({
  title,
  items,
}: IThemeSectionItemProps) {
  return (
    <section className="flex flex-col gap-8 max-w-[1200] w-full">
      <h4 className="font-semibold text-xl uppercase orbitron text-white">
        {title}
      </h4>

      <ul className="flex flex-row gap-6">
        {items.map((item, index) => (
          <li
            key={`theme-item-${index}`}
            className="flex flex-col gap-0 bg-neutral-800 w-72"
          >
            <figure className="w-full">
              <img src={item.img} className="w-full" alt="" />
            </figure>
            <div className="w-full flex flex-col gap-2 py-6 px-4">
              <div className="w-max p-2 bg-neutral-600 rounded-lg">
                <p className="font-semibold orbitron text-sm uppercase">
                  {item.category}
                </p>
              </div>
              <div className="px-4 py-6 flex flex-col gap-2">
                <p className="text-sm font-normal text-white">
                  {item.date
                    ? item.date.toLocaleString("pt-BR", {
                        dateStyle: "long",
                      })
                    : "Data não disponível"}
                </p>
                <h3 className="orbitron font-bold text-2xl text-white">
                  {item.title}
                </h3>
                <span className="font-normal text-base text-white">
                  {item.description}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
