import { EVENTS_THEMES } from "../utils/events-themes";
import ThemeSectionItem from "./theme-section-item";

export default function ThemeSection() {
  return (
    <section className="w-full h-full flex flex-col items-center justify-center gap-16 max-w-[1200px] my-16">
      {EVENTS_THEMES.map((theme) => (
        <ThemeSectionItem
          key={`event-theme-${theme.title}`}
          title={theme.title}
          items={theme.items}
        />
      ))}
    </section>
  );
}
