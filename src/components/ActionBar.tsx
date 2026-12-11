import { MAIN_ACTION, waLink } from "@/lib/site";
import { WaLink } from "./ui";

/* La barra fija del celular: hija directa de <body>, después del footer. system.js la muestra
   cuando el botón del hero ya salió de la pantalla. */
export function ActionBar() {
  return (
    <nav className="actionbar" aria-label="Acciones rápidas">
      <WaLink className="btn btn--primary" href={waLink()}>{MAIN_ACTION}</WaLink>
    </nav>
  );
}
