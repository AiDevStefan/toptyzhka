import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description:
    "Политика конфиденциальности сайта детского сада «ТоптыжкА»: какие данные мы собираем и как их используем.",
};

export default function PrivacyPage() {
  return (
    <main className="py-24 bg-white min-h-screen pt-32">
      <div className="container-x max-w-3xl prose prose-slate">
        <h1 className="text-3xl font-extrabold text-ink mb-8">Политика конфиденциальности</h1>
        <p className="text-ink-light mb-6">Настоящая Политика конфиденциальности действует в отношении всей информации, которую сайт «ТоптыжкА» может получить о Пользователе во время использования сайта.</p>
        
        <h2 className="text-xl font-bold text-ink mt-8 mb-4">1. Общие положения</h2>
        <p className="text-ink-light mb-4">1.1. Использование сайта означает безоговорочное согласие Пользователя с настоящей Политикой и указанными в ней условиями обработки его персональной информации.</p>
        
        <h2 className="text-xl font-bold text-ink mt-8 mb-4">2. Персональная информация Пользователя</h2>
        <p className="text-ink-light mb-4">2.1. В рамках настоящей Политики под «персональной информацией Пользователя» понимаются: имя, номер телефона, адрес электронной почты, возраст ребенка.</p>
        <p className="text-ink-light mb-4">2.2. Сбор данных происходит при заполнении формы on-line заявки на сайте.</p>

        <h2 className="text-xl font-bold text-ink mt-8 mb-4">3. Цели обработки</h2>
        <p className="text-ink-light mb-4">3.1. Данные используются исключительно для обратной связи с Пользователем и предоставления информации об услугах детского сада.</p>
        
        <h2 className="text-xl font-bold text-ink mt-8 mb-4">4. Заключительные положения</h2>
        <p className="text-ink-light mb-4">4.1. Оператор вправе вносить изменения в настоящую Политику без согласия Пользователя.</p>
      </div>
    </main>
  );
}