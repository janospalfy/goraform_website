import { assets } from '../../lib/assets';
import { getLanguage } from '../../lib/language';

const partners = {
  hu: [
    {
      name: 'STRATOS Zrt.',
      specialty: 'Magasépítés & Teljes Generálkivitelezés',
    },
    { name: 'Maksa Márta', specialty: 'Betontechnológus' },
    { name: 'RAJIV Hydraulics', specialty: 'Hidraulikai és Emeléstechnika' },
    {
      name: 'Lézer Trio Kft.',
      specialty: 'Cső-, síklézer és hajlításos megmunkálás',
    },
    { name: 'SOS-Gáz Nonstop Kft.', specialty: 'Védőgáz és Hegesztéstechnika' },
  ],
  en: [
    {
      name: 'STRATOS Zrt.',
      specialty: 'Building construction & general contracting',
    },
    { name: 'Márta Maksa', specialty: 'Concrete technology' },
    {
      name: 'RAJIV Hydraulics',
      specialty: 'Hydraulics and lifting technology',
    },
    {
      name: 'Lézer Trio Kft.',
      specialty: 'Tube and sheet laser cutting and bending',
    },
    {
      name: 'SOS-Gáz Nonstop Kft.',
      specialty: 'Shielding gas and welding technology',
    },
  ],
  vi: [
    { name: 'STRATOS Zrt.', specialty: 'Xây dựng cao tầng và tổng thầu' },
    { name: 'Maksa Márta', specialty: 'Chuyên gia công nghệ bê tông' },
    { name: 'RAJIV Hydraulics', specialty: 'Thủy lực và công nghệ nâng' },
    {
      name: 'Lézer Trio Kft.',
      specialty: 'Cắt laser ống, tấm và gia công uốn',
    },
    { name: 'SOS-Gáz Nonstop Kft.', specialty: 'Khí bảo vệ và công nghệ hàn' },
  ],
};

function PartnersSection() {
  const language = getLanguage(window.location.pathname);
  const isEnglish = language === 'en';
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
          <p className="eyebrow">
            {language === 'vi'
              ? 'Đối tác chiến lược và công nghệ'
              : isEnglish
                ? 'Strategic and technology partners'
                : 'Stratégiai és Technológiai Partnereink'}
          </p>
          <h2>
            {language === 'vi'
              ? 'Chúng tôi hợp tác với các đơn vị hàng đầu trong ngành để đảm bảo chất lượng cao nhất trong thi công, vật liệu và sản xuất.'
              : isEnglish
                ? 'We work with industry leaders who ensure the highest quality in construction, materials and manufacturing.'
                : 'Olyan iparági vezetőkkel működünk együtt, akik garantálják a kivitelezés, az alapanyagok és a gyártás csúcsminőségét.'}
          </h2>
        </div>
        <div className="partners__grid">
          {partners[language].map((partner) => (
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
