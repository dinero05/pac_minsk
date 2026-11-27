import { branches } from "../data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <p className="logo__word">
            <strong>PAC</strong>
            <small>GAME CLUB</small>
          </p>
          <p>Два зала в Минск-Мире. 24/7.</p>
        </div>
        <div>
          <p className="kicker">Филиалы</p>
          {branches.map((branch) => (
            <p className="footer__place" key={branch.id}>
              <a href={`tel:${branch.phone}`}>{branch.phoneText}</a>
              <span>{branch.address}</span>
            </p>
          ))}
        </div>
        <div>
          <p className="kicker">Связь</p>
          <p>
            <a href="mailto:pacgamingclub@gmail.com">pacgamingclub@gmail.com</a>
          </p>
          <p>
            <a href="https://www.instagram.com/pac_levina/" target="_blank" rel="noreferrer">
              Instagram · Левина
            </a>
          </p>
          <p>
            <a href="https://www.instagram.com/pac_bratskaya/" target="_blank" rel="noreferrer">
              Instagram · Братская
            </a>
          </p>
        </div>
      </div>
      <div className="wrap footer__bar">
        <p>© {new Date().getFullYear()} PAC Game Club</p>
        <p>24/7</p>
      </div>
    </footer>
  );
}

export function Dock({ hidden }: { hidden: boolean }) {
  return (
    <div className={hidden ? "dock is-hidden" : "dock"}>
      <a className="btn btn-ghost" href="#price">
        Цены
      </a>
      <a className="btn btn-primary" href="#book">
        Запись
      </a>
    </div>
  );
}
