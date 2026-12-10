import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function pad(n) {
  return String(n).padStart(2, '0')
}

export function splitTitle(title) {
  const [lead, ...rest] = title.split(' – ')
  return [lead, rest.length ? rest.join(' – ') : null]
}
