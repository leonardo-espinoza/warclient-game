import type { Jugador } from "~/gameLogic/models"
import { PanelJugador } from "./panelJugador"


function mensajeGanador(puntajeA:number, puntajeB:number): string {
    if (puntajeA > puntajeB) {
        return "GANADOR ES A"
    }
    if (puntajeA < puntajeB) {
        return "GANADOR ES B"
    }
    return "EMPATE"
}

/**
 * Despliegue renderizado del panel general del Juego
 * @param props campos de entrada (statusJuego: 'NO-INICIADO'/'INICIADO'/'FINALIZADO', jugadorA, jugadorB, onIniciarJuego:callback, onRobarCarta:callback)
 * @returns renderizado del Juego
 */
export function GameDisplay(props: any) {
    const statusJuego: string = props.statusJuego
    const jugadorA: Jugador = props.jugadorA
    const jugadorB: Jugador = props.jugadorB
    const ganador: string = (statusJuego === "FINALIZADO") 
        ? mensajeGanador(jugadorA.puntaje, jugadorB.puntaje)
        : ""
    return (
        <div style={{
            display: 'flex', 
            flexDirection: "column",
            alignItems: 'center',
            gap: '20px',
            padding: '20px',
            minHeight: '100vh'
        }}>
            <div>
                <h1 style={{ fontSize: 20, marginBottom: 20 }}>WAR Game</h1>
            </div>
            <div>
                <button type="button" onClick={() => {
                    if (props.onIniciarJuego) {
                        props.onIniciarJuego()
                    }
                }} style={{
                    padding: '10px 20px',
                    fontSize: '16px',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    backgroundColor: '#333',
                    color: 'white',
                    border: 'none',
                }}>Iniciar Juego</button>
            </div>
            {(statusJuego !== "NO-INICIADO")
            ? (<div style={{
                display: 'flex',
                flexDirection: "row",
                justifyContent: 'center',
                gap: '40px',
                width: '100%',
                maxWidth: '800px'
            }}>
                <div style={{
                    flex: 1,
                    minWidth: '300px'
                }}>
                    <PanelJugador
                        nombre="Jugador A"
                        puntaje={props.jugadorA.puntaje}
                        cartaJugada={props.jugadorA.cartaJugada}
                        statusGanador={props.jugadorA.statusGanador}
                    /> 
                </div>
                <div style={{
                    flex: 1,
                    minWidth: '300px'
                }}>
                    <PanelJugador
                        nombre="Jugador B"
                        puntaje={props.jugadorB.puntaje}
                        cartaJugada={props.jugadorB.cartaJugada}
                        statusGanador={props.jugadorB.statusGanador}
                    /> 
                </div>
            </div>) : null}
            {(statusJuego === "FINALIZADO")
            ? (<div style={{ marginTop: '20px', color: '#00FF00', fontWeight: 'bold', fontSize: '16px' }}>{ganador}</div>)
            : null}
            {(statusJuego !== "NO-INICIADO")
            ? (<div style={{
                marginTop: '20px'
            }}>{(statusJuego === "FINALIZADO") 
                ? (
                    <div style={{ 
                        fontSize: '14px', 
                        fontWeight: 'bold', 
                        color: '#FF4500',
                        padding: '10px',
                        border: '2px solid #FF4500',
                        borderRadius: '5px'
                    }}>JUEGO FINALIZADO</div>
                ) 
                : (
                    <button type="button" disabled={(statusJuego === "FINALIZADO")} onClick={() => {
                            if (props.onRobarCarta) {
                                props.onRobarCarta()
                            }
                        }}
                        style={{
                            padding: '15px 30px',
                            fontSize: '18px',
                            fontWeight: 'bold',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            backgroundColor: '#333', 
                            color: 'white',
                            border: '2px solid #666',
                            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
                            transition: 'background-color 0.3s',
                        }}>Robar Carta</button>
            )}
            </div>) : null}
        </div>
    )
}
