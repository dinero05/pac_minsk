import { cloneElement, isValidElement, useEffect, useId, useRef, useState, type FormEvent, type ReactElement, type ReactNode } from "react";
import {
  branches,
  minskDateInput,
  packageLabel,
  packagesFor,
  quotePrice,
  zoneLabel,
  type BranchId,
  type Tariff,
  type Zone,
} from "../data";

type Preset = { id: number; zone: Zone; packageId: string } | null;

type Values = {
  branch: BranchId | "";
  zone: Zone | "";
  packageId: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  guests: string;
  comment: string;
};

const empty = (): Values => ({
  branch: "",
  zone: "",
  packageId: "",
  date: "",
  time: "",
  name: "",
  phone: "",
  guests: "2",
  comment: "",
});

function validPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("375")) return true;
  if (digits.length === 11 && digits.startsWith("80")) return true;
  if (digits.length === 9) return true;
  return false;
}

function validate(values: Values) {
  const errors: Partial<Record<keyof Values, string>> = {};
  const today = minskDateInput();
  if (!values.branch) errors.branch = "Выберите филиал.";
  if (!values.zone) errors.zone = "Выберите зону.";
  if (!values.packageId) errors.packageId = "Выберите пакет.";
  if (!values.date) errors.date = "Укажите дату.";
  else if (values.date < today) errors.date = "Эта дата уже прошла по времени Минска.";
  if (!values.time) errors.time = "Укажите время.";
  const name = values.name.trim();
  if (name.length < 2) errors.name = "Напишите, как к вам обращаться.";
  if (!validPhone(values.phone)) errors.phone = "Нужен номер в формате +375 44 000-00-00.";
  const guests = Number(values.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 8) errors.guests = "Гостей может быть от 1 до 8.";
  if (values.comment.trim().length > 400) errors.comment = "Комментарий длиннее 400 символов.";
  return errors;
}

const fields: (keyof Values)[] = ["branch", "zone", "packageId", "date", "time", "name", "phone", "guests", "comment"];

const fieldAnchor: Record<keyof Values, string> = {
  branch: "field-branch",
  zone: "field-zone",
  packageId: "field-package",
  date: "field-date",
  time: "field-time",
  name: "field-name",
  phone: "field-phone",
  guests: "field-guests",
  comment: "field-comment",
};

type Props = { tariff: Tariff; preset: Preset };

