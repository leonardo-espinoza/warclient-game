import type { Carta } from "~/gameLogic/models"

export function CartaDisplay(props: any) {

    const carta: Carta = props.carta
    return (
        <div>{carta.pinta} - {carta.numero}</div>
    )
}
