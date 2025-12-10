import type { Carta } from "./models";


const valorCarta = {
    "2": 2,
    "3": 3,
    "4": 4,
    "5": 5,
    "6": 6,
    "7": 7,
    "8": 8,
    "9": 9,
    "10": 10,
    "J": 11,
    "Q": 12,
    "K": 13,
    "A": 14,
}

function getValorCarta(carta: Carta): number {
    if (!Object.keys(valorCarta).includes(carta.numero)) {
        throw Error(`Carta defectuosa: (pinta: ${carta.pinta}, número: ${carta.numero})`)
    }
    return valorCarta[ carta.numero ]
}

export function calcularGanadorJugada(cartaA: Carta, cartaB: Carta): string {
    const valorA = getValorCarta(cartaA)
    const valorB = getValorCarta(cartaB)
    if (valorA < valorB) { return "B" }
    if (valorB < valorA) { return "A" }
    return ""
}