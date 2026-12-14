import { Baby, GraduationCap, Sun, type LucideIcon } from "lucide-react";
import { siteConfig } from "./site-config";

export type GroupPreview = {
  id: string;
  title: string;
  age: string;
  desc: string;
  icon: LucideIcon;
  gradient: string;
};

export const groupPreviews: GroupPreview[] = [
  {
    id: "toddler",
    title: "Ясельная группа",
    age: "1,5 – 3 года",
    desc: "Мягкая адаптация, сенсорное развитие и первые навыки общения в игровой форме.",
    icon: Baby,
    gradient: "from-[#FDE68A] via-[#FCD34D] to-[#F59E0B]",
  },
  {
    id: "preschool",
    title: "Старшая группа",
    age: "4 – 6 лет",
    desc: "Развитие речи, творческие мастерские и подготовка к школе.",
    icon: GraduationCap,
    gradient: "from-[#FCD34D] via-[#FBBF24] to-[#F97316]",
  },
  {
    id: "weekend",
    title: "Группа выходного дня",
    age: "Сб 9:00 – 17:00",
    desc: "Субботние занятия, прогулки и творчество — по записи, от 3 часов.",
    icon: Sun,
    gradient: "from-[#FED7AA] via-[#FDBA74] to-[#F59E0B]",
  },
];

export type Group = {
  id: string;
  title: string;
  age: string;
  format: string;
  description: string;
  features: string[];
  price: string;
  schedule: string;
  icon: LucideIcon;
  gradient: string;
};

export const groups: Group[] = [
  {
    id: "toddler",
    title: "Ясельная группа",
    age: "1,5–3 года",
    format: "Кратковременное или дневное пребывание",
    description:
      "Мягкая и бережная адаптация к саду. В игровой форме развиваем речь, сенсорику и первые навыки общения, помогаем малышу привыкнуть к режиму и самостоятельности.",
    features: [
      "Индивидуальный подход и бережная адаптация",
      "Сенсорные игры и развитие речи",
      "Сбалансированное питание",
      "Ежедневные фото- и видеоотчёты родителям",
    ],
    price: siteConfig.pricing.short.price,
    schedule: "7:00–13:00 / 7:00–19:00",
    icon: Baby,
    gradient: "from-[#FDE68A] via-[#FCD34D] to-[#F59E0B]",
  },
  {
    id: "preschool",
    title: "Старшая группа",
    age: "4–6 лет",
    format: "Кратковременное или дневное пребывание",
    description:
      "Подготовка к школе, развитие речи, математика в игре, творческие мастерские и английский язык. Учимся дружить, договариваться и уверенно выражать себя.",
    features: [
      "Подготовка к первому классу",
      "Творчество, музыка и английский язык",
      "Прогулки и подвижные игры каждый день",
      "Ежедневные фото- и видеоотчёты родителям",
    ],
    price: siteConfig.pricing.full.price,
    schedule: "7:00–19:00",
    icon: GraduationCap,
    gradient: "from-[#FCD34D] via-[#FBBF24] to-[#F97316]",
  },
  {
    id: "weekend",
    title: "Группа выходного дня",
    age: "Сб 9:00–17:00",
    format: "По записи",
    description:
      "Субботние занятия, прогулки и творческие мастерские для тех, кому нужен гибкий формат. Можно оставить ребёнка на полный день или всего на пару часов.",
    features: [
      "Гибкий график: от 3 часов",
      "Питание, занятия и прогулка",
      "Небольшие группы",
      "Запись заранее по телефону",
    ],
    price: siteConfig.pricing.weekend.price,
    schedule: "Сб 9:00–17:00",
    icon: Sun,
    gradient: "from-[#FED7AA] via-[#FDBA74] to-[#F59E0B]",
  },
];
