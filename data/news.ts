export type NewsItem = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  gradient: string;
};

export const newsItems: NewsItem[] = [
  {
    id: "1",
    title: "Осенний утренник",
    date: "25.10.2026",
    excerpt: "Приглашаем родителей на наш ежегодный праздник осени!",
    gradient: "from-[#FDE68A] via-[#FCD34D] to-[#F59E0B]",
  },
  {
    id: "2",
    title: "Новое сенсорное оборудование",
    date: "20.10.2026",
    excerpt: "В группах появились новые развивающие комплексы для малышей.",
    gradient: "from-[#FED7AA] via-[#FDBA74] to-[#F97316]",
  },
];
