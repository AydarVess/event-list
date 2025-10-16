export function fromDateAndTime(dateStr: string, timeStr: string): string {
  const [y = 2000, m = 1, d = 1] = dateStr.split('-').map(Number);
  const [hh, mm] = timeStr.split(':').map(Number);
  const dateTime = new Date(y, m - 1, d, hh ?? 0, mm ?? 0, 0, 0);

  return dateTime.toISOString();
}

export function formatDateTimeHuman(
  dt: string | Date,
  locale: string = 'ru-RU',
  options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }
): string {
  const date = typeof dt === 'string' ? new Date(dt) : dt;
  if (Number.isNaN(date.getTime())) return String(dt);

  return new Intl.DateTimeFormat(locale, options).format(date);
}
