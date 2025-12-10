import { CartaDisplay } from "./cartaDisplay";

export function PanelJugador(props: any) {

    return (
        <div style={{ border: 2 }}>
            <div>{props.nombre}</div>
            <div>{props.puntaje} puntos</div>
            <div><CartaDisplay carta={props.cartaJugada} /></div>
            <div>{props.statusGanador ? "GANADOR" : ""}</div>
        </div>
    )
}
