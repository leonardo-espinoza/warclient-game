import type { Carta } from "~/gameLogic/models"

/**
 * Componente que representa el despliegue de una carta
 * @param props carta a ser desplegada
 * @returns renderizado de la carta
 */
export function CartaDisplay(props: any) {

    const carta: Carta = props.carta
    return (
        <div>{carta.pinta} - {carta.numero}</div>
    )
}
