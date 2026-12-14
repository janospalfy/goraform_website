import { assets } from '../../lib/assets';
import { getLanguage } from '../../lib/language';

const partnerDetails = {
  stratos: {
    href: 'https://www.stratos.hu/hu',
    logo: assets.partnerStratos,
    logoClass: 'stratos',
  },
  maksa: {
    href: 'https://betontechnologia.hu/',
    logo: assets.partnerMaksa,
    logoClass: 'maksa',
  },
  rajiv: {
    href: 'https://rajivhydraulics.com/',
    logo: assets.partnerRajiv,
    logoClass: 'rajiv',
  },
  lezerTrio: {
    href: 'https://lezertrio.hu/hu',
    logo: assets.partnerLezerTrio,
    logoClass: 'lezer-trio',
  },
  sosGaz: {
    href: 'https://sosgaznonstop.hu/',
    logo: assets.partnerSosGaz,
    logoClass: 'sos-gaz',
  },
};

const partners = {
  hu: [
    {
      name: 'STRATOS Zrt.',
      specialty: 'Magasépítés & Teljes Generálkivitelezés',
      ...partnerDetails.stratos,
    },
    {
      name: 'Maksa Márta',
      specialty: 'Betontechnológus',
      ...partnerDetails.maksa,
    },
    {
      name: 'RAJIV Hydraulics',
      specialty: 'Hidraulikai és Emeléstechnika',
      ...partnerDetails.rajiv,
    },
    {
      name: 'Lézer Trio Kft.',
      specialty: 'Cső-, síklézer és hajlításos megmunkálás',
      ...partnerDetails.lezerTrio,
    },
    {
      name: 'SOS-Gáz Nonstop Kft.',
      specialty: 'Védőgáz és Hegesztéstechnika',
      ...partnerDetails.sosGaz,
    },
  ],
  en: [
    {
      name: 'STRATOS Zrt.',
      specialty: 'Building construction & general contracting',
      ...partnerDetails.stratos,
    },
    {
      name: 'Márta Maksa',
      specialty: 'Concrete technology',
      ...partnerDetails.maksa,
    },
    {
      name: 'RAJIV Hydraulics',
      specialty: 'Hydraulics and lifting technology',
      ...partnerDetails.rajiv,
    },
    {
      name: 'Lézer Trio Kft.',
      specialty: 'Tube and sheet laser cutting and bending',
      ...partnerDetails.lezerTrio,
    },
    {
      name: 'SOS-Gáz Nonstop Kft.',
      specialty: 'Shielding gas and welding technology',
      ...partnerDetails.sosGaz,
    },
  ],
  vi: [
    {
      name: 'STRATOS Zrt.',
      specialty: 'Xây dựng cao tầng và tổng thầu',
      ...partnerDetails.stratos,
    },
    {
      name: 'Maksa Márta',
      specialty: 'Chuyên gia công nghệ bê tông',
      ...partnerDetails.maksa,
    },
    {
      name: 'RAJIV Hydraulics',
      specialty: 'Thủy lực và công nghệ nâng',
      ...partnerDetails.rajiv,
    },
    {
      name: 'Lézer Trio Kft.',
      specialty: 'Cắt laser ống, tấm và gia công uốn',
      ...partnerDetails.lezerTrio,
    },
    {
      name: 'SOS-Gáz Nonstop Kft.',
      specialty: 'Khí bảo vệ và công nghệ hàn',
      ...partnerDetails.sosGaz,
    },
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
            <a
              className="partner-card"
              href={partner.href}
              key={partner.name}
              target="_blank"
              rel="noopener"
            >
              <h3
                className={`partner-card__logo partner-card__logo--${partner.logoClass}`}
              >
                <img src={partner.logo} alt={partner.name} loading="lazy" />
              </h3>
              <p>{partner.specialty}</p>
              <span className="sr-only">
                {' '}
                {language === 'vi'
                  ? '(mở trong thẻ mới)'
                  : isEnglish
                    ? '(opens in a new tab)'
                    : '(új lapon nyílik meg)'}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PartnersSection;
