import Button from "./buttton";
import FormField from "./form-field";
import FormFieldset from "./form-fieldset";
import FormLabel from "./form-label";
import FormTitle from "./form-title";
import Select from "./select";

export default function FormEvents() {
  return (
    <form className="flex flex-col gap-8 bg-zinc-700 py-8 px-7 rounded-2xl w-sm max-w-[90%] mt-16 mx-auto">
      <FormTitle>Preencha para criar um evento</FormTitle>
      <div className="w-full flex flex-col items-center justify-center gap-4">
        <FormFieldset>
          <FormLabel htmlFor="event-name">Qual o nome do evento?</FormLabel>
          <FormField id="event-name" type="text" value="" setValue={() => {}} />
        </FormFieldset>
        <FormFieldset>
          <FormLabel htmlFor="event-date">Qual o nome do evento?</FormLabel>
          <FormField id="event-date" type="date" value="" setValue={() => {}} />
        </FormFieldset>
        <FormFieldset>
          <FormLabel htmlFor="event-theme">Tema do evento</FormLabel>
          <Select
            id="event-theme"
            items={["Coding Zone"]}
            value=""
            onChange={() => {}}
          />
        </FormFieldset>
      </div>

      <div className="w-full flex flex-col items-center justify-center mt-8">
        <Button>Criar Evento</Button>
      </div>
    </form>
  );
}
