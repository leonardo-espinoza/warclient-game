import { CartaDisplay } from "./cartaDisplay";

export function PanelJugador(props: any) {

    return (
        <div>
            <div>{props.nombre}</div>
            <div>{props.puntaje}</div>
            <div><CartaDisplay carta={props.cartaJugada} /></div>
            <div>{props.statusGanador ? "GANADOR" : ""}</div>
        </div>
    )
}
