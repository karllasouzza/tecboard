import type { IEventTheme } from "../types/events.types";
import ThemeSectionItem from "./theme-section-item";

interface IThemeSectionProps {
  events: IEventTheme[];
}

export default function ThemeSection({ events }: IThemeSectionProps) {
  return (
    <section className="w-full h-full flex flex-col items-center justify-center gap-16 max-w-[1200px] my-16">
      {events.map(
        (theme) =>
          theme.items.length > 0 && (
            <ThemeSectionItem
              key={`event-theme-${theme.title}`}
              title={theme.title}
              items={theme.items}
            />
          )
      )}
    </section>
  );
}
