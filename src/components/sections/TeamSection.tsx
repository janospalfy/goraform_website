import { assets } from '../../lib/assets';
import { getLanguage } from '../../lib/language';

const leaders = {
  hu: [
    {
      name: 'Fórizs Dániel',
      role: 'Ügyvezető Igazgató &\u00a0Alapító (CEO)',
      description:
        'Stratégiai irányítás, cégvezetés és a technológiai fejlesztési irányok meghatározása.',
      portrait: assets.portraitForizsDaniel,
    },
    {
      name: 'Sopronyi Gábor',
      role: 'Műszaki és helyszíni szolgáltatások igazgatója (DFS) &\u00a0Alapító',
      description: 'Logisztika és helyszíni operáció szakmai vezetője.',
      portrait: assets.portraitSopronyiGabor,
    },
    {
      name: 'Cseh András',
      role: 'Gazdasági Szakértő',
      description:
        'Pénzügyi stratégia, gazdasági tervezés és kontrolling folyamatok szakértői támogatása.',
      portrait: assets.portraitCsehAndras,
    },
    {
      name: 'Nguyen Trong Hoang Nguyen',
      role: 'Fejlesztési igazgató (CTO)',
      description: 'Műszaki rendszerek fejlesztése.',
      portrait: assets.portraitNguyenTrongHoangNguyen,
    },
    {
      name: 'Hévizi Gábor',
      role: 'Kivitelezési és Helyszíni Vezető',
      description:
        'A helyszíni daruzási, telepítési folyamatok és a csúsztatási fázis operatív vezetője.',
      portrait: assets.portraitHeviziGabor,
    },
  ],
  en: [
    {
      name: 'Dániel Fórizs',
      role: 'Managing Director &\u00a0Founder (CEO)',
      description:
        'Strategic leadership, company management and defining the direction of technology development.',
      portrait: assets.portraitForizsDaniel,
    },
    {
      name: 'Gábor Sopronyi',
      role: 'Director of Engineering and Field Services (DFS) &\u00a0Founder',
      description: 'Professional lead for logistics and on-site operations.',
      portrait: assets.portraitSopronyiGabor,
    },
    {
      name: 'András Cseh',
      role: 'Financial Expert',
      description:
        'Expert support for financial strategy, business planning and controlling.',
      portrait: assets.portraitCsehAndras,
    },
    {
      name: 'Nguyen Trong Hoang Nguyen',
      role: 'Chief Technology Officer (CTO)',
      description: 'Development of technical systems.',
      portrait: assets.portraitNguyenTrongHoangNguyen,
    },
    {
      name: 'Gábor Hévizi',
      role: 'Construction and Site Manager',
      description:
        'Operational lead for on-site crane handling, installation and the slipforming phase.',
      portrait: assets.portraitHeviziGabor,
    },
  ],
  vi: [
    {
      name: 'Fórizs Dániel',
      role: 'Giám đốc điều hành &\u00a0nhà sáng lập (CEO)',
      description:
        'Định hướng chiến lược, quản lý công ty và xác định hướng phát triển công nghệ.',
      portrait: assets.portraitForizsDaniel,
    },
    {
      name: 'Sopronyi Gábor',
      role: 'Giám đốc kỹ thuật và dịch vụ hiện trường (DFS) &\u00a0nhà sáng lập',
      description:
        'Phụ trách chuyên môn về hậu cần và vận hành tại công trường.',
      portrait: assets.portraitSopronyiGabor,
    },
    {
      name: 'Cseh András',
      role: 'Chuyên gia tài chính',
      description:
        'Hỗ trợ chuyên môn về chiến lược tài chính, lập kế hoạch kinh tế và kiểm soát.',
      portrait: assets.portraitCsehAndras,
    },
    {
      name: 'Nguyen Trong Hoang Nguyen',
      role: 'Giám đốc công nghệ (CTO)',
      description: 'Phát triển các hệ thống kỹ thuật.',
      portrait: assets.portraitNguyenTrongHoangNguyen,
    },
    {
      name: 'Hévizi Gábor',
      role: 'Trưởng bộ phận thi công và hiện trường',
      description:
        'Phụ trách vận hành cẩu, lắp đặt và giai đoạn trượt tại công trường.',
      portrait: assets.portraitHeviziGabor,
    },
  ],
};

function TeamSection() {
  const language = getLanguage(window.location.pathname);
  return (
    <section className="team section" aria-labelledby="team-title">
      <div className="container">
        <div className="section-marker">
          <span className="section-marker__icon" aria-hidden="true">
            <img src={assets.partnerSymbol} alt="" width="23" height="23" />
          </span>
          <h2 id="team-title">
            {language === 'vi'
              ? 'Ban lãnh đạo và chuyên gia chủ chốt'
              : language === 'en'
                ? 'Leadership and key experts'
                : 'Vezetőség és kulcsszakértők'}
          </h2>
        </div>
        <div className="team__grid">
          {leaders[language].map((leader) => (
            <article className="team-card" key={leader.name}>
              <div className="team-card__identity">
                <div className="team-card__portrait-frame">
                  {leader.portrait ? (
                    <img
                      className="team-card__portrait"
                      src={leader.portrait}
                      alt={
                        language === 'vi'
                          ? `Chân dung ${leader.name}`
                          : language === 'en'
                            ? `Portrait of ${leader.name}`
                            : `${leader.name} portréja`
                      }
                      width="100"
                      height="100"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <picture>
                      <source
                        media="(max-width: 800px)"
                        srcSet={assets.mobileTeamPlaceholder}
                      />
                      <img
                        className="team-card__portrait-placeholder"
                        src={assets.teamPlaceholder}
                        alt=""
                        width="100"
                        height="100"
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  )}
                </div>
                <h3>{leader.name}</h3>
                <p className="team-card__role">{leader.role}</p>
              </div>
              <p className="team-card__description">{leader.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamSection;
