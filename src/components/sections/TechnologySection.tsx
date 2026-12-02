import { useState } from 'react';
import { assets } from '../../lib/assets';
import Accordion from '../ui/Accordion';
import SlipformAnimation from './SlipformAnimation';

const features = [
  {
    title: 'Szabadalmaztatott keresztmetszet-váltás',
    description:
      'Léptékmentes falvastagság-csökkentés (0–200 mm tartományban) menet közben, a zsalurendszer átépítése és a munkafolyamatok hosszabb leállítása nélkül.',
  },
  {
    title: 'Azonnali, kamionfordultában történő telepítés',
    description:
      'Az előre összeállított és kalibrált főegységek közvetlenül beemelhetők a munkaterületen, így a szerelési és áttelepítési idő jelentősen rövidül a piacon elérhető megoldásokhoz képest.',
  },
  {
    title: 'Geometriai sokoldalúság és konfigurációk',
    description:
      'Standard, Dynamic, Extra és Hibrid konfigurációk derékszögű műtárgyakhoz (épületmagok, liftaknák) és íves alakzatokhoz (silók, kémények, hűtőtornyok).',
  },
  {
    title: 'Közvetlen beruházói költségmegtakarítás',
    description:
      'Az előre összeállított és kalibrált főegységek közvetlenül beemelhetők a munkaterületen, így a szerelési és áttelepítési idő jelentősen rövidül a piacon elérhető megoldásokhoz képest.',
  },
  {
    title: 'Gyors daruzhatóság és hatékony élőmunka',
    description:
      'Az előre összeállított és kalibrált főegységek közvetlenül beemelhetők a munkaterületen, így a szerelési és áttelepítési idő jelentősen rövidül a piacon elérhető megoldásokhoz képest.',
  },
];

const specifications = [
  '200+200mm falvastagság-váltás',
  '4 fő vázkonfiguráció',
  '100% moduláris kompatibilitás',
  'Integrált munkaplatform',
];

function TechnologySection() {
  const [openTitle, setOpenTitle] = useState<string | null>(null);

  const renderAccordion = (index: number) => {
    const feature = features[index];

    return (
      <Accordion
        key={feature.title}
        title={feature.title}
        order={index}
        open={openTitle === feature.title}
        onToggle={() =>
          setOpenTitle((current) =>
            current === feature.title ? null : feature.title,
          )
        }
      >
        {feature.description}
      </Accordion>
    );
  };

  return (
    <section className="technology section" id="technologia">
      <div className="container">
        <div className="technology__layout">
          <div className="technology__column">
            <div className="technology__intro">
              <p className="eyebrow">Miért a goraform?</p>
              <h2>
                Mérnöki innováció — A valós piaci tapasztalatokra és a
                kivitelezési költségek radikális csökkentésére tervezett
                moduláris megoldás.
              </h2>
            </div>
            {renderAccordion(1)}
            {renderAccordion(3)}
          </div>
          <SlipformAnimation />
          <div className="technology__column technology__column--accordions">
            <div className="technology__slot">{renderAccordion(0)}</div>
            {renderAccordion(2)}
            {renderAccordion(4)}
          </div>
        </div>

        <div className="technical-card">
          <img
            className="technical-card__background"
            src={assets.heroBackground}
            alt=""
            width="1240"
            height="334"
          />
          <div className="technical-card__copy">
            <div>
              <h3>
                Precíziós
                <br />
                Gyártás
              </h3>
              <p>
                A gyártás során alkalmazott technológiák garantálják a
                milliméterpontos precizitást, ami a síklézeres és csőlézeres
                megmunkálásnak, a nagy szilárdságú hegesztésnek, valamint a
                precíziós csavarrögzítéseknek köszönhető.
              </p>
            </div>
            <div>
              <h3>
                Egyszerű
                <br />
                Operáció
              </h3>
              <p>
                Telepítés, csúsztatásirányítás, áttelepítés és szervizelés egy
                kézből – intuitív hidraulikarendszerrel, szakképzett szerelő- és
                technikuscsapatunkkal.
              </p>
            </div>
          </div>
          <ul className="technical-card__specs">
            {specifications.map((specification) => (
              <li key={specification}>
                <span className="technical-card__check">
                  <img src={assets.arrowIcon} alt="" width="23" height="23" />
                </span>
                {specification}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default TechnologySection;
