import { useEffect, useState } from "react";
import "./App.css";
import Banner from "./components/banner";
import Footer from "./components/footer";
import FormEvents from "./components/form-events";
import Header from "./components/header";
import ThemeSection from "./components/theme-section";
import { EVENTS_THEMES } from "./utils/events-themes";
import type { IEvent, IEventTheme } from "./types/events.types";

function App() {
  const [events, setEvents] = useState<IEventTheme[]>([]);

  useEffect(() => {
    const init = () => {
      setEvents(EVENTS_THEMES);
    };

    init();
  }, []);

  const handleSetEvents = ({
    eventTheme,
    newEvent,
  }: {
    eventTheme: string;
    newEvent: IEvent;
  }) => {
    setEvents((prev) =>
      prev.map((event) => {
        if (event.title === eventTheme) {
          return {
            ...event,
            items: [...event.items, newEvent],
          };
        }
        return event;
      })
    );
  };

  return (
    <main className="w-full h-full flex flex-col items-center justify-center bg-gray-950">
      <Header />
      <Banner />
      <FormEvents events={events} handleSetEvents={handleSetEvents} />
      <ThemeSection events={events} />
      <Footer />
    </main>
  );
}

export default App;
