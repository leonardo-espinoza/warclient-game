import { useState } from "react"
import { convApi2Carta, getMazoDesdeAPI } from "~/gameLogic/apiGame"
import { calcularGanadorJugada } from "~/gameLogic/logic"
import type { Carta, Jugador, StatusMazo } from "~/gameLogic/models"
import { GameDisplay } from "./gamedisplay"


export function Game() {

    const [statusJuego, setStatusJuego] = useState("NO-INICIADO")
    const [ganadorJuego, setGanadorJuego] = useState(null)
    const [mazoA, setMazoA] = useState<StatusMazo>({ mazo: [], idx: -1 })
    const [mazoB, setMazoB] = useState<StatusMazo>({ mazo: [], idx: -1 })
    const [jugadorA, setJugadorA] = useState<Jugador>({ puntaje: 0, cartaJugada: null, statusGanador: false })
    const [jugadorB, setJugadorB] = useState<Jugador>({ puntaje: 0, cartaJugada: null, statusGanador: false })

    async function iniciarJuego() {
        const mazoParaA: Carta[] = (await getMazoDesdeAPI()).map(c => convApi2Carta(c))
        const mazoParaB: Carta[] = (await getMazoDesdeAPI()).map(c => convApi2Carta(c))

        const cartaA: Carta = mazoParaA[0]
        const cartaB: Carta = mazoParaB[0]

        const ganadorJugada = calcularGanadorJugada(cartaA, cartaB)   // 'A' || 'B'

        setGanadorJuego(null)
        setMazoA({ mazo: mazoParaA, idx: 0 })
        setMazoB({ mazo: mazoParaB, idx: 0 })
        setJugadorA({
            puntaje: (ganadorJugada === 'A') ? 1 : 0,
            cartaJugada: cartaA,
            statusGanador: (ganadorJugada === 'A')
        })
        setJugadorB({
            puntaje: (ganadorJugada === 'B') ? 1 : 0,
            cartaJugada: cartaB,
            statusGanador: (ganadorJugada === 'B')
        })
        setStatusJuego("INICIADO")
    }

    async function robarCarta() {}
 
    return (
        <GameDisplay
            statusJuego={statusJuego}
            ganadorJuego={ganadorJuego}
            jugadorA={jugadorA}
            jugadorB={jugadorB}
            onIniciarJuego={iniciarJuego}
            onRobarCarta={robarCarta}
        />
    )
}
