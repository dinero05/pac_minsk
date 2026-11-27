import { specs } from "../data";

export function Gear() {
  return (
    <section className="section" id="gear">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>ПК</h2>
          <p className="sec-lead">Состав на Левина. На Братской уточняйте по телефону.</p>
        </div>
        <div className="spec reveal">
          <div className="spec__head">
            <div className="spec__h spec__h--equip">Железо</div>
            <div className="spec__h">STANDART · 18</div>
            <div className="spec__h spec__h--vip">VIP · 6</div>
          </div>
          {specs.map((row) => (
            <div className="spec__row" key={row[0]}>
              <div className="spec__label">{row[0]}</div>
              <div>{row[1]}</div>
              <div>{row[2]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
