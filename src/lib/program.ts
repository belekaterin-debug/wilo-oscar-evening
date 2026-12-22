export type NodeId = "kr" | "fs" | "ga" | "tb" | "ak";

export interface ProgramNode {
  id: NodeId;
  code: string;
  title: string;
  timing: string;
  description: string;
}

export const PROGRAM: readonly ProgramNode[] = [
  {
    id: "kr",
    code: "КР-01",
    title: "Клапан Радости",
    timing: "17:00 — Сбор гостей",
    description:
      "Первичное заполнение системы игристым. Режим работы: свободный нетворкинг, встреча коллег без галстуков (но в смокингах) и настройка на праздничную волну.",
  },
  {
    id: "fs",
    code: "ФС-02",
    title: "Фото-Сенсор",
    timing: "17:00 – 17:30 — Красная дорожка",
    description:
      "Контрольный замер стиля и улыбок. Профессиональная съемка на фоне пресс-волла для пополнения архива самых ярких кадров.",
  },
  {
    id: "ga",
    code: "ГА-03",
    title: "Генератор Аплодисментов",
    timing: "17:30 – 18:00 — Торжественная церемония",
    description:
      "Выход на номинальную мощность. Подведение итогов, чествование авторитетных экспертов и вручение заслуженных наград за смелые инженерные решения.",
  },
  {
    id: "tb",
    code: "ТБ-04",
    title: "Тепловой Баланс",
    timing: "18:00 – 22:30 — Гала-ужин",
    description:
      "Высокоточная подача авторских блюд от шеф-повара Waldorf Astoria. Гарантированное поддержание комфортной температуры беседы и идеального гастрономического давления.",
  },
  {
    id: "ak",
    code: "АК-05",
    title: "Акустический Контур",
    timing: "19:30 – 22:30 — Шоу-программа и танцы",
    description:
      "Живой звук, харизматичный ведущий и танцевальные ритмы. Уровень шума на танцполе соответствует ГОСТу «Гулять так гулять».",
  },
];

export const DEFAULT_GUEST = "Уважаемый Гость";

/** Имя из параметра ?name=…; пустое или отсутствующее — «Уважаемый Гость». */
export function guestName(raw: unknown): string {
  if (typeof raw !== "string" && typeof raw !== "number") return DEFAULT_GUEST;
  const name = String(raw).replace(/\+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
  return name || DEFAULT_GUEST;
}
