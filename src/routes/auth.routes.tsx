import { Routes, Route } from "react-router-dom";

import SignIn from "../pages/SignIn";

export default function AuthRoutes() {
  return (
    <Routes>
      <Route path="/" element={<SignIn />} />
      {/* Rota coringa para redirecionar qualquer URL inválida para o Login */}
      {/* <Route path="*" element={<SignIn />} /> */}
    </Routes>
  );
}
