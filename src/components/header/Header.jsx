import { useState } from "react";
import { Link } from "react-router-dom";
import HeartLogo from "../../assets/nav/coracao.png";
import Styles from "./header.module.scss";
import { Menu, X } from "lucide-react";

export default function TopBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header id='header' className={Styles.header}>
       <Link to="/" title="Voltar para a Home">
      <div className={Styles.boxLogo}>
        
         <img src={HeartLogo} alt="Logo — coração verde" />
        <h2 >Medicos & Dentistas</h2>
             
      </div>
       </Link>  

      {/* NAV DESKTOP */}
      <nav className={Styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/voluntario">Seja Voluntário</Link>
      </nav>

      {/* BOTÃO HAMBURGER */}
      <button
        className={`${Styles["mobile-toggle-btn"]} ${isMenuOpen ? Styles.open : ""}`}
        onClick={handleMenuToggle}
      >
        {/* Ícone simples */}
        <span style={{ fontSize: "2rem" }}><Menu size={24} />{" "}</span>
      </button>

      {/* MENU MOBILE */}
      <div className={`${Styles["mobile-menu"]} ${isMenuOpen ? Styles.show : ""}`}>
        <nav>
          <Link to="/" onClick={handleMenuToggle}>Home</Link>
          <Link to="/voluntario" onClick={handleMenuToggle}>Seja Voluntário</Link>
        </nav>
      </div>
    </header>
  );
}
