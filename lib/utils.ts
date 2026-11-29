import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge'; 

export function cn(...inputs: ClassValue[]) { 
  return twMerge(clsx(inputs));
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', { 
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
 
export function formatTime(timeStr: string): string {
  const [h, m] = timeStr.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;  
  return `${hour}:${String(m).padStart(2, '0')} ${ampm}`;
}

export function getRelativeTime(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'just now';
  if (diffMin < 60) return `${diffMin}m ago`;  
  if (diffHour < 24) return `${diffHour}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  return formatDate(dateStr);
}

export function getDaysUntil(dateStr: string): number {
  const now = new Date();
  const date = new Date(dateStr);
  return Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function getAttendanceColor(percentage: number): string {
  if (percentage >= 75) return 'text-emerald-400';
  if (percentage >= 65) return 'text-amber-400';
  return 'text-red-400';
}

export function getAttendanceBg(percentage: number): string {
  if (percentage >= 75) return 'bg-emerald-500/20 border-emerald-500/30'; 
  if (percentage >= 65) return 'bg-amber-500/20 border-amber-500/30';
  return 'bg-red-500/20 border-red-500/30'; 
}

export function truncate(str: string, n: number): string {
  return str.length > n ? str.slice(0, n - 1) + '…' : str;
}
 
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatLPA(amount: string): string {
  return amount;
}

export const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
