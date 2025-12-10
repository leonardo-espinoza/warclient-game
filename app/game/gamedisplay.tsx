

export function GameDisplay(props) {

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
                        carta={props.jugadorA.cartaJugada}
                    /> 
                </div>
                <div>
                    <PanelJugador
                        nombre="Jugador A"
                        puntaje={props.jugadorA.puntaje}
                        carta={props.jugadorA.cartaJugada}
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
