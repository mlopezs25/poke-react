import axios from "axios";
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const PokemonDetalle = (props) => {
    const params = useParams();
    
    const [hayError, setHayError] = useState(false);
    const [nivel, setNivel] = useState(5);
    
    const [imageSrc, setImageSrc ] = useState ("");
    const [baseAtaque, setBaseAtaque ] = useState (50);
    const [baseDefensa, setbaseDefensa ] = useState (50);
    const [baseHp, setbaseHP ] = useState (50);

    useEffect(() => {
         axios.get("https://pokeapi.co/api/v2/pokemon/"+params.pokemon)
        .then( (respuesta) => {
            setImageSrc(respuesta.data.sprites.front_default);
            setBaseAtaque(respuesta.data.stats[1].base_stat);
            setbaseDefensa(respuesta.data.stats[2].base_stat);
            setbaseHP(respuesta.data.stats[0].base_stat);

        }).catch( (error) => {
            setHayError(true);
        })
    },[]);

    return hayError ? <p>ALGO HA IDO MAL.VETE A CASA</p>
    : <div>
        <h1>{params.pokemon}</h1>
        <img src={imageSrc} width={"200px"}></img>
        <p>Nivel: {nivel}</p>
        <button onClick={ () => { setNivel(x=>x+1) } } disabled={nivel === 100}>Subir Nivel</button>
        <button onClick={ () => { setNivel(x=>x-1) } } disabled={nivel === 1}>Bajar Nivel</button>
        <p>Ataque: {baseAtaque+nivel}</p>
        <p>Defensa: {baseDefensa+nivel}</p>
        <p>Vida: {baseHp+nivel*2}</p>
    </div>
}
export default PokemonDetalle;
    