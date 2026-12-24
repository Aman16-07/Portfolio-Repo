import { useSyncExternalStore } from 'react'

/** Tiny shared store for the "game" layer: current quarter, progress and the final shot. */
export interface GameState {
  section: number
  reached: number
  scored: boolean
}

let state: GameState = { section: 0, reached: 0, scored: false }
const listeners = new Set<() => void>()

export function setGame(patch: Partial<GameState>) {
  const next = { ...state, ...patch }
  if (next.section === state.section && next.reached === state.reached && next.scored === state.scored) return
  state = next
  listeners.forEach((listener) => listener())
}

export function getGame() {
  return state
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useGame() {
  return useSyncExternalStore(subscribe, getGame, getGame)
}

/** Two points for every quarter reached, three for the buzzer beater. */
export function pointsFor({ reached, scored }: GameState) {
  return reached * 2 + (scored ? 3 : 0)
}
