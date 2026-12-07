import { Phone, TreePine } from "lucide-react";
import { PHONE_HREF } from "../data";
import { isNewYearTheme } from "../siteTheme";
import Messengers from "./Messengers";
import MonthlyCleaningBadge from "./MonthlyCleaningBadge";
import StandardHero from "./StandardHero";

const LIGHTS_SRC = "/images/stavropol-festive-lights.webp";

export default function Hero() {
  if (!isNewYearTheme) return <StandardHero />;

  return (
    <section id="top" data-site-theme="newyear-v2" className="winter-cover pt-[72px]">
      <img className="winter-lights" src={LIGHTS_SRC} alt="" width={1080} height={178} decoding="async" />
      <img className="winter-lights winter-lights-right" src={LIGHTS_SRC} alt="" width={1080} height={178} decoding="async" />
      <img className="winter-sprig" src="/images/stavropol-festive-sprig.webp" alt="" width={600} height={334} decoding="async" />
      <div className="container-x winter-container">
        <div className="winter-spread">
          <div className="winter-story">
            <p className="winter-brand">Вершина</p>
            <p className="winter-rubric">Уборка к Новому году <TreePine size={22} aria-hidden="true" /></p>
            <h1 className="winter-title">Чисто<span>.</span><br /><em>в Ставрополе</em></h1>
            <p className="winter-intro"><strong>Праздник — вам. Уборка — нам.</strong> Подготовим квартиру к Новому году, чтобы у вас осталось больше времени на близких.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={PHONE_HREF} className="btn-primary">Позвонить <Phone size={16} aria-hidden="true" /></a>
              <a href="#calc" className="winter-calc">Рассчитать стоимость <span aria-hidden="true">↗</span></a>
            </div>
            <Messengers className="mt-4" />
          </div>
          <figure className="winter-postcard">
            <div className="winter-print">
              <img
                src="/images/stavropol-festive-living-room-1120.webp"
                srcSet="/images/stavropol-festive-living-room-560.webp 560w, /images/stavropol-festive-living-room-840.webp 840w, /images/stavropol-festive-living-room-1120.webp 1120w"
                sizes="(min-width: 1440px) 656px, (min-width: 900px) calc(48vw - 54px), (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)"
                alt="Новогодняя гостиная со свечами и ёлкой, за окном — Тифлисские ворота в Ставрополе"
                width={1120}
                height={1344}
                className="winter-photo"
                fetchPriority="high"
              />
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
