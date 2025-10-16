import type { EventDTO } from '../dto/event.ts';

const STORAGE_KEY = 'event-list';

function readAll(): EventDTO[] {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(items: EventDTO[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export const eventRepository = {
  list(): EventDTO[] {
    return readAll();
  },

  getEvent(id: string): EventDTO | undefined {
    return readAll().find((e) => e.id === id);
  },

  createEvent(event: EventDTO): EventDTO {
    const list = readAll();
    list.push(event);
    writeAll(list);

    return event;
  },

  updateEvent(id: string, patchedEvent: EventDTO): EventDTO | undefined {
    const list = readAll();
    const index = list.findIndex((e) => e.id === id);
    if (index === -1) return undefined;

    list[index] = patchedEvent;

    writeAll(list);

    return patchedEvent;
  },

  removeEvent(id: string): boolean {
    const list = readAll();
    const next = list.filter((e) => e.id !== id);

    const changed = next.length !== list.length;
    if (changed) writeAll(next);

    return changed;
  },

  clear(): void {
    writeAll([]);
  },
};
