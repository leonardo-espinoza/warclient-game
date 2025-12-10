import type { Carta } from "./models";

export function getMazoDesdeAPI(): any[] {
    return []
}

export function convApi2Carta(cartaDeAPI: any): Carta {
    return { pinta: "CORAZON", numero: 1 }
}
