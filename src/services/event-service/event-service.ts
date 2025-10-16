import type { EventDTO } from '../../dto/event.ts';

export type SortOrder = 'asc' | 'desc';

export type EventQuery = {
  search?: string;
  dateFrom?: string | null;
  dateTo?: string | null;
  sort?: SortOrder;
};

export function filterAndSort(list: EventDTO[], query: EventQuery): EventDTO[] {
  const { search = '', dateFrom = null, dateTo = null, sort = 'asc' } = query || {};
  const searchQuery = search.trim().toLowerCase();
  let filtered = list.filter((e) =>
    searchQuery ? e.name.toLowerCase().includes(searchQuery) : true
  );

  if (dateFrom) {
    const fromMs = new Date(dateFrom).getTime();
    filtered = filtered.filter((e) => new Date(e.datetime).getTime() >= fromMs);
  }

  if (dateTo) {
    const toMs = new Date(dateTo).getTime();
    filtered = filtered.filter((e) => new Date(e.datetime).getTime() <= toMs);
  }

  filtered.sort((a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime());
  if (sort === 'desc') filtered.reverse();

  return filtered;
}

export function upsert(list: EventDTO[], item: EventDTO): EventDTO[] {
  const index = list.findIndex((e) => e.id === item.id);
  if (index === -1) return [...list, item];

  const next = list.slice();
  next[index] = item;

  return next;
}

export function removeById(list: EventDTO[], id: string): EventDTO[] {
  return list.filter((e) => e.id !== id);
}
