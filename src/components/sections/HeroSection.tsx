import { assets } from '../../lib/assets';
import { getLanguage } from '../../lib/language';

function HeroSection() {
  const isEnglish = getLanguage(window.location.pathname) === 'en';
  const isVietnamese = getLanguage(window.location.pathname) === 'vi';
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__artwork" aria-hidden="true">
        <picture className="hero__linework">
          <source media="(max-width: 800px)" srcSet={assets.mobileLinework} />
          <img src={assets.shapeUnion} alt="" width="740" height="777" />
        </picture>
        <div className="hero__visual">
          <img
            src={assets.buildingCutout}
            alt=""
            width="768"
            height="1024"
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 id="hero-title">
            {isVietnamese
              ? 'Công nghệ xây dựng cao tầng thế hệ mới'
              : isEnglish
                ? 'Next-Generation Building Technology'
                : 'Újgenerációs magasépítési technológia'}
          </h1>
          <div className="hero__aside">
            <span className="hero__aside-marker" aria-hidden="true" />
            <p className="hero__aside-title">
              {isVietnamese
                ? 'Công nghệ cốp pha trượt tiên tiến cho ngành xây dựng hiện đại.'
                : isEnglish
                  ? 'Innovative slipform technology for modern construction.'
                  : 'Innovatív csúszózsalu technológia a modern építőiparban.'}
            </p>
          </div>
          <div className="hero__card">
            <div className="hero__card-linework" aria-hidden="true">
              <div
                className="hero__card-linework-shape"
                style={{ borderImageSource: `url("${assets.brandLinework}")` }}
              />
            </div>
            <h2>
              {isVietnamese
                ? 'Giải pháp liền mạch, hiệu quả cho thi công kết cấu bê tông toàn khối.'
                : isEnglish
                  ? 'A seamless, efficient solution for constructing monolithic concrete structures.'
                  : 'Zökkenőmentes, hatékony megoldás monolitikus betonszerkezetek kivitelezésére.'}
            </h2>
            <div className="hero__card-description">
              <img src={assets.partnerSymbol} alt="" width="23" height="23" />
              <p>
                {isVietnamese
                  ? 'Các mô-đun cốp pha trượt bằng thép của GORAFORM tối ưu hóa thi công công nghiệp nhờ nhu cầu nhân công tại công trường tối thiểu, cơ chế giảm liên tục chiều dày tường được cấp bằng sáng chế và tiết kiệm đáng kể thời gian.'
                  : isEnglish
                    ? 'GORAFORM modular steel slipform units streamline industrial construction with minimal on-site labour, a patented continuous wall-thickness reduction mechanism and significant time savings.'
                    : 'A GORAFORM moduláris acél csúszózsalu-egységei minimális helyszíni élőmunka-igénnyel, szabadalom alatt álló folyamatos falvastagság-csökkentő mechanizmussal és kimagasló időnyereséggel optimalizálják az ipari kivitelezést.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
