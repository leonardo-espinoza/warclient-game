import { PanelJugador } from "./panelJugador"


export function GameDisplay(props: any) {
    const statusJuego: string = props.statusJuego
    if (statusJuego == "NO-INICIADO") {
        return (
        <div>
            <div>WAR Game</div>
            <div>
                <button onClick={() => {
                    if (props.onIniciarJuego) {
                        props.onIniciarJuego()
                    }
                }}>Iniciar Juego</button>
            </div>
        </div>
        )
    }
    return (
        <div>
            <div>WAR Game</div>
            <div>
                <button onClick={() => {
                    if (props.onIniciarJuego) {
                        props.onIniciarJuego()
                    }
                }}>Iniciar Juego</button>
            </div>
            <div>
                <div>
                    <PanelJugador
                        nombre="Jugador A"
                        puntaje={props.jugadorA.puntaje}
                        cartaJugada={props.jugadorA.cartaJugada}
                    /> 
                </div>
                <div>
                    <PanelJugador
                        nombre="Jugador B"
                        puntaje={props.jugadorB.puntaje}
                        cartaJugada={props.jugadorB.cartaJugada}
                    /> 
                </div>
            </div>
            <div>
                <button onClick={() => {
                    if (props.onRobarCarta) {
                        props.onRobarCarta()
                    }
                }}>Robar Carta</button>
            </div>
        </div>
    )
}
