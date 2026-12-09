import type { ReactNode } from "react";
import { rule } from "./styles";

type Props = { children: ReactNode; className?: string };

export function Prose({ children, className = "" }: Props) {
  return <div className={`max-w-prose ${className}`}>{children}</div>;
}

/** Section heading with a hanging “#” in the left margin (hidden on small screens). */
export function H2({ children, id }: Props & { id?: string }) {
  return (
    <h2
      id={id}
      className="relative mt-8 mb-3 font-medium before:absolute before:right-full before:pr-2 before:font-normal before:opacity-22 before:content-['#'] max-sm:before:hidden"
    >
      {children}
    </h2>
  );
}

export function P({ children, className = "" }: Props) {
  return <p className={`mb-4 opacity-85 ${className}`}>{children}</p>;
}

export function List({ children }: Props) {
  return <ul className="mb-5 ml-4.5 list-['—__'] opacity-85">{children}</ul>;
}

export function Item({ children }: Props) {
  return <li className="mb-1.5">{children}</li>;
}

export function Rule() {
  return <hr className={`my-8 ${rule}`} />;
}
