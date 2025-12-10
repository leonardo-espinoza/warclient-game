
export function PanelJugador(props) {

    return (
        <div>
            <div>{props.nombre}</div>
            <div>{props.puntaje}</div>
            <div>{props.cartaJugada}</div>
            <div>{props.statusGanador ? "GANADOR" : ""}</div>
        </div>
    )
}
