import { siteConfig } from "@/data/site-config";
import { MapPin, Phone, Clock, Mail, Navigation } from "lucide-react";

export const metadata = {
  title: "Контакты",
  description:
    "Контакты детского сада «ТоптыжкА» в Ставрополе: адрес — Кубанский проезд, 1Б, телефон, режим работы и карта проезда.",
};

export default function ContactsPage() {
  return (
    <main className="py-16 lg:py-24 bg-bg-alt min-h-screen pt-24 lg:pt-32">
      <div className="container-x">
        <div className="mb-8 lg:mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink mb-3 lg:mb-4">Контакты</h1>
          <p className="text-ink-light text-base lg:text-lg max-w-2xl">
            Мы всегда рады ответить на ваши вопросы и показать наш детский сад.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Левая колонка: Инфо */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white p-5 lg:p-6 rounded-lg shadow-soft border border-border flex gap-4">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-md bg-accent/15 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 lg:w-6 lg:h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-bold text-base lg:text-lg mb-1 text-ink">Адрес</h3>
                <p className="text-ink-light text-sm lg:text-base mb-3">{siteConfig.address}</p>
                <a 
                  href="https://2gis.ru/stavropol/search/Кубанский%20проезд%201Б" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline"
                >
                  <Navigation className="w-4 h-4" />
                  Построить маршрут
                </a>
              </div>
            </div>

            <div className="bg-white p-5 lg:p-6 rounded-lg shadow-soft border border-border flex gap-4">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-md bg-accent/15 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 lg:w-6 lg:h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-bold text-base lg:text-lg mb-1 text-ink">Телефон</h3>
                <a href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`} className="text-ink-light hover:text-accent transition-colors font-medium text-sm lg:text-base">
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="bg-white p-5 lg:p-6 rounded-lg shadow-soft border border-border flex gap-4">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-md bg-accent/15 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 lg:w-6 lg:h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-bold text-base lg:text-lg mb-1 text-ink">Режим работы</h3>
                <p className="text-ink-light text-sm lg:text-base">{siteConfig.workHours}</p>
              </div>
            </div>

            <div className="bg-white p-5 lg:p-6 rounded-lg shadow-soft border border-border flex gap-4">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-md bg-accent/15 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 lg:w-6 lg:h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-bold text-base lg:text-lg mb-1 text-ink">Email</h3>
                <a href="mailto:info@toptyzhka.ru" className="text-ink-light hover:text-accent transition-colors font-medium text-sm lg:text-base">
                  info@toptyzhka.ru
                </a>
              </div>
            </div>
          </div>

          {/* Правая колонка: карта-приглашение */}
          <div className="lg:col-span-3 h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-card border border-border relative bg-gradient-to-br from-[#111827] via-[#112A46] to-[#1E3A5F]">
            <div
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage: "radial-gradient(rgba(245, 158, 11, 0.22) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-accent/10 blur-3xl" />

            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center mb-5">
                <MapPin className="w-8 h-8 text-accent" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2">
                Мы на карте
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">
                Кубанский проезд, 1Б
              </h2>
              <p className="text-white/70 text-sm md:text-base mb-7 max-w-xs">
                Нажмите, чтобы построить маршрут в приложении 2ГИС
              </p>
              <a
                href="https://2gis.ru/stavropol/search/Кубанский%20проезд%201Б"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-ink font-extrabold text-base px-7 py-4 rounded-md transition-colors shadow-lg w-full sm:w-auto"
              >
                <Navigation className="w-5 h-5" />
                Открыть в 2ГИС
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}