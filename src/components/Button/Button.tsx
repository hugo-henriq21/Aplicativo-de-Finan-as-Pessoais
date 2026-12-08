import { ButtonHTMLAttributes } from "react";
import "./button.css";

type IButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ children, ...rest }: IButtonProps) {
  return (
    <button className="main-button" {...rest}>
      {children}
    </button>
  );
}
