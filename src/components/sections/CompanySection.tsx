import { assets } from '../../lib/assets';
import { getLanguage } from '../../lib/language';

function CompanySection() {
  const isEnglish = getLanguage(window.location.pathname) === 'en';
  const isVietnamese = getLanguage(window.location.pathname) === 'vi';
  return (
    <section className="company section" id="rolunk">
      <div className="container">
        <div className="company__intro">
          <div>
            <p className="eyebrow">
              {isVietnamese
                ? 'Đội ngũ và chuyên môn'
                : isEnglish
                  ? 'Our team and expertise'
                  : 'csapat és szakértelem'}
            </p>
            <h2>
              {isVietnamese
                ? 'Đội ngũ đằng sau GORAFORM — từ bản thiết kế đến công trình hoàn thiện'
                : isEnglish
                  ? 'The team behind GORAFORM — from the drawing board to the finished structure'
                  : 'A GORAFORM mögött álló csapat — Fejlesztőasztaltól a kész szerkezetig'}
            </h2>
            <p className="company__lead">
              {isVietnamese
                ? 'Chúng tôi kết hợp đổi mới kỹ thuật và kinh nghiệm thi công để cung cấp các giải pháp cốp pha trượt nhanh hơn, an toàn hơn và hiệu quả hơn cho ngành xây dựng.'
                : isEnglish
                  ? 'We combine engineering innovation with construction experience to deliver faster, safer and more efficient slipform solutions for the building industry.'
                  : 'Egyesítjük a mérnöki innovációt és a kivitelezői tapasztalatot, hogy gyorsabb, biztonságosabb és hatékonyabb csúszózsalus megoldásokat adjunk az építőiparnak.'}
            </p>
          </div>
          <div className="company__guarantee">
            <img src={assets.featureIcon} alt="" width="49" height="44" />
            <h3>
              {isVietnamese
                ? 'Chuyên môn, đảm bảo và an toàn'
                : isEnglish
                  ? 'Expertise, assurance & safety'
                  : 'Szakértői Garancia &amp; Biztonság'}
            </h3>
            <p>
              {isVietnamese
                ? 'Hệ thống của chúng tôi được vận hành dưới sự giám sát của chuyên gia có trình độ trong mọi giai đoạn, đảm bảo tiến độ thông suốt và độ chính xác.'
                : isEnglish
                  ? 'Our systems are operated under qualified expert supervision at every stage, ensuring smooth progress and precision.'
                  : 'Rendszereink üzemeltetése minden fázisban képzett szakértői irányítás mellett zajlik, biztosítva a zökkenőmentes haladást és a pontosságot.'}
            </p>
          </div>
        </div>

        <div className="company__story">
          <img
            className="company__story-background"
            src={assets.featureCard}
            alt=""
            width="1240"
            height="256"
          />
          <p>
            {isVietnamese
              ? 'GORAFORM Kft. được hình thành từ kinh nghiệm thi công thực tế và các giải pháp kỹ thuật đáp ứng nhu cầu thị trường. Đội ngũ chuyên gia phát triển hệ thống cốp pha trượt của chúng tôi phụ trách toàn bộ quy trình, từ thiết kế cơ khí, chế tạo kết cấu thép đến vận hành tại công trường.'
              : isEnglish
                ? 'GORAFORM Kft. grew out of hands-on construction experience and engineering responses to market needs. Our in-house slipform systems are developed by a team covering the entire process—from mechanical design and steel fabrication to on-site operations.'
                : 'A GORAFORM Kft. a gyakorlati kivitelezési tapasztalatokból és a piaci igényekre adott mérnöki válaszokból született. Saját fejlesztésű csúszózsalu-rendszereinket olyan szakértői gárda alkotja, amely a gépészeti tervezéstől az acélszerkezeti gyártáson át a helyszíni operációig a teljes folyamatot lefedi.'}
          </p>
          <p>
            {isVietnamese
              ? 'Mục tiêu của chúng tôi là cung cấp cho ngành xây dựng trong nước và quốc tế công nghệ đa năng, tiết kiệm chi phí và hoạt động đáng tin cậy ngay cả với tiến độ gấp rút và các yêu cầu hình học khắt khe nhất.'
              : isEnglish
                ? 'Our goal is to provide the local and international construction industry with versatile, cost-effective technology that performs reliably under the tightest deadlines and most demanding geometric requirements.'
                : 'Célunk, hogy a hazai és nemzetközi magasépítésben olyan univerzális és költséghatékony technológiát biztosítsunk, amely a legszigorúbb határidők és geometriai követelmények mellett is megbízhatóan teljesít.'}
          </p>
        </div>
      </div>
    </section>
  );
}

export default CompanySection;
