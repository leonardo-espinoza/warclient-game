
export type Carta = { pinta: string, numero: number }

export type Jugador = { puntaje: number, cartaJugada: null|Carta, statusGanador: boolean }

export type StatusMazo = { mazo: Carta[], idx: number }

