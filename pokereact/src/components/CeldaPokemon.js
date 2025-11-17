import { Link } from "react-router-dom";

const CeldaPokemon = (props) => {
    return <div>
        <h1>Nombre Pokemon</h1>
        <div>
            <Link to={`/detalle/$props.titulo}`}>Navegar a detalle</Link>
        </div>
    </div>
}
export default CeldaPokemon;