import { Phone } from "lucide-react";
import { PHONE_HREF } from "../data";
import Messengers from "./Messengers";
import MonthlyCleaningBadge from "./MonthlyCleaningBadge";

export default function Hero() {
  return (
    <section id="top" className="winter-cover bg-white pt-[72px]">
      <div className="container-x">
        <div className="winter-folio" aria-hidden="true"><span>Вершина / Чисто</span><span>Ставрополь · Зима</span></div>
        <div className="winter-spread">
          <div className="winter-story">
            <p className="winter-rubric"><span aria-hidden="true">✧</span> Новогодняя уборка в Ставрополе</p>
            <h1 className="winter-title">Дом готов<br /><em>к празднику.</em></h1>
            <p className="winter-intro">Вам — наряжать ёлку и встречать гостей. Нам — вымыть окна, освежить комнаты и подготовить дом к Новому году.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={PHONE_HREF} className="btn-primary">Позвонить <Phone size={16} aria-hidden="true" /></a>
              <a href="#calc" className="winter-calc">Рассчитать стоимость <span aria-hidden="true">↗</span></a>
            </div>
            <Messengers className="mt-4" />
          </div>
          <figure className="winter-postcard">
            <div className="winter-print">
              <img src="/images/hero-stavropol-new-year.webp" alt="Чистая гостиная с ёлкой и видом на Тифлисские ворота в Ставрополе" width={1122} height={1402} className="winter-photo" fetchPriority="high" />
              <img src="/images/holiday-fir-ornament.webp" alt="" width={660} height={330} className="winter-sprig" decoding="async" />
              <MonthlyCleaningBadge />
            </div>
            <figcaption>Ставрополь <span aria-hidden="true">/</span> Тифлисские ворота</figcaption>
          </figure>
          <dl className="winter-details">
            <div><dt>47</dt><dd>пунктов чек-листа приёмки</dd></div>
            <div><dt>48 ч</dt><dd>гарантии после уборки</dd></div>
            <div><dt>0 ₽</dt><dd>доплат на месте</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
