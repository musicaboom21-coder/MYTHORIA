import { useState } from "react";
import {
  Compass, Egg, Gem, Heart, Home, Leaf, Map, PawPrint,
  Shield, ShoppingBag, Sparkles, Swords, Users, Zap
} from "lucide-react";
import IslandScene from "./IslandScene";

type Section = "isla" | "monstruos" | "criadero" | "aventuras";

const sectionCopy: Record<Section, { title: string; subtitle: string }> = {
  isla: { title: "Tu primer refugio", subtitle: "Un pequeño rincón de un mundo inmenso. Aquí comienza tu leyenda." },
  monstruos: { title: "Archivo de criaturas", subtitle: "Cada criatura guarda una historia, un elemento y un poder únicos." },
  criadero: { title: "El corazón del hábitat", subtitle: "Muy pronto podrás incubar huevos y descubrir nuevas especies." },
  aventuras: { title: "El horizonte te espera", subtitle: "Explora territorios, encuentra criaturas y escribe tu propia leyenda." }
};

export default function App() {
  const [active, setActive] = useState<Section>("isla");
  const [notice, setNotice] = useState("¡Bienvenido, guardián! Tu aventura acaba de comenzar.");

  const navigate = (section: Section) => {
    setActive(section);
    setNotice(section === "isla" ? "Has regresado a tu isla." : sectionCopy[section].subtitle);
  };

  return (
    <main className="game-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); navigate("isla"); }}>
          <span className="brand-mark"><Sparkles size={22} /></span>
          <span className="brand-copy"><strong>MYTHORIA</strong><small>UN MUNDO POR DESCUBRIR</small></span>
        </a>
        <div className="topbar-center"><span className="online-dot" /> MUNDO EN CALMA <span className="season-tag">TEMPORADA I</span></div>
        <div className="player-chip"><span className="player-avatar"><Users size={17} /></span><span><b>Nuevo guardián</b><small>Nivel 1</small></span></div>
      </header>

      <div className="game-layout">
        <aside className="sidebar">
          <div className="side-label">TU MUNDO</div>
          <button className={active === "isla" ? "nav-item active" : "nav-item"} onClick={() => navigate("isla")}><Home size={18} /><span>Mi isla</span><span className="nav-arrow">›</span></button>
          <button className={active === "monstruos" ? "nav-item active" : "nav-item"} onClick={() => navigate("monstruos")}><PawPrint size={18} /><span>Mis monstruos</span><span className="nav-count">0</span></button>
          <button className={active === "criadero" ? "nav-item active" : "nav-item"} onClick={() => navigate("criadero")}><Egg size={18} /><span>Criadero</span><span className="nav-count">0</span></button>
          <button className={active === "aventuras" ? "nav-item active" : "nav-item"} onClick={() => navigate("aventuras")}><Compass size={18} /><span>Aventuras</span><span className="nav-arrow">›</span></button>

          <div className="side-divider" />
          <div className="side-label">PRÓXIMAMENTE</div>
          <div className="locked-item"><Swords size={17} /><span>Combate</span><span className="lock-pill">PRONTO</span></div>
          <div className="locked-item"><ShoppingBag size={17} /><span>Mercado</span><span className="lock-pill">PRONTO</span></div>
          <div className="locked-item"><Users size={17} /><span>Alianza</span><span className="lock-pill">PRONTO</span></div>

          <div className="sidebar-bottom">
            <div className="guide-card"><div className="guide-icon"><Sparkles size={18} /></div><b>Tu aventura comienza aquí</b><p>Descubre, cría y evoluciona criaturas extraordinarias.</p><span>CAPÍTULO 01 · EL DESPERTAR</span></div>
            <div className="version-label">MYTHORIA ALPHA <span>0.1.0</span></div>
          </div>
        </aside>

        <section className="world-panel">
          <div className="world-heading">
            <div><div className="eyebrow"><Map size={13} /> ARCHIPIÉLAGO DEL ORIGEN</div><h1>{sectionCopy[active].title}</h1><p>{sectionCopy[active].subtitle}</p></div>
            <div className="world-badge"><span className="badge-spark"><Sparkles size={15} /></span><span><b>Territorio inicial</b><small>Zona segura</small></span></div>
          </div>

          {active === "isla" ? (
            <div className="scene-card">
              <div className="scene-topline"><span><span className="live-dot" /> VISTA DE TU ISLA</span><span>ISLA 01 <b>✦</b></span></div>
              <IslandScene />
              <div className="scene-caption"><span className="caption-icon"><Leaf size={16} /></span><span><b>Isla del Alba</b><small>Un refugio entre las nubes</small></span><span className="caption-status">EN DESARROLLO</span></div>
            </div>
          ) : (
            <div className="coming-panel">
              <div className="coming-orb"><Sparkles size={34} /></div>
              <span className="eyebrow">UN NUEVO DESCUBRIMIENTO</span>
              <h2>{sectionCopy[active].title}</h2>
              <p>{sectionCopy[active].subtitle}</p>
              <span className="coming-tag">ESTA REGIÓN SE ESTÁ DESPERTANDO</span>
            </div>
          )}

          <div className="notice-bar"><Sparkles size={15} /><span>{notice}</span></div>

          <div className="lower-grid">
            <article className="info-card">
              <div className="info-icon mint"><Heart size={18} /></div><div><span className="card-kicker">TU PRIMER COMPAÑERO</span><h3>Una amistad por descubrir</h3><p>Pronto podrás conocer, cuidar y entrenar a tu primera criatura.</p></div><span className="card-symbol">✧</span>
            </article>
            <article className="info-card">
              <div className="info-icon gold"><Zap size={18} /></div><div><span className="card-kicker">ENERGÍA DEL MUNDO</span><h3>La magia está despertando</h3><p>Los cristales antiguos guardan secretos que esperan ser revelados.</p></div><span className="card-symbol">✧</span>
            </article>
          </div>
        </section>

        <aside className="right-rail">
          <section className="resource-card"><div className="rail-title">TUS RECURSOS <Sparkles size={14} /></div><div className="resource-row"><span className="resource-icon coin">✦</span><span><b>Oro</b><small>Moneda del reino</small></span><strong>250</strong></div><div className="resource-row"><span className="resource-icon gem"><Gem size={16} /></span><span><b>Gemas</b><small>Esencia cristalina</small></span><strong>25</strong></div><div className="resource-row"><span className="resource-icon food">✿</span><span><b>Alimento</b><small>Para tus criaturas</small></span><strong>100</strong></div></section>
          <section className="mission-card"><div className="rail-title">PRIMEROS PASOS <span>0/3</span></div><div className="mission-progress"><i /></div><div className="mission-row"><span className="mission-check">1</span><span><b>Explora tu isla</b><small>Conoce tu nuevo hogar</small></span></div><div className="mission-row muted"><span className="mission-check">2</span><span><b>Encuentra una criatura</b><small>Próximamente</small></span></div><div className="mission-row muted"><span className="mission-check">3</span><span><b>Construye un hábitat</b><small>Próximamente</small></span></div></section>
          <section className="element-card"><div className="element-glow"><Sparkles size={20} /></div><span className="card-kicker">LOS ELEMENTOS</span><h3>La esencia de Mythoria</h3><p>Fuego, agua, tierra, aire y fuerzas aún desconocidas dan forma a cada criatura.</p><div className="element-dots"><i className="fire">✦</i><i className="water">✦</i><i className="earth">✦</i><i className="air">✦</i><i className="arcane">✧</i></div></section>
        </aside>
      </div>
      <footer className="footer"><span>© 2026 MYTHORIA · UN UNIVERSO ORIGINAL</span><span>HECHO PARA EXPLORAR LO IMPOSIBLE <span className="footer-star">✦</span></span></footer>
    </main>
  );
}
