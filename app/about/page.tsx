import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = {
  title: "О нас",
  description:
    "Частный детский сад «ТоптыжкА» в Ставрополе: тёплая атмосфера, безопасная среда и бережная адаптация детей от 1,5 до 6 лет.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-bg-alt">
      <div className="container-x pt-24 lg:pt-32 pb-2 lg:pb-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink mb-3">
          О детском саде «ТоптыжкА»
        </h1>
        <p className="text-ink-light text-base lg:text-lg max-w-2xl">
          Мы создаём пространство, в котором дети с радостью растут, а родители
          спокойны за их безопасность и развитие.
        </p>
      </div>

      <About />
      <Testimonials />

      <section className="py-16 lg:py-20 bg-bg-alt">
        <div className="container-x">
          <div className="bg-ink rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
                Приходите познакомиться
              </h2>
              <p className="text-white/70">
                Запишитесь на экскурсию — покажем группы, познакомим с педагогами
                и ответим на все вопросы.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
              <Link
                href="/enrollment"
                className="inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-ink font-extrabold px-6 py-3 rounded-md transition-colors"
              >
                Записаться
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/contacts"
                className="inline-flex items-center justify-center bg-white/10 border border-white/20 text-white font-bold px-6 py-3 rounded-md hover:bg-white/20 transition-colors"
              >
                Контакты
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
