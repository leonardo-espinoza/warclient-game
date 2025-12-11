import { useState } from "react"
import { convApi2Carta, getMazoDesdeAPI } from "~/gameLogic/apiGame"
import { calcularGanadorJugada } from "~/gameLogic/logic"
import type { Carta, Jugador, StatusMazo } from "~/gameLogic/models"
import { GameDisplay } from "./gamedisplay"


/**
 * Componente central del Juego. Lógica de juego WAR.
 * @returns renderizado del juego
 */
export function Game() {

    const [statusJuego, setStatusJuego] = useState("NO-INICIADO")
    const [ganadorJuego, setGanadorJuego] = useState<null|string>(null)
    const [idxJugada, setIdxJugada] = useState(-1)
    const [mazoA, setMazoA] = useState<Carta[]>([])
    const [mazoB, setMazoB] = useState<Carta[]>([])
    const [jugadorA, setJugadorA] = useState<Jugador>({ puntaje: 0, cartaJugada: null, statusGanador: false })
    const [jugadorB, setJugadorB] = useState<Jugador>({ puntaje: 0, cartaJugada: null, statusGanador: false })

    async function iniciarJuego(): Promise<void> {
        const mazoParaA: Carta[] = (await getMazoDesdeAPI()).map(c => convApi2Carta(c))
        const mazoParaB: Carta[] = (await getMazoDesdeAPI()).map(c => convApi2Carta(c))
        console.log(`Num cartas mazos: A=${mazoParaA.length}, B=${mazoParaB.length}`)

        const cartaA: Carta = mazoParaA[0]
        const cartaB: Carta = mazoParaB[0]

        const ganadorJugada = calcularGanadorJugada(cartaA, cartaB)   // 'A' || 'B'

        setGanadorJuego(null)
        setMazoA(mazoParaA)
        setMazoB(mazoParaB)
        setIdxJugada(0)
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
        return
    }

    async function robarCarta(): Promise<void> {
        const nextIdx = idxJugada + 1
        if (nextIdx >= mazoA.length) return;
        const esUltimaCarta = (mazoA.length === nextIdx+1) || (mazoB.length === nextIdx+1) 
        const cartaA: Carta = mazoA[nextIdx]
        const cartaB: Carta = mazoB[nextIdx]
        console.log(`Idx jugada: ${nextIdx}, ${JSON.stringify({ esUltimaCarta, cartaA, cartaB })}`)

        const ganadorJugada = calcularGanadorJugada(cartaA, cartaB)   // 'A' || 'B'
        const puntajeA = jugadorA.puntaje + ((ganadorJugada === "A") ? 1 : 0)
        const puntajeB = jugadorB.puntaje + ((ganadorJugada === "B") ? 1 : 0)

        if (esUltimaCarta && puntajeA !== puntajeB) {
            setGanadorJuego((puntajeA > puntajeB) ? "A" : "B")
        }
        setIdxJugada(nextIdx)
        setJugadorA({
            puntaje: puntajeA,
            cartaJugada: cartaA,
            statusGanador: (ganadorJugada === 'A')
        })
        setJugadorB({
            puntaje: puntajeB,
            cartaJugada: cartaB,
            statusGanador: (ganadorJugada === 'B')
        })
        if (esUltimaCarta) {
            setStatusJuego("FINALIZADO")
        }
        return
    }
 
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
