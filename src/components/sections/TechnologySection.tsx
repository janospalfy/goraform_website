import { useState } from 'react';
import { assets } from '../../lib/assets';
import Accordion from '../ui/Accordion';

const features = [
  {
    title: 'Szabadalmaztatott keresztmetszet-váltás',
    description:
      'Lineáris pályán mozgó zsaluhéj-felfüggesztésünk révén a falvastagság menet közben 200–200 mm-rel csökkenthető anélkül, hogy leállítanánk a csúsztatást vagy átépítenénk a vázat.',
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
  'V1 & V2 továbbfejlesztett platform',
];

function TechnologySection() {
  const [openTitle, setOpenTitle] = useState<string | null>(null);

  return (
    <section className="technology section" id="technologia">
      <div className="technology__vertical-beam" aria-hidden="true" />
      <div className="container">
        <div className="technology__layout">
          <div className="technology__intro">
            <p className="eyebrow">Miért a goraform?</p>
            <h2>
              Mérnöki innováció — A valós piaci tapasztalatokra és a
              kivitelezési költségek radikális csökkentésére tervezett moduláris
              megoldás.
            </h2>
          </div>
          <img
            className="technology__product"
            src={assets.goraformSlipform}
            alt="A Goraform moduláris acél csúszózsalu-rendszere"
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
          />

          <div className="technology__accordions">
            {features.map((feature) => (
              <Accordion
                key={feature.title}
                title={feature.title}
                open={openTitle === feature.title}
                onToggle={() =>
                  setOpenTitle((current) =>
                    current === feature.title ? null : feature.title,
                  )
                }
              >
                {feature.description}
              </Accordion>
            ))}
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
              <h3>Precíziós Gyártás</h3>
              <p>
                A síklézeres és csőlézeres gyártástechnológia milliméterpontos
                illeszkedést nyújt. Az önhordó áthidaló váz nyitott („U” alakú)
                formák esetén is stabil pozíciótartást garantál.
              </p>
            </div>
            <div>
              <h3>Egyszerű Operáció</h3>
              <p>
                Az intuitív hidraulika révén a rendszer állandó mérnöki
                felügyelet mellett betanított munkaerővel is biztonságosan
                kezelhető.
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
