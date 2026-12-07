import { Phone, Sparkles } from "lucide-react";
import { PHONE_HREF } from "../data";
import Messengers from "./Messengers";
import MonthlyCleaningBadge from "./MonthlyCleaningBadge";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-[72px]">
      <div className="container-x relative grid items-center gap-8 py-9 md:py-16 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative min-w-0">
          <div className="new-year-ornaments pointer-events-none absolute right-0 top-0" aria-hidden="true">
            <i /><i /><i />
          </div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-7 bg-emerald/40" />
            <span className="text-sm font-bold uppercase tracking-widest2 text-emerald">Вершина</span>
            <span className="h-px w-7 bg-emerald/40" />
          </div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c6a363]/45 bg-[#fff9ed] px-3 py-1.5 text-xs font-semibold tracking-wide text-[#715225]">
            <Sparkles size={14} aria-hidden="true" /> Уборка к Новому году
          </div>
          <h1 className="text-[17vw] font-bold leading-[0.95] tracking-tight text-graphite md:text-[110px]">
            Чисто<span className="text-emerald">.</span>
          </h1>
          <span className="mt-2 block text-[12vw] leading-none text-emerald md:text-[64px]" style={{ fontFamily: "'Caveat', cursive" }}>
            в Ставрополе
          </span>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink/70 md:text-xl">
            <strong className="font-semibold text-graphite">Праздник — вам. Уборка — нам.</strong>{" "}
            Подготовим квартиру к гостям, чтобы у вас осталось время на Новый год.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a href={PHONE_HREF} className="btn-primary">
              Позвонить <Phone size={16} aria-hidden="true" />
            </a>
            <a href="#calc" className="rounded-sm text-sm font-semibold text-emerald-dark underline decoration-emerald/40 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              Рассчитать стоимость
            </a>
          </div>
          <Messengers className="mt-4" />
          <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-black/5 pt-4 text-ink/70 md:mt-8 md:gap-6 md:pt-5">
            <div>
              <dt className="text-xl font-bold text-graphite md:text-2xl">47</dt>
              <dd className="mt-1 text-xs">пунктов чек-листа приёмки</dd>
            </div>
            <div>
              <dt className="text-xl font-bold text-graphite md:text-2xl">48 ч</dt>
              <dd className="mt-1 text-xs">гарантии после уборки</dd>
            </div>
            <div>
              <dt className="text-xl font-bold text-graphite md:text-2xl">0 ₽</dt>
              <dd className="mt-1 text-xs">доплат на месте</dd>
            </div>
          </dl>
        </div>
        <div className="new-year-frame relative">
          <img src="/images/hero-stavropol-new-year.webp" alt="Чистая квартира с новогодней ёлкой и видом на Тифлисские ворота в зимнем Ставрополе" width={1122} height={1402} className="aspect-[4/5] w-full rounded-3xl object-cover" fetchPriority="high" />
          <span className="absolute right-4 top-4 rounded-full bg-[#14291f]/90 px-3 py-1.5 text-xs font-semibold text-[#ffe9c3]">Зимний Ставрополь</span>
          <MonthlyCleaningBadge />
        </div>
      </div>
    </section>
  );
}
