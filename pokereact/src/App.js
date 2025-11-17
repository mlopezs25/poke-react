import logo from './logo.svg';
import './App.css';
import PokemonDetalle from './components/PokemonDetalle';
import { BrowserRouter, Route, Routes} from 'react-router-dom';
import Principal from './components/principal';

function App() {
  return <BrowserRouter>
    <Routes>
      <Route path='/' element={<Principal/>}/>
      <Route path='/detalle/:pokemon' element={<PokemonDetalle/>}/>
    </Routes>
  </BrowserRouter>
    
}

export default App;
