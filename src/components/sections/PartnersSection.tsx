import { assets } from '../../lib/assets';

const partners = [
  {
    name: 'STRATOS Zrt.',
    specialty: 'Magasépítés & Teljes Generálkivitelezés',
  },
  { name: 'Maksa Márta', specialty: 'Betontechnológus' },
  { name: 'RAIV Hydraulics', specialty: 'Hidraulikai és Emeléstechnika' },
  {
    name: 'Lézer Trio Kft.',
    specialty: 'Cső-, síklézer és hajlításos megmunkálás',
  },
  { name: 'SOS-Gáz Nonstop Kft.', specialty: 'Védőgáz és Hegesztéstechnika' },
];

function PartnersSection() {
  return (
    <section className="partners section" id="partnereink">
      <picture className="partners__shape" aria-hidden="true">
        <source media="(max-width: 800px)" srcSet={assets.mobileLinework} />
        <img src={assets.shapeUnion} alt="" width="740" height="777" />
      </picture>
      <img
        className="partners__shape partners__shape--right"
        src={assets.shapeUnion}
        alt=""
        width="740"
        height="777"
        aria-hidden="true"
      />
      <div className="container">
        <div className="partners__intro">
          <p className="eyebrow">Stratégiai és Technológiai Partnereink</p>
          <h2>
            Olyan iparági vezetőkkel működünk együtt, akik garantálják az
            alapanyagok és a gyártás csúcsminőségét.
          </h2>
        </div>
        <div className="partners__grid">
          {partners.map((partner) => (
            <article className="partner-card" key={partner.name}>
              <h3>{partner.name}</h3>
              <p>{partner.specialty}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PartnersSection;
