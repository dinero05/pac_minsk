export type Tariff = "wd" | "we";
export type Zone = "standart" | "vip" | "ps";

export type Money = { wd: number; we: number };

export type PcTariff = {
  id: string;
  label: string;
  time: string;
  standart: Money;
  vip: Money;
};

export const pcTariffs: PcTariff[] = [
  { id: "1h", label: "1 час", time: "", standart: { wd: 6, we: 7 }, vip: { wd: 7, we: 8 } },
  { id: "3h", label: "3 часа", time: "", standart: { wd: 15, we: 18 }, vip: { wd: 18, we: 21 } },
  { id: "5h", label: "5 часов", time: "", standart: { wd: 24, we: 29 }, vip: { wd: 29, we: 34 } },
  { id: "morning", label: "Утро 8:00–13:00", time: "8:00–13:00", standart: { wd: 14, we: 15 }, vip: { wd: 15, we: 17 } },
  { id: "day", label: "День 13:00–18:00", time: "13:00–18:00", standart: { wd: 18, we: 22 }, vip: { wd: 22, we: 25 } },
  { id: "night", label: "Ночь 22:00–8:00", time: "22:00–8:00", standart: { wd: 25, we: 30 }, vip: { wd: 30, we: 35 } },
  { id: "day24", label: "24 часа", time: "24 часа", standart: { wd: 50, we: 50 }, vip: { wd: 60, we: 60 } },
];

export const psTariffs = [
  { id: "ps1", label: "1 час", time: "", price: 15 },
  { id: "ps3", label: "3 часа", time: "", price: 35 },
  { id: "ps5", label: "5 часов", time: "", price: 45 },
  { id: "psnight", label: "Ночь", time: "", price: 50 },
];

export const branches = [
  {
    id: "levina",
    short: "Левина",
    address: "ул. Леонида Левина, 1А",
    place: "ЖК Happy Planet",
    area: "Район Минск-Мир, ориентир — метро «Аэродромная»",
    phone: "+375447657883",
    phoneText: "+375 44 765-78-83",
    instagram: "https://www.instagram.com/pac_levina/",
    instagramText: "@pac_levina",
    map: "https://yandex.by/maps/org/pac/157576272594/?ll=27.534550%2C53.868972&z=17",
    points: ["18 станций STANDART и 6 VIP", "2 консоли PS5", "Бар, кальян, гардероб", "RTX 4060 и 4060 Ti, 180 Гц"],
  },
  {
    id: "bratskaya",
    short: "Братская",
    address: "ул. Братская, 5",
    place: "ЖК Средиземноморский, 1 этаж",
    area: "350 метров от метро «Аэродромная»",
    phone: "+375445227427",
    phoneText: "+375 44 522-74-27",
    instagram: "https://www.instagram.com/pac_bratskaya/",
    instagramText: "@pac_bratskaya",
    map: "https://yandex.by/maps/?text=%D0%9C%D0%B8%D0%BD%D1%81%D0%BA%2C%20%D1%83%D0%BB.%20%D0%91%D1%80%D0%B0%D1%82%D1%81%D0%BA%D0%B0%D1%8F%2C%205%2C%20PAC",
    points: ["Отдельные комнаты", "Кухня, бар и кальян", "Большой экран", "Работаем 24/7"],
  },
] as const;

export type BranchId = (typeof branches)[number]["id"];

export const specs: [string, string, string][] = [
  ["Процессор", "AMD Ryzen 5 5600", "AMD Ryzen 5 7600"],
  ["Видеокарта", "GeForce RTX 4060 8 ГБ", "GeForce RTX 4060 Ti 8 ГБ"],
  ["Память", "32 ГБ DDR4", "32 ГБ DDR4"],
  ["Накопитель", "SSD", "SSD"],
  ["Монитор", "Xiaomi 24″, 180 Гц", "Xiaomi 24″, 180 Гц"],
  ["Периферия", "HyperX, кресло Knight", "HyperX, кресло Knight"],
  ["Интернет", ">1 Гбит/с", ">1 Гбит/с"],
];

