import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { COMMISSION_RATE } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
  }).format(amount);
}

export function calculateCommission(amount: number): {
  commission: number;
  teacherAmount: number;
} {
  const commission = amount * COMMISSION_RATE;
  const teacherAmount = amount - commission;
  return { commission, teacherAmount };
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('es-PE', {
    dateStyle: 'long',
  }).format(new Date(date));
}

export function formatTime(time: string): string {
  return new Intl.DateTimeFormat('es-PE', {
    timeStyle: 'short',
  }).format(new Date(`2000-01-01T${time}`));
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function pluralize(count: number, singular: string, plural: string): string {
  return count === 1 ? singular : plural;
}
