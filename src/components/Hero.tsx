import { Phone } from "lucide-react";
import { PHONE_HREF } from "../data";
import Messengers from "./Messengers";
import MonthlyCleaningBadge from "./MonthlyCleaningBadge";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-[72px]">
      <div className="container-x relative grid items-center gap-8 py-9 md:py-16 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative min-w-0">
          <div className="relative mb-3 min-h-[78px] pt-2 md:mb-5 lg:min-h-[110px] lg:pt-4">
            <img src="/images/holiday-fir-ornament.webp" alt="" width={660} height={330}
              className="pointer-events-none absolute right-0 top-0 h-auto w-[min(42%,146px)] lg:top-[-24px] lg:w-[min(55%,270px)]"
              decoding="async" />
            <div className="relative w-max max-w-[55%]">
              <span className="text-xs font-bold uppercase tracking-widest2 text-emerald md:text-sm">Вершина</span>
              <span className="mt-2 block h-px w-9 bg-[#b2945d]" />
              <p className="mt-2 text-xs font-semibold tracking-wide text-[#775d34] md:text-sm">Уборка к Новому году</p>
            </div>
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
          <MonthlyCleaningBadge />
        </div>
      </div>
    </section>
  );
}