export const ticker = [
  "CS2",
  "Dota 2",
  "Valorant",
  "GTA V",
  "Fortnite",
  "Apex",
  "Rust",
  "PUBG",
  "Warzone",
  "EA FC",
  "League of Legends",
  "Minecraft",
  "PS5",
  "Кальян",
  "Бар",
  "VIP",
];

export function minskParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Minsk",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return {
    weekday: pick("weekday"),
    hour: Number(pick("hour")),
    minute: pick("minute"),
    second: pick("second"),
  };
}

export function minskClock(date = new Date()) {
  const { hour, minute, second } = minskParts(date);
  return `${String(hour).padStart(2, "0")}:${minute}:${second}`;
}

export function minskDateInput(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Minsk",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function isWeekendTariff(date = new Date()) {
  const { weekday, hour } = minskParts(date);
  if (weekday === "Sat" || weekday === "Sun") return true;
  return weekday === "Fri" && hour >= 18;
}

export function priceOf(money: Money, tariff: Tariff) {
  return tariff === "wd" ? money.wd : money.we;
}

export function nowRowId(hour: number) {
  if (hour >= 8 && hour < 13) return "morning";
  if (hour >= 13 && hour < 18) return "day";
  if (hour >= 22 || hour < 8) return "night";
  return "1h";
}

export function liveOffer(hour: number, tariff: Tariff) {
  const row = (id: string) => pcTariffs.find((item) => item.id === id)!;
  if (hour >= 8 && hour < 13) {
    const item = row("morning");
    return {
      packageId: "morning",
      title: "Утро 8:00–13:00",
      time: "8:00–13:00",
      note: "5 часов до 13:00.",
      standart: priceOf(item.standart, tariff),
      vip: priceOf(item.vip, tariff),
    };
  }
  if (hour >= 13 && hour < 18) {
    const item = row("day");
    return {
      packageId: "day",
      title: "День 13:00–18:00",
      time: "13:00–18:00",
      note: "5 часов до 18:00.",
      standart: priceOf(item.standart, tariff),
      vip: priceOf(item.vip, tariff),
    };
  }
  if (hour >= 22 || hour < 8) {
    const item = row("night");
    return {
      packageId: "night",
      title: "Ночь 22:00–8:00",
      time: "22:00–8:00",
      note: "С 22:00 до 8:00.",
      standart: priceOf(item.standart, tariff),
      vip: priceOf(item.vip, tariff),
    };
  }
  const item = row("1h");
  return {
    packageId: "1h",
      title: "1 час",
      time: "18:00–22:00",
      note: "Сейчас почасовая оплата.",
    standart: priceOf(item.standart, tariff),
    vip: priceOf(item.vip, tariff),
  };
}

export function packagesFor(zone: Zone | "", tariff: Tariff) {
  if (zone === "ps") {
    return psTariffs.map((item) => ({
      id: item.id,
      label: `${item.label} · ${item.price}\u00A0BYN`,
    }));
  }
  if (zone === "standart" || zone === "vip") {
    return pcTariffs.map((item) => {
      const sum = priceOf(zone === "vip" ? item.vip : item.standart, tariff);
      return { id: item.id, label: `${item.label} · ${sum}\u00A0BYN` };
    });
  }
  return [];
}

export function quotePrice(zone: Zone | "", packageId: string, tariff: Tariff) {
  if (!zone || !packageId) return null;
  if (zone === "ps") {
    return psTariffs.find((item) => item.id === packageId)?.price ?? null;
  }
  const row = pcTariffs.find((item) => item.id === packageId);
  if (!row) return null;
  return priceOf(zone === "vip" ? row.vip : row.standart, tariff);
}

export function packageLabel(packageId: string) {
  return (
    pcTariffs.find((item) => item.id === packageId)?.label ??
    psTariffs.find((item) => item.id === packageId)?.label ??
    packageId
  );
}

export const zoneLabel: Record<Zone, string> = {
  standart: "STANDART",
  vip: "VIP",
  ps: "PS5",
};
