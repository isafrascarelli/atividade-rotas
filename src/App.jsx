import { BrowserRouter, Route, Routes } from "react-router-dom";
import Contatos from "./pages/Contatos/Contatos";
import Home from "./pages/Home/Home";
import SalaRotacao from './pages/SalaRotacao/SalaRotacao';

const App = () =>{
  return(

    <BrowserRouter>

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/sala-rotacao"
          element={<SalaRotacao />}
        />
        <Route
          path="/contatos"
          element={<Contatos />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;