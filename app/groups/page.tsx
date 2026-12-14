import Link from "next/link";
import { CheckCircle2, Clock, ArrowRight, Users } from "lucide-react";
import { siteConfig } from "@/data/site-config";

export const metadata = {
  title: "Наши группы",
  description:
    "Группы детского сада «ТоптыжкА» в Ставрополе: ясельная группа 1,5–3 года, старшая группа 4–6 лет и группа выходного дня.",
};

const GROUPS = [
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
  },
];

export default function GroupsPage() {
  return (
    <main className="py-16 lg:py-24 bg-bg-alt min-h-screen pt-24 lg:pt-32">
      <div className="container-x">
        <div className="text-center mb-10 lg:mb-16 max-w-2xl mx-auto">
          <span className="text-sm font-bold text-accent uppercase tracking-widest mb-3 block">
            Группы
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink mb-3 lg:mb-4">
            Наши группы
          </h1>
          <p className="text-ink-light text-base lg:text-lg">
            Программы, адаптированные под возраст и потребности каждого ребёнка.
            Питание, занятия и прогулки уже включены в стоимость.
          </p>
        </div>

        <div className="space-y-6 lg:space-y-8">
          {GROUPS.map((group) => (
            <section
              key={group.id}
              id={group.id}
              className="scroll-mt-28 bg-white rounded-lg shadow-soft border border-border p-6 md:p-10"
            >
              <div className="grid lg:grid-cols-3 gap-6 lg:gap-10">
                <div className="lg:col-span-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-md bg-accent/15 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5 text-accent" />
                    </div>
                    <span className="inline-flex items-center gap-2 bg-ink text-white text-xs font-bold px-3 py-1.5 rounded-sm">
                      {group.age}
                    </span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-extrabold text-ink mb-2">
                    {group.title}
                  </h2>
                  <p className="text-sm text-ink-light mb-4">{group.format}</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-ink mb-1">
                    <Clock className="w-4 h-4 text-accent" />
                    {group.schedule}
                  </div>
                  <p className="text-sm font-bold text-accent">{group.price}</p>
                </div>

                <div className="lg:col-span-2">
                  <p className="text-ink-light leading-relaxed mb-5">
                    {group.description}
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {group.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-ink-light"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 lg:mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-xs text-ink-light">
                  Хотите посмотреть группу вживую? Запишитесь на экскурсию — покажем всё
                  и ответим на вопросы.
                </p>
                <Link
                  href="/enrollment"
                  className="inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-ink font-extrabold text-sm px-5 py-2.5 rounded-md transition-colors shrink-0"
                >
                  Записаться
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
