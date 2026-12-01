import ContactSection from '../components/sections/ContactSection';
import Accordion from '../components/ui/Accordion';
import { assets } from '../lib/assets';

type SubpageKind = 'manufacturing' | 'references';

interface SubpageProps {
  kind: SubpageKind;
}

const pageContent: Record<
  SubpageKind,
  { title: string; lead: string; eyebrow: string }
> = {
  manufacturing: {
    title: 'Gyártás',
    lead: 'A GORAFORM moduláris acél csúszózsalu-egységei minimális helyszíni élőmunka-igénnyel, szabadalom alatt álló folyamatos falvastagság-csökkentő mechanizmussal és kimagasló beruházói megtérüléssel optimalizálja az ipari kivitelezést.',
    eyebrow: 'szemöldök tartalom',
  },
  references: {
    title: 'Referenciák',
    lead: 'Olyan iparági vezetőkkel működünk együtt, akik garantálják az alapanyagok és a gyártás csúcsminőségét.',
    eyebrow: 'szemöldök tartalom',
  },
};

const placeholderCopy = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?',
];

const manufacturingFeatures = [
  {
    title: 'Szabadalmaztatott keresztmetszet-váltás',
    text: 'Lineáris pályán mozgó zsaluhéj-felfüggesztésünk révén a falvastagság menet közben 200–200 mm-rel csökkenthető anélkül, hogy leállítanánk a csúsztatást vagy átépítenénk a vázat.',
  },
  {
    title: 'Gyors daruzhatóság & alacsony élőmunka',
    text: 'Az előre összeállított és kalibrált főegységek közvetlenül beemelhetők a munkaterületen, így a szerelési és áttelepítési idő jelentősen rövidül a piacon elérhető megoldásokhoz képest.',
  },
  {
    title: 'Geometriai sokoldalúság (V2)',
    text: 'Standard, Dynamic, Extra és Hibrid konfigurációk derékszögű műtárgyakhoz (épületmagok, liftaknák) és íves alakzatokhoz (silók, kémények, hűtőtornyok).',
  },
  {
    title: 'Közvetlen beruházói megtérülés',
    text: 'Az előre összeállított és kalibrált főegységek közvetlenül beemelhetők a munkaterületen, így a szerelési és áttelepítési idő jelentősen rövidül a piacon elérhető megoldásokhoz képest.',
  },
];

function Subpage({ kind }: SubpageProps) {
  const [openTitle, setOpenTitle] = useState<string | null>(null);
  const content = pageContent[kind];
  const isPlaceholder = kind === 'references';

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <img
          className="subpage-hero__linework"
          src={assets.shapeUnion}
          alt=""
          width="740"
          height="777"
          aria-hidden="true"
        />
        <div className="container">
          <h1>{content.title}</h1>
          <p className="subpage-hero__lead">{content.lead}</p>
        </div>
      </section>

      <section className="subpage-content section">
        <div className="container">
          <div className="subpage-content__intro">
            <p className="eyebrow">{content.eyebrow}</p>
            <h2>
              Mérnöki innováció — A valós piaci tapasztalatokra és a
              kivitelezési költségek radikális csökkentésére tervezett moduláris
              megoldás.
            </h2>
          </div>

          {isPlaceholder ? (
            <div className="subpage-placeholder" role="note">
              <p className="eyebrow">Referenciák</p>
              <h3>Példa címsorra</h3>
              <p>{placeholderCopy[0]}</p>
              <h3>Példa címsorra</h3>
              <p>{placeholderCopy[1]}</p>
              <p className="subpage-placeholder__note">
                A szöveg a Figma-tervben szereplő helykitöltő tartalom.
              </p>
            </div>
          ) : (
            <>
              <div className="subpage-accordions">
                {manufacturingFeatures.map((feature) => (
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
                    {feature.text}
                  </Accordion>
                ))}
              </div>
              <div className="subpage-placeholder">
                <h3>Példa címsorra</h3>
                <p>{placeholderCopy[0]}</p>
                <h3>Példa címsorra</h3>
                <p>{placeholderCopy[1]}</p>
                <p className="subpage-placeholder__note">
                  A címsorok és szövegek a Figma-terv helykitöltő tartalmai.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
      <ContactSection />
    </main>
  );
}

export default Subpage;
import { useState } from 'react';
