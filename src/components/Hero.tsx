import { liveOffer, minskParts, type Tariff } from "../data";

type Props = {
  now: Date;
  tariff: Tariff;
};

export function Hero({ now, tariff }: Props) {
  const { hour } = minskParts(now);
  const offer = liveOffer(hour, tariff);

  return (
    <section className="hero" id="top">
      <img className="hero__photo" src={`${import.meta.env.BASE_URL}hero.jpg`} alt="" />
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__content">
        <p className="kicker">Минск-Мир · открыты 24/7</p>
        <h1>
          Компьютерный клуб
          <br />
          на Левина и Братской.
        </h1>
        <p className="lede">Общий зал, VIP, PS5, бар и кальян. От 6 BYN/час.</p>
        <div className="actions">
          <a className="btn btn-primary" href="#book">
            Забронировать
          </a>
          <a className="btn btn-ghost" href="#price">
            Прайс
          </a>
        </div>
        <p className="hero__now">
          Сейчас: {offer.title} · STANDART {offer.standart} BYN · VIP {offer.vip} BYN
        </p>
      </div>
    </section>
  );
}
