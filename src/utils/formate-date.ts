export function formateDateToISO(datetime: Date | string): string {
  return typeof datetime === 'string' ? new Date(datetime).toISOString() : datetime.toISOString();
}

export function fromDateAndTime(dateStr: string, timeStr: string): string {
  const [y = 2000, m = 1, d = 1] = dateStr.split('-').map(Number);

  const [hh, mm] = timeStr.split(':').map(Number);

  const dateTime = new Date(y, m - 1, d, hh ?? 0, mm ?? 0, 0, 0);

  return dateTime.toISOString();
}
