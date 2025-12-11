import type { Carta } from "./models";

const pintaConversor = {
    "HEARTS": "CORAZON",
    "CLUBS": "TREBOL",
    "SPADES": "PICA",
    "DIAMONDS": "DIAMANTE" 
}
const numeroConversor = {
    "ACE": "A",
    "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "7": "7", "8": "8", "9": "9", "10": "10", 
    "JACK": "J",
    "QUEEN": "Q",
    "KING": "K"
} 

/**
 * Obtiene desde API mazo de 52 cartas desordenadas
 * @returns Mazo con cartas en desorden
 */
async function getCardsFromAPI(): Promise<any> {
    const response = await fetch("https://deckofcardsapi.com/api/deck/new/draw/?count=52" )
    if (response.ok) {
        return response.json()
    }
    throw Error("deckofcardsapi no responde...")
}

/**
 * Extrae las cartas en desorden
 * @returns solo el arreglo de cartas
 */
export async function getMazoDesdeAPI(): Promise<any[]> {
    const shuffled52cards = await getCardsFromAPI()
    console.log({ shuffled52cards })

    if (!shuffled52cards.success) {
        throw Error("error en respuesta de deckofcardsapi...")
    }

    return shuffled52cards.cards
}

/**
 * Convierte/traduce una carta al formato de modelo interno
 * @param cartaDeAPI una carta en formato desde API
 * @returns carta en formato interno
 */
export function convApi2Carta(cartaDeAPI: any): Carta {
    const pinta = Object.keys(pintaConversor).includes(cartaDeAPI.suit) ? pintaConversor[cartaDeAPI.suit] : "NN"
    const numero = Object.keys(numeroConversor).includes(cartaDeAPI.value) ? numeroConversor[cartaDeAPI.value] : "NN"
    return { pinta, numero }
}
