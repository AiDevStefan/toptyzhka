import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { newsItems } from "@/data/news";
import { CalendarDays, ArrowLeft } from "lucide-react";

interface NewsPageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return newsItems.map((news) => ({ id: news.id }));
}

export async function generateMetadata({ params }: NewsPageProps): Promise<Metadata> {
  const news = newsItems.find((n) => n.id === params.id);

  if (!news) {
    return { title: "Новость не найдена" };
  }

  return {
    title: news.title,
    description: news.excerpt,
    openGraph: {
      title: news.title,
      description: news.excerpt,
      type: "article",
      images: [{ url: "/hero-bg.jpg" }],
    },
  };
}

export default function NewsItemPage({ params }: NewsPageProps) {
  const news = newsItems.find((n) => n.id === params.id);

  if (!news) {
    notFound();
  }

  return (
    <main className="py-24 bg-bg min-h-screen">
      <div className="container-x max-w-3xl">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-accent font-bold hover:text-accent-hover transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Все новости
        </Link>

        <div className="flex items-center gap-2 text-sm text-accent mb-4 font-bold">
          <CalendarDays className="w-4 h-4" />
          {news.date}
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold text-ink mb-8 leading-tight">
          {news.title}
        </h1>

        <div className={`relative aspect-[16/9] rounded-lg overflow-hidden mb-10 border border-border bg-gradient-to-br ${news.gradient}`}>
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/25" />
          <div className="absolute -bottom-20 -left-12 w-64 h-64 rounded-full bg-white/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-white/40 backdrop-blur-sm shadow-sm flex items-center justify-center">
              <CalendarDays className="w-12 h-12 text-ink/70" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        <div className="text-ink-light text-lg leading-relaxed space-y-4">
          <p className="font-medium text-ink text-xl mb-6">{news.excerpt}</p>
          <p>
            Мы делимся подробностями и фотографиями с мероприятий,
            чтобы родители всегда были в курсе жизни сада. Следите за обновлениями
            в разделе «Новости» и в нашем закрытом чате.
          </p>
        </div>
      </div>
    </main>
  );
}
