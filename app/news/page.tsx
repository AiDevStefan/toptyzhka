import Link from "next/link";
import type { Metadata } from "next";
import { newsItems } from "@/data/news";
import { CalendarDays, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Новости и мероприятия",
  description:
    "Новости и события детского сада «ТоптыжкА» в Ставрополе: праздники, занятия и жизнь групп.",
};

export default function NewsPage() {
  return (
    <main className="py-24 bg-bg-alt min-h-screen">
      <div className="container-x">
        <div className="mb-16 max-w-2xl">
          <h1 className="text-4xl font-extrabold text-ink mb-4">Новости и мероприятия</h1>
          <p className="text-ink-light text-lg">
            Следите за жизнью нашего детского сада. Здесь мы делимся самыми яркими моментами.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((news) => (
            <Link key={news.id} href={`/news/${news.id}`} className="group block h-full">
              <div className="bg-white rounded-lg overflow-hidden shadow-soft hover:shadow-card transition-all duration-300 border border-border h-full flex flex-col">
                <div className={`relative h-40 w-full overflow-hidden shrink-0 bg-gradient-to-br ${news.gradient}`}>
                  <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/25" />
                  <div className="absolute -bottom-10 -left-6 w-32 h-32 rounded-full bg-white/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/40 backdrop-blur-sm shadow-sm flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                      <CalendarDays className="w-8 h-8 text-ink/70" strokeWidth={1.75} />
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-sm text-accent mb-3 font-bold">
                    <CalendarDays className="w-4 h-4" />
                    {news.date}
                  </div>
                  <h2 className="text-xl font-bold text-ink mb-2 group-hover:text-accent transition-colors">
                    {news.title}
                  </h2>
                  <p className="text-ink-light text-sm leading-relaxed flex-1">
                    {news.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-bold text-ink">
                    Читать
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
