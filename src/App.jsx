import { BrowserRouter, Routes, Route } from "react-router-dom";
import Curso from "./Pages/Curso";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Usuarios from "./Pages/Usuarios";
import Form from "./componet/Form";
import MisCursos from "./Pages/MisCursos";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Curso />} />
        <Route path="/registrate" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Usuarios />} />
        <Route path="/form" element={<Form />} />
        <Route path="/usuarios/:id" element={<Form />} />
        <Route path='/miscursos' element={<MisCursos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
