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
        <div style={{ display: 'flex', flexDirection: "column" }}>
            <div>
                <h1>WAR Game</h1>
            </div>
            <div>
                <button type="button" onClick={() => {
                    if (props.onIniciarJuego) {
                        props.onIniciarJuego()
                    }
                }}>Iniciar Juego</button>
            </div>
            <div style={{ flexDirection: "row" }}>
                <div style={{ margin: 5 }}>
                    <PanelJugador
                        nombre="Jugador A"
                        puntaje={props.jugadorA.puntaje}
                        cartaJugada={props.jugadorA.cartaJugada}
                    /> 
                </div>
                <div style={{ margin: 5 }}>
                    <PanelJugador
                        nombre="Jugador B"
                        puntaje={props.jugadorB.puntaje}
                        cartaJugada={props.jugadorB.cartaJugada}
                    /> 
                </div>
            </div>
            <div>{(statusJuego === "FINALIZADO") ? "JUEGO FINALIZADO" : (
                <button type="button" disabled={(statusJuego === "FINALIZADO")} onClick={() => {
                    if (props.onRobarCarta) {
                        props.onRobarCarta()
                    }
                }}>Robar Carta</button>
            )}
            </div>
        </div>
    )
}
