type Preset = { id: number; zone: "standart" | "vip" | "ps"; packageId: string };

type Props = { onPick: (preset: Preset) => void };

const zones = [
  {
    id: "hall",
    className: "zone zone--hall",
    title: "Общий зал",
    zone: "standart" as const,
    packageId: "1h",
    text: "18 ПК: Ryzen 5 5600, RTX 4060, 32 ГБ, монитор 180 Гц.",
    chips: ["18 ПК", "RTX 4060", "180 Гц", "HyperX"],
  },
  {
    id: "vip",
    className: "zone zone--vip",
    title: "VIP",
    zone: "vip" as const,
    packageId: "1h",
    text: "6 ПК: Ryzen 5 7600, RTX 4060 Ti. Сутки — 60 BYN.",
    chips: ["6 ПК", "RTX 4060 Ti", "180 Гц", "меньше людей"],
  },
  {
    id: "ps",
    className: "zone zone--ps",
    title: "Комнаты PS5",
    zone: "ps" as const,
    packageId: "ps1",
    text: "Две консоли. Час, 3 часа, 5 часов или ночь.",
    chips: ["2 консоли", "от 15 BYN", "ночь 50 BYN"],
  },
];

export function Zones({ onPick }: Props) {
  return (
    <section className="section" id="zones">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2>Залы</h2>
        </div>
        <div className="zones">
          {zones.map((zone) => (
            <a
              key={zone.id}
              className={`${zone.className} reveal`}
              href="#book"
              onClick={() => onPick({ id: Date.now(), zone: zone.zone, packageId: zone.packageId })}
            >
              <div>
                <h3>{zone.title}</h3>
                <p>{zone.text}</p>
              </div>
              <ul className="chips">
                {zone.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
            </a>
          ))}
          <article className="zone zone--lounge reveal">
            <div>
              <h3>Лаунж</h3>
              <p>Бар, закуски, кальян. На Братской ещё кухня, комнаты и большой экран.</p>
            </div>
            <div className="lounge__side">
              <ul className="chips">
                <li>Бар 18+</li>
                <li>Кальян 18+</li>
                <li>Наличные и карты</li>
                <li>Свои девайсы</li>
              </ul>
              <a className="text-link" href="#branches">
                Адреса филиалов
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
