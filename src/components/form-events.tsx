import { useMemo } from "react";

import Button from "./buttton";
import FormField from "./form-field";
import FormFieldArea from "./form-field-area";
import FormFieldset from "./form-fieldset";
import FormLabel from "./form-label";
import FormTitle from "./form-title";
import Select from "./select";

import type { IEvent, IEventTheme } from "../types/events.types";

interface IFormEventsProps {
  events: IEventTheme[];
  handleSetEvents: ({
    eventTheme,
    newEvent,
  }: {
    eventTheme: string;
    newEvent: IEvent;
  }) => void;
}

export default function FormEvents({
  events,
  handleSetEvents,
}: IFormEventsProps) {
  const eventsThemes: string[] = useMemo(
    () => events.flatMap((eventTheme) => eventTheme.title),
    [events]
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const formDataDate = formData.get("event-date")?.toString() || 0;
    const newEvent = {
      img: formData.get("event-image") as string,
      category: formData.get("event-theme") as string,
      date: new Date(formDataDate) as Date,
      title: formData.get("event-title") as string,
      description: formData.get("event-description") as string,
    };

    console.log(newEvent)

    handleSetEvents({ eventTheme: newEvent.category, newEvent });
    return;
  };

  return (
    <form
      className="flex flex-col gap-8 bg-zinc-700 py-8 px-7 rounded-2xl w-sm max-w-[90%] mt-16 mx-auto"
      onSubmit={handleSubmit}
    >
      <FormTitle>Preencha para criar um evento</FormTitle>
      <div className="w-full flex flex-col items-center justify-center gap-4">
        <FormFieldset>
          <FormLabel htmlFor="event-name">Qual o titulo do evento?</FormLabel>
          <FormField
            id="event-title"
            placeholder="summer devs hits"
            name="event-title"
            type="text"
          />
        </FormFieldset>
        <FormFieldset>
          <FormLabel htmlFor="event-description">
            Qual a descrição do evento?
          </FormLabel>
          <FormFieldArea
            id="event-description"
            name="event-description"
            placeholder="Meeting up..."
          />
        </FormFieldset>
        <FormFieldset>
          <FormLabel htmlFor="event-name">
            Qual o link da imagem de capa?
          </FormLabel>
          <FormField
            id="event-image"
            name="event-image"
            placeholder="https://..."
            type="text"
          />
        </FormFieldset>
        <FormFieldset>
          <FormLabel htmlFor="event-date">Qual é a data do evento?</FormLabel>
          <FormField
            id="event-date"
            name="event-date"
            type="date"
            placeholder="dd/mm/yyyy"
          />
        </FormFieldset>
        <FormFieldset>
          <FormLabel htmlFor="event-theme">Tema do evento</FormLabel>
          <Select
            id="event-theme"
            name="event-theme"
            items={eventsThemes}
            defaultValue={""}
          />
        </FormFieldset>
      </div>

      <div className="w-full flex flex-col items-center justify-center mt-8">
        <Button type="submit">Criar Evento</Button>
      </div>
    </form>
  );
}
