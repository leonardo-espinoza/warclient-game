import { CartaDisplay } from "./cartaDisplay";

/**
 * 
 * @param props campos asociados al jugador: nombre (str), puntaje (number), cartaJugada (obj, y statusGanador (bool - indica si el jugador ha llegado a ser ganador))
 * @returns rendering de un panel de Jugador
 */
export function PanelJugador(props: any) {

    return (
        <div style={{
            // Estilos de la "Card"
            padding: '20px',
            borderRadius: '10px',
            backgroundColor: 'rgba(0, 0, 0, 0.6)', // Fondo oscuro con transparencia
            color: 'white', // Texto en blanco para contraste
            boxShadow: '0 8px 16px rgba(0, 0, 0, 0.5)', // Sombra para efecto 3D
            backdropFilter: 'blur(5px)', // Efecto de desenfoque (vidrio esmerilado)
            border: '1px solid rgba(255, 255, 255, 0.2)', // Borde sutil
            display: 'flex',
            flexDirection: 'column',
            gap: '10px', // Espacio entre los elementos internos
            textAlign: 'left',
        }}>
            <div style={{ 
                fontSize: '1.2em', 
                fontWeight: 'bold', 
                borderBottom: '1px solid rgba(255, 255, 255, 0.3)', 
                paddingBottom: '5px',
                marginBottom: '5px'
            }}>{props.nombre}</div>
            <div >{props.puntaje} puntos</div>
            <div><CartaDisplay carta={props.cartaJugada} /></div>
            <div style={{ color: '#00FF00', fontWeight: 'bold', marginTop: '10px' }}>{props.statusGanador ? "GANADOR" : ""}</div>
        </div>
    )
}
