import { branches } from "../data";
import { IconArrow, IconPhone, IconPin } from "./Icons";

export function Branches() {
  return (
    <section className="section" id="branches">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>Где мы</h2>
        </div>
        <div className="branches">
          {branches.map((branch) => (
            <article className="branch reveal" key={branch.id}>
              <p className="kicker">
                <IconPin className="icon" />
                {branch.place}
              </p>
              <h3>{branch.address}</h3>
              <p className="branch__area">{branch.area}</p>
              <ul>
                {branch.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="branch__foot">
                <a className="branch__phone" href={`tel:${branch.phone}`}>
                  <IconPhone className="icon" />
                  {branch.phoneText}
                </a>
                <div className="actions actions--split">
                  <a className="btn btn-primary" href={`tel:${branch.phone}`}>
                    Позвонить
                  </a>
                  <a className="btn btn-ghost" href={branch.map} target="_blank" rel="noreferrer">
                    Маршрут
                    <IconArrow className="icon" />
                  </a>
                </div>
                <a className="text-link" href={branch.instagram} target="_blank" rel="noreferrer">
                  {branch.instagramText}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
