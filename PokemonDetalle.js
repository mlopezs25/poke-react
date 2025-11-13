import { useState } from 'react';

const PokemonDetalle = (props) => { 
    const [nivel, setNivel] = useState(1);
    const baseAtaque = 50;
    const baseDefensa = 50;
    const baseVida = 50;
    return <div>
        <h1>Pikachu</h1>
        <img src =""></img>
        <p>Nivel: {nivel}</p>
        <button onClick={ () => { setNivel(x=>x+1) } } disabled={nivel === 100}>Subir Nivel</button>
        <button onClick={ () => { setNivel(x=>x-1) } } disabled={nivel === 100}>Bajar Nivel</button>
        <p>Ataque: {}</p>
        <p>Defensa: {}</p>
        <p>Vida: {}</p>
    </div>
}
export default PokemonDetalle;