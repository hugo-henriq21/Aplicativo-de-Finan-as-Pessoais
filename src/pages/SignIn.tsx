import { useState, FormEvent } from "react";
import "../css/SignIn.css";

import logoImg from "../assets/logo.svg";

import Input from "../components/Input/Input";
import Button from "../components/Button/Button";

import { useAuth } from "../hooks/auth";

export default function SignIn() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const { signIn } = useAuth();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    signIn(email, password);
  }

  return (
    <div className="main-signin">
      <div className="logo-signin">
        <img src={logoImg} alt="Minha Carteira" />
        <h2>Minha Carteira</h2>
      </div>

      <form className="form-signin" onSubmit={handleSubmit}>
        <h1 className="formTitle-signin">Entrar</h1>

        <Input
          type="email"
          placeholder="e-mail"
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          type="password"
          placeholder="senha"
          required
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button type="submit">Acessar</Button>
      </form>
    </div>
  );
}
