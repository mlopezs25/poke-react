import axios form "axios";
import { use, useState } from 'react';
import { useParams } from 'react-router-dom';

const PokemonDetalle = (props) => {
    const params = useParams();
    
    const [nivel, setNivel] = useState(5);
    
    const baseAtaque = 50;
    const baseDefensa = 50;
    const baseVida = 50;

    axiois.get("https://pokeapi.co/api/v2/pokemon/"+params.pokemon)

    return <div>
        <h1>{params.pokemon}</h1>
        <img src =""></img>
        <p>Nivel: {nivel}</p>
        <button onClick={ () => { setNivel(x=>x+1) } } disabled={nivel === 100}>Subir Nivel</button>
        <button onClick={ () => { setNivel(x=>x-1) } } disabled={nivel === 100}>Bajar Nivel</button>
        <p>Ataque: {baseAtaque+nivel}</p>
        <p>Defensa: {baseDefensa+nivel}</p>
        <p>Vida: {baseVida+nivel*2}</p>
    </div>
}
export default PokemonDetalle;