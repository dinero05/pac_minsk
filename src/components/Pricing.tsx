import { minskParts, nowRowId, pcTariffs, priceOf, psTariffs, type Tariff } from "../data";
import { TariffSwitch } from "./TariffSwitch";

type Props = { now: Date; tariff: Tariff; onTariff: (tariff: Tariff) => void };

export function Pricing({ now, tariff, onTariff }: Props) {
  const { hour } = minskParts(now);
  const current = nowRowId(hour);
  const dayName = tariff === "wd" ? "будни" : "выходные";

  return (
    <section className="section" id="price">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>Цены</h2>
        </div>
        <div className="price-bar reveal">
          <TariffSwitch tariff={tariff} name="tariff-price" onChange={onTariff} />
          <p aria-live="polite">{dayName}</p>
        </div>

        <div className="price-list reveal">
          <div className="price-row price-row--head">
            <div>Тариф</div>
            <div>STANDART</div>
            <div>VIP</div>
          </div>
          {pcTariffs.map((row) => {
            const active = row.id === current;
            return (
              <div className={active ? "price-row is-now" : "price-row"} key={row.id}>
                <div className="who">
                  {row.label}
                  {active ? <em>сейчас</em> : null}
                </div>
                <div className="obox">
                  <span className="obox__cap">STANDART</span>
                  <span className="obox__n" key={`${tariff}-s-${row.id}`}>
                    {priceOf(row.standart, tariff)}
                  </span>
                </div>
                <div className="obox obox--vip">
                  <span className="obox__cap">VIP</span>
                  <span className="obox__n" key={`${tariff}-v-${row.id}`}>
                    {priceOf(row.vip, tariff)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="fine reveal">
          Выходные — с пятницы 18:00 до воскресенья 23:59 и в праздники. 24 часа считаются с момента активации: 50 BYN
          STANDART, 60 BYN VIP.
        </p>

        <div className="ps-block reveal">
          <h3>PS5</h3>
          <div className="ps-grid">
            {psTariffs.map((item) => (
              <article key={item.id}>
                <p>{item.label}</p>
                <strong>
                  {item.price}
                  <small>BYN</small>
                </strong>
              </article>
            ))}
          </div>
        </div>

        <ul className="facts reveal">
          <li>Наличные и карты</li>
          <li>Можно со своей периферией</li>
          <li>Клубные аккаунты</li>
          <li>Бар и кальян 18+</li>
        </ul>
      </div>
    </section>
  );
}