export function Booking({ tariff, preset }: Props) {
  const [values, setValues] = useState<Values>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [submitCount, setSubmitCount] = useState(0);
  const [done, setDone] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const errors = validate(values);
  const errorKeys = fields.filter((key) => errors[key]);
  const failed = submitCount > 0 && errorKeys.length > 0;
  const packages = packagesFor(values.zone, tariff);
  const price = quotePrice(values.zone, values.packageId, tariff);
  const today = minskDateInput();

  useEffect(() => {
    if (!preset) return;
    setDone(false);
    setValues((current) => ({ ...current, zone: preset.zone, packageId: preset.packageId }));
  }, [preset]);

  useEffect(() => {
    if (failed) summaryRef.current?.focus();
  }, [failed, submitCount]);

  useEffect(() => {
    if (!done) return;
    successRef.current?.focus();
    successRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [done]);

  const touch = (key: keyof Values) => setTouched((current) => ({ ...current, [key]: true }));

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => {
      const next = { ...current, [key]: value };
      if (key === "zone") next.packageId = "";
      return next;
    });
  };

  const show = (key: keyof Values) => Boolean(touched[key] && errors[key]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextTouched = Object.fromEntries(fields.map((key) => [key, true])) as Record<keyof Values, boolean>;
    setTouched(nextTouched);
    setSubmitCount((count) => count + 1);
    if (Object.keys(validate(values)).length === 0) setDone(true);
  };

  if (done) {
    const branch = branches.find((item) => item.id === values.branch);
    return (
      <section className="section" id="book">
        <div className="wrap book-done">
          <h2 id={titleId} tabIndex={-1} ref={successRef}>
            Пока без отправки
          </h2>
          <p className="sec-lead">
            Это только превью. Администратору ничего не ушло — форму ещё нужно подключить к Telegram или почте.
          </p>
          <dl className="receipt">
            <div>
              <dt>Филиал</dt>
              <dd>{branch?.address}</dd>
            </div>
            <div>
              <dt>Зона</dt>
              <dd>{values.zone ? zoneLabel[values.zone] : ""}</dd>
            </div>
            <div>
              <dt>Пакет</dt>
              <dd>{packageLabel(values.packageId)}</dd>
            </div>
            <div>
              <dt>Когда</dt>
              <dd>
                {values.date.split("-").reverse().join(".")} · {values.time}
              </dd>
            </div>
            <div>
              <dt>Гость</dt>
              <dd>
                {values.name.trim()} · {values.phone.trim()}
              </dd>
            </div>
            <div>
              <dt>Сумма</dt>
              <dd>{price === null ? "уточнит администратор" : `${price} BYN`}</dd>
            </div>
          </dl>
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => {
              setDone(false);
              setSubmitCount(0);
              setTouched({});
              setValues(empty());
            }}
          >
            Новая заявка
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="section" id="book">
      <div className="wrap book">
        <div>
          <div className="sec-head">
            <h2 id={titleId}>Запись</h2>
            <p className="sec-lead">
              Пока форма только считает сумму. Чтобы забронировать стол, позвоните в филиал. Уведомления администратору
              подключим, когда скажете куда слать: Telegram или почта.
            </p>
          </div>

          {failed ? (
            <div className="summary" role="alert" tabIndex={-1} ref={summaryRef} aria-labelledby="error-title">
              <h3 id="error-title">Проверьте форму</h3>
              <ul>
                {errorKeys.map((key) => (
                  <li key={key}>
                    <a
                      href={`#${fieldAnchor[key]}`}
                      onClick={(event) => {
                        event.preventDefault();
                        document.getElementById(fieldAnchor[key])?.focus();
                      }}
                    >
                      {errors[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <form className="form-grid" noValidate onSubmit={onSubmit} aria-labelledby={titleId}>
            <Field label="Филиал" id="field-branch" error={show("branch") ? errors.branch : ""} className="">
              <select
                id="field-branch"
                value={values.branch}
                aria-invalid={show("branch") || undefined}
                onBlur={() => touch("branch")}
                onChange={(event) => set("branch", event.target.value as BranchId | "")}
              >
                <option value="">Выберите филиал</option>
                {branches.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.address}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Зона" id="field-zone" error={show("zone") ? errors.zone : ""}>
              <select
                id="field-zone"
                value={values.zone}
                aria-invalid={show("zone") || undefined}
                onBlur={() => touch("zone")}
                onChange={(event) => set("zone", event.target.value as Zone | "")}
              >
                <option value="">Выберите зону</option>
                <option value="standart">STANDART</option>
                <option value="vip">VIP</option>
                <option value="ps">PS5</option>
              </select>
            </Field>

            <Field label="Пакет" id="field-package" error={show("packageId") ? errors.packageId : ""}>
              <select
                id="field-package"
                value={values.packageId}
                disabled={!values.zone}
                aria-invalid={show("packageId") || undefined}
                onBlur={() => touch("packageId")}
                onChange={(event) => set("packageId", event.target.value)}
              >
                <option value="">{values.zone ? "Выберите пакет" : "Сначала выберите зону"}</option>
                {packages.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Гостей" id="field-guests" error={show("guests") ? errors.guests : ""}>
              <input
                id="field-guests"
                inputMode="numeric"
                value={values.guests}
                aria-invalid={show("guests") || undefined}
                onBlur={() => touch("guests")}
                onChange={(event) => set("guests", event.target.value)}
              />
            </Field>

            <Field label="Дата" id="field-date" error={show("date") ? errors.date : ""}>
              <input
                id="field-date"
                type="date"
                min={today}
                value={values.date}
                aria-invalid={show("date") || undefined}
                onBlur={() => touch("date")}
                onChange={(event) => set("date", event.target.value)}
              />
            </Field>

            <Field label="Время" id="field-time" error={show("time") ? errors.time : ""}>
              <input
                id="field-time"
                type="time"
                value={values.time}
                aria-invalid={show("time") || undefined}
                onBlur={() => touch("time")}
                onChange={(event) => set("time", event.target.value)}
              />
            </Field>

            <Field label="Имя" id="field-name" error={show("name") ? errors.name : ""}>
              <input
                id="field-name"
                autoComplete="name"
                value={values.name}
                aria-invalid={show("name") || undefined}
                onBlur={() => touch("name")}
                onChange={(event) => set("name", event.target.value)}
              />
            </Field>

            <Field label="Телефон" id="field-phone" error={show("phone") ? errors.phone : ""}>
              <input
                id="field-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+375 44 000-00-00"
                value={values.phone}
                aria-invalid={show("phone") || undefined}
                onBlur={() => touch("phone")}
                onChange={(event) => set("phone", event.target.value)}
              />
            </Field>

            <Field label="Комментарий" id="field-comment" required={false} error={show("comment") ? errors.comment : ""} className="span-2">
              <textarea
                id="field-comment"
                rows={3}
                value={values.comment}
                aria-invalid={show("comment") || undefined}
                onBlur={() => touch("comment")}
                onChange={(event) => set("comment", event.target.value)}
              />
            </Field>

            <div className="span-2 form-actions">
              <button className="btn btn-primary" type="submit">
                Проверить заявку
              </button>
              <p>На живом сайте кнопка будет отправлять заявку администратору.</p>
            </div>
          </form>
        </div>

        <aside className="ticket" aria-live="polite">
          <p className="kicker">Итого</p>
          <h3>{values.name.trim() || "Имя"}</h3>
          <dl>
            <div>
              <dt>Филиал</dt>
              <dd>{branches.find((item) => item.id === values.branch)?.short ?? "—"}</dd>
            </div>
            <div>
              <dt>Зона</dt>
              <dd>{values.zone ? zoneLabel[values.zone] : "—"}</dd>
            </div>
            <div>
              <dt>Пакет</dt>
              <dd>{values.packageId ? packageLabel(values.packageId) : "—"}</dd>
            </div>
            <div>
              <dt>Тариф</dt>
              <dd>{tariff === "wd" ? "Будни" : "Выходные"}</dd>
            </div>
          </dl>
          <p className="ticket__sum">
            <span>Ориентир</span>
            <strong>{price === null ? "—" : `${price} BYN`}</strong>
          </p>
        </aside>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  error,
  className = "",
  required = true,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  className?: string;
  required?: boolean;
  children: ReactNode;
}) {
  const errorId = `${id}-error`;
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<{ "aria-describedby"?: string; "aria-required"?: boolean }>, {
        "aria-describedby": error ? errorId : undefined,
        "aria-required": required,
      })
    : children;
  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={id}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : <span className="opt"> необязательно</span>}
      </label>
      {control}
      {error ? (
        <p className="err" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
