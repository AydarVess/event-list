export function generateId(): string {
  return `${Math.random().toString().slice(2, 6)}-${Math.random()
    .toString()
    .slice(2, 6)}-${Math.random().toString().slice(2, 6)}-${Math.random().toString().slice(2, 6)}`;
}
