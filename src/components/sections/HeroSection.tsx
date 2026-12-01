import { assets } from '../../lib/assets';

function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__visual" aria-hidden="true">
        <img
          src={assets.buildingCutout}
          alt=""
          width="768"
          height="1024"
          fetchPriority="high"
        />
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">újgenerációs magasépítési technológia</p>
          <h1 id="hero-title">
            Innovatív csúszózsalu technológia a modern építőiparban.
          </h1>
          <div className="hero__card">
            <picture className="hero__card-linework">
              <source
                media="(max-width: 800px)"
                srcSet={assets.mobileSectionShape}
              />
              <img src={assets.brandLinework} alt="" width="812" height="261" />
            </picture>
            <h2>
              Zökkenőmentes, hatékony megoldás magasbetonszerkezetek
              kivitelezésére.
            </h2>
            <div className="hero__card-description">
              <img src={assets.partnerSymbol} alt="" width="23" height="23" />
              <p>
                A GORAFORM moduláris acél csúszózsalu-egységei minimális
                helyszíni élőmunka-igénnyel, szabadalom alatt álló folyamatos
                falvastagság-csökkentő mechanizmussal és kimagasló beruházói
                megtérüléssel optimalizálja az ipari kivitelezést.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
