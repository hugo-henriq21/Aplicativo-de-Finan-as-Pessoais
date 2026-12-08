import { InputHTMLAttributes } from "react";
import "./input.css";

type IInputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input({ ...rest }: IInputProps) {
  return <input className="main-input" {...rest} />;
}
