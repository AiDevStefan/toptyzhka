import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { groupPreviews } from "@/data/groups";

export function Classes() {
  return (
    <section className="py-16 lg:py-24 bg-bg">
      <div className="container-x">
        <div className="text-center mb-10 lg:mb-16 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-ink mb-3 lg:mb-4">Наши группы</h2>
          <p className="text-ink-light text-base sm:text-lg font-medium">
            Программы, адаптированные под возраст и потребности каждого ребёнка
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {groupPreviews.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.id} href={`/groups#${item.id}`} className="group block h-full">
                <div className="relative rounded-lg overflow-hidden bg-white shadow-soft hover:shadow-card transition-all duration-300 h-full flex flex-col border border-border">
                  <div className={`relative h-48 sm:h-60 w-full overflow-hidden shrink-0 bg-gradient-to-br ${item.gradient}`}>
                    <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/25" />
                    <div className="absolute -bottom-12 -left-8 w-44 h-44 rounded-full bg-white/20" />
                    <div className="absolute top-4 left-4 bg-ink/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-sm">
                      {item.age}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-white/40 backdrop-blur-sm shadow-sm flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                        <Icon className="w-10 h-10 text-ink/70" strokeWidth={1.75} />
                      </div>
                    </div>
                  </div>

                  <div className="p-5 lg:p-6 flex flex-col flex-1">
                    <h3 className="text-lg lg:text-xl font-extrabold text-ink mb-2 lg:mb-3 group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-ink-light text-sm leading-relaxed flex-1 mb-4 lg:mb-6">
                      {item.desc}
                    </p>

                    <div className="flex items-center justify-between border-t border-border pt-4 mt-auto">
                      <span className="text-sm font-bold text-ink">Подробнее</span>
                      <div className="w-8 h-8 rounded-sm bg-bg-alt flex items-center justify-center group-hover:bg-accent group-hover:text-ink transition-all duration-300">
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
