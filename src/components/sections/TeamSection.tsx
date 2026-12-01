import { assets } from '../../lib/assets';

const leaders = [
  {
    name: 'Forizs Dániel',
    role: 'Ügyvezető Igazgató & Alapító (CEO)',
    description:
      'Stratégiai irányítás, cégvezetés és a technológiai fejlesztési irányok meghatározása.',
    portrait: assets.portraitForizsDaniel,
  },
  {
    name: 'Sopronyi Gábor',
    role: 'Műszaki és helyszíni szolgáltatások igazgatója (DFS)',
    description: 'Logisztika és helyszíni operáció szakmai vezetője.',
  },
  {
    name: 'Hévizi Gábor',
    role: 'Kivitelezési és Helyszíni Vezető',
    description:
      'A helyszíni daruzási, telepítési folyamatok és a csúsztatási fázis operatív vezetője.',
    portrait: assets.portraitHeviziGabor,
  },
  {
    name: 'Nguyen Trong Hoang Nguyen',
    role: 'Fejlesztési igazgató (CTO)',
    description: 'Műszaki rendszerek fejlesztése.',
    portrait: assets.portraitNguyenTrongHoangNguyen,
  },
  {
    name: 'Cseh András',
    role: 'Gazdasági Szakértő',
    description:
      'Pénzügyi stratégia, gazdasági tervezés és kontrolling folyamatok szakértői támogatása.',
    portrait: assets.portraitCsehAndras,
  },
];

function TeamSection() {
  return (
    <section className="team section" aria-labelledby="team-title">
      <div className="container">
        <div className="section-marker">
          <span className="section-marker__icon" aria-hidden="true">
            <img src={assets.partnerSymbol} alt="" width="23" height="23" />
          </span>
          <h2 id="team-title">Vezetőség és kulcsszakértők</h2>
        </div>
        <div className="team__grid">
          {leaders.map((leader) => (
            <article className="team-card" key={leader.name}>
              <div className="team-card__identity">
                {leader.portrait ? (
                  <img
                    className="team-card__portrait"
                    src={leader.portrait}
                    alt={`${leader.name} portréja`}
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
