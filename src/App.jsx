import Saludo from "./components/Saludo.jsx";
import MatematicasMagicas from "./components/MatematicasMagicas";
import TarjetaUsuario from "./components/TarjetaUsuario";
import BotonLIke from "./components/BotonLike";
import PostConEfecto from "./components/PostConEfecto";

function App() {
return (
  <div>
    <Saludo/>
    <MatematicasMagicas/>
    <h1>Lista de Jugadores</h1>
    <TarjetaUsuario nombre="Morita" juegoFavorito="Ilusionarme cada vez mas" />
    <TarjetaUsuario nombre="Lucia" juegoFavorito="No me dio una oportunidad" />
    <TarjetaUsuario nombre="Aura" juegoFavorito="No sabia lo que queria" />
     <PostConEfecto/>
    <BotonLIke/>
  </div>
);
}

export default App