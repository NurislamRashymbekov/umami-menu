import type { Account, User } from '../types'

export function getUsers(): Account[] {
  return JSON.parse(localStorage.getItem('users') || '[]')
}

export function getCurrentUser(): User | null {
  return JSON.parse(localStorage.getItem('currentUser') || 'null')
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}
