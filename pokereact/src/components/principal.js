import axios from "axios";
import { useEffect } from "react";

const Principal = () => {

    const [lista,setLista] = useState ();

    useEffect(() => {
        axios.get("https://pokeapi.co/api/v2/pokemon/").then( (respuesta) => {
            setLista(Response.data.results);    
        });  
        // fetch
        // XMLHttpRequest  
    }, []);

    return <div>
        <h1>Hola</h1>
        {lista.map(json => <CeldaPokemon titulo={json.name}/>)}
    </div>
}
export default Principal;