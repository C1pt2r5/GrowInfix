import { format, parseISO } from 'date-fns';

export function formatDate(date: Date | string, pattern = 'MMM d, yyyy'): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, pattern);
}

export function formatDateShort(date: Date | string): string {
  return formatDate(date, 'MMM d');
}

export function formatDateLong(date: Date | string): string {
  return formatDate(date, 'EEEE, MMMM d, yyyy');
}