import { ref, computed } from 'vue';
import type { EventDTO } from '../dto/event';
import { eventRepository } from '../repository/local-storage-event-repository.ts';
import { filterAndSort } from '../services/event-service/event-service.ts';
import { generateId } from '../utils/generate-id.ts';
import { fromDateAndTime } from '../utils/formate-date.ts';

export type EventFormModel = {
  name: string;
  date: string;
  time: string;
};

export type SortOrder = 'asc' | 'desc';

const events = ref<EventDTO[]>(eventRepository.list());

const search = ref<string>('');
const sort = ref<SortOrder>('asc');
const dateFrom = ref<string | null>(null);
const dateTo = ref<string | null>(null);

const view = computed(() =>
  filterAndSort(events.value, {
    search: search.value,
    dateFrom: dateFrom.value,
    dateTo: dateTo.value,
    sort: sort.value,
  })
);

function reload() {
  events.value = eventRepository.list();
}

function createFromForm(form: EventFormModel): EventDTO {
  const dto: EventDTO = {
    id: generateId(),
    name: form.name.trim(),
    datetime: fromDateAndTime(form.date, form.time),
  };

  eventRepository.createEvent(dto);
  reload();

  return dto;
}

function updateFromForm(id: string, form: EventFormModel): EventDTO | undefined {
  const patch: EventDTO = {
    id: id,
    name: form.name.trim(),
    datetime: fromDateAndTime(form.date, form.time),
  };

  const updated = eventRepository.updateEvent(id, patch);

  reload();

  return updated;
}

function remove(id: string) {
  eventRepository.removeEvent(id);
  reload();
}

function toFormModel(e?: EventDTO | null): EventFormModel {
  if (!e)
    return {
      name: '',
      date: '',
      time: '',
    };

  const date = new Date(e.datetime);
  const pad = (n: number) => String(n).padStart(2, '0');

  return {
    name: e.name,
    date: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    time: `${pad(date.getHours())}:${pad(date.getMinutes())}`,
  };
}

export function useEvents() {
  return {
    events,
    view,
    search,
    sort,
    dateFrom,
    dateTo,
    createFromForm,
    updateFromForm,
    remove,
    toFormModel,
  };
}
