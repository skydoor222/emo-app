import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatJPY(amount: number): string {
  return `¥${amount.toLocaleString('ja-JP')}`
}

export function getInitials(nickname: string): string {
  return nickname.slice(0, 1)
}
