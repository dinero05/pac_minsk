import type { Tariff } from "../data";

type Props = {
  tariff: Tariff;
  name: string;
  onChange: (tariff: Tariff) => void;
};

export function TariffSwitch({ tariff, name, onChange }: Props) {
  return (
    <fieldset className="switch">
      <legend className="sr">Тариф дня</legend>
      <label className={tariff === "wd" ? "is-on" : ""}>
        <input type="radio" name={name} checked={tariff === "wd"} onChange={() => onChange("wd")} />
        Будни
      </label>
      <label className={tariff === "we" ? "is-on" : ""}>
        <input type="radio" name={name} checked={tariff === "we"} onChange={() => onChange("we")} />
        Выходные
      </label>
    </fieldset>
  );
}
