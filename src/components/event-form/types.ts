export namespace EventFormNS {
  export type EventForm = {
    name: string;
    date: string;
    time: string;
  };
  export type Props = {
    modelValue: EventForm;
    submitLabel?: string;
  };
}
