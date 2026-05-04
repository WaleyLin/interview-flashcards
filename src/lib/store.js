// store.js — Svelte stores for state management + localStorage persistence

import { writable, derived } from 'svelte/store'
import { questions, intervals } from './questions.js'

// ── PERSISTENCE HELPERS ───────────────────────────────────────────────────

function localStorageStore(key, initial) {
  const stored = localStorage.getItem(key)
  const data = stored ? JSON.parse(stored) : initial
  const store = writable(data)
  store.subscribe(value => {
    localStorage.setItem(key, JSON.stringify(value))
  })
  return store
}

// ── PROGRESS STORE ────────────────────────────────────────────────────────
// Tracks each card: { lastReviewed, intervalIndex, correct, incorrect, nextDue }

export const progress = localStorageStore('ifcards_progress', {})

export function initCard(id) {
  progress.update(p => {
    if (!p[id]) {
      p[id] = {
        lastReviewed: null,
        intervalIndex: 0,
        correct: 0,
        incorrect: 0,
        nextDue: new Date().toISOString()
      }
    }
    return p
  })
}

export function markCard(id, correct) {
  progress.update(p => {
    const card = p[id] || { intervalIndex: 0, correct: 0, incorrect: 0 }
    if (correct) {
      card.correct = (card.correct || 0) + 1
      card.intervalIndex = Math.min((card.intervalIndex || 0) + 1, intervals.length - 1)
    } else {
      card.incorrect = (card.incorrect || 0) + 1
      card.intervalIndex = 0
    }
    card.lastReviewed = new Date().toISOString()
    const daysUntilNext = intervals[card.intervalIndex]
    const next = new Date()
    next.setDate(next.getDate() + daysUntilNext)
    card.nextDue = next.toISOString()
    p[id] = card
    return p
  })
}

export function resetProgress() {
  progress.set({})
}

// ── UI STORES ─────────────────────────────────────────────────────────────

export const activeCategory = writable('all')
export const activeDifficulty = writable('all')
export const currentView = writable('home') // 'home' | 'study' | 'browse'
export const studyQueue = writable([])
export const currentCardIndex = writable(0)
export const showAnswer = writable(false)

export function startStudy(category, difficulty, prog) {
  let pool = [...questions]

  if (category !== 'all') {
    pool = pool.filter(q => q.category === category)
  }
  if (difficulty !== 'all') {
    pool = pool.filter(q => q.difficulty === difficulty)
  }

  // Sort by due date — overdue cards first
  const now = new Date()
  pool.sort((a, b) => {
    const aNext = prog[a.id]?.nextDue ? new Date(prog[a.id].nextDue) : new Date(0)
    const bNext = prog[b.id]?.nextDue ? new Date(prog[b.id].nextDue) : new Date(0)
    return aNext - bNext
  })

  studyQueue.set(pool)
  currentCardIndex.set(0)
  showAnswer.set(false)
  currentView.set('study')
}
