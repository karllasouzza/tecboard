import React from "react";

interface IThemeSectionProps {
  title: string;
  items: {
    img: string;
    category: string;
    data: string;
    title: string;
    description: string;
  }[];
}

export default function ThemeSection({ title, items }: IThemeSectionProps) {
  return (
    <section className="flex flex-col gap-8 max-w-[1200]">
      <h4>{title}</h4>

      {items.map((item, index) => (
        <ul className="flex flex-row gap-4" key={index}>
          <li className="flex flex-col gap-0 bg-neutral-800" key={index}>
            <figure className="w-full h-[237px]">
              <img src={item.img} alt="" />
            </figure>
            <div className="p-2">
              <p className="font-semibold text-sm">{item.category}</p>
            </div>
            <div className="px-4 py-6 flex flex-col gap-2">
              <p className="text-sm font-normal">{item.data}</p>
              <h3 className="font-bold text-2xl">{item.title}</h3>
              <span className="font-medium text-base">{item.description}</span>
            </div>
          </li>
        </ul>
      ))}
    </section>
  );
}
