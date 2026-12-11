import { useState } from 'react';
import { assets } from '../../lib/assets';
import Accordion from '../ui/Accordion';
import SlipformAnimation from './SlipformAnimation';
import { getLanguage } from '../../lib/language';

const features = {
  hu: [
    {
      title: 'Szabadalmaztatott keresztmetszet-váltás',
      description:
        'Léptékmentes falvastagság-csökkentés (0–200 mm tartományban) menet közben, a zsalurendszer átépítése és a munkafolyamatok hosszabb leállítása nélkül.',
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
      title: 'Hatékony erőforrás- és időmenedzsment',
      description:
        'Az előre összeállított és kalibrált főegységek közvetlenül beemelhetők a munkaterületen, így a szerelési és áttelepítési idő jelentősen rövidül a piacon elérhető megoldásokhoz képest.',
    },
    {
      title: 'Gyors daruzhatóság és hatékony élőmunka',
      description: [
        'Az előre összeállított és kalibrált főegységek közvetlenül beemelhetők a munkaterületen, így a szerelési és áttelepítési idő jelentősen rövidül a piacon elérhető megoldásokhoz képest.',
        'A rendszer átgondolt, ergonomikus felépítése miatt egyszerűen és biztonságosan kezelhető: helyszíni technikusi irányításunk mellett betanított személyzettel is stabilan üzemeltethető, így a kivitelezés nem függ a nehezen elérhető zsaluács-specialistáktól.',
      ],
    },
  ],
  en: [
    {
      title: 'Patented cross-section adjustment',
      description:
        'Continuously reduce wall thickness by 0–200 mm during operation, without rebuilding the formwork system or lengthy work stoppages.',
    },
    {
      title: 'Rapid, ready-to-lift installation',
      description:
        'Pre-assembled, calibrated main units can be lifted directly into position, significantly reducing assembly and relocation time compared with available alternatives.',
    },
    {
      title: 'Versatile geometry and configurations',
      description:
        'Standard, Dynamic, Extra and Hybrid configurations for rectangular structures (building cores, lift shafts) and curved structures (silos, chimneys, cooling towers).',
    },
    {
      title: 'Efficient resource and time management',
      description:
        'Pre-assembled, calibrated main units can be lifted directly into position, significantly reducing assembly and relocation time compared with available alternatives.',
    },
    {
      title: 'Fast crane handling and less on-site labour',
      description: [
        'Pre-assembled, calibrated main units can be lifted directly into position, significantly reducing assembly and relocation time compared with available alternatives.',
        'The system’s thoughtful, ergonomic design makes it simple and safe to operate: with our on-site technical guidance, trained personnel can run it reliably, reducing dependence on hard-to-find slipform specialists.',
      ],
    },
  ],
  vi: [
    {
      title: 'Điều chỉnh tiết diện được cấp bằng sáng chế',
      description:
        'Giảm liên tục chiều dày tường trong khoảng 0–200 mm khi vận hành, không cần cải tạo hệ cốp pha hoặc dừng công việc lâu.',
    },
    {
      title: 'Lắp đặt nhanh ngay sau khi vận chuyển',
      description:
        'Các cụm chính được lắp ráp và hiệu chỉnh trước có thể được cẩu trực tiếp vào vị trí, giúp rút ngắn đáng kể thời gian lắp đặt và di chuyển so với các giải pháp trên thị trường.',
    },
    {
      title: 'Đa dạng hình học và cấu hình',
      description:
        'Các cấu hình Standard, Dynamic, Extra và Hybrid dành cho kết cấu vuông góc (lõi tòa nhà, giếng thang máy) và kết cấu cong (xi lô, ống khói, tháp giải nhiệt).',
    },
    {
      title: 'Quản lý nguồn lực và thời gian hiệu quả',
      description:
        'Các cụm chính được lắp ráp và hiệu chỉnh trước có thể được cẩu trực tiếp vào vị trí, giúp rút ngắn đáng kể thời gian lắp đặt và di chuyển so với các giải pháp trên thị trường.',
    },
    {
      title: 'Cẩu lắp nhanh và sử dụng nhân công hiệu quả',
      description: [
        'Các cụm chính được lắp ráp và hiệu chỉnh trước có thể được cẩu trực tiếp vào vị trí, giúp rút ngắn đáng kể thời gian lắp đặt và di chuyển so với các giải pháp trên thị trường.',
        'Thiết kế khoa học, tiện dụng giúp hệ thống dễ vận hành và an toàn: dưới sự hướng dẫn của kỹ thuật viên tại công trường, nhân viên đã được đào tạo có thể vận hành ổn định, giảm sự phụ thuộc vào thợ cốp pha chuyên môn khan hiếm.',
      ],
    },
  ],
};

const specifications = {
  hu: [
    '200 + 200 mm falvastagság-váltás',
    '4 fő vázkonfiguráció',
    '100% moduláris kompatibilitás',
    'Integrált munkaplatform',
  ],
  en: [
    '200 + 200 mm wall thickness adjustment',
    '4 main frame configurations',
    '100% modular compatibility',
    'Integrated working platform',
  ],
  vi: [
    'Điều chỉnh chiều dày tường 200 + 200 mm',
    '4 cấu hình khung chính',
    'Tương thích mô-đun 100%',
    'Sàn thao tác tích hợp',
  ],
};

function TechnologySection() {
  const [openTitle, setOpenTitle] = useState<string | null>(null);
  const language = getLanguage(window.location.pathname);
  const isEnglish = language === 'en';
  const isVietnamese = language === 'vi';
  const localizedFeatures = features[language];

  const renderAccordion = (index: number) => {
    const feature = localizedFeatures[index];

    return (
      <Accordion
        key={feature.title}
        title={feature.title}
        order={index}
        open={openTitle === feature.title}
        onToggle={() =>
          setOpenTitle((current) =>
            current === feature.title ? null : feature.title,
          )
        }
      >
        {feature.description}
      </Accordion>
    );
  };

  return (
    <section className="technology section" id="technologia">
      <div className="container">
        <div className="technology__layout">
          <div className="technology__column">
            <div className="technology__intro">
              <p className="eyebrow">
                {isVietnamese
                  ? 'Tại sao chọn Goraform?'
                  : isEnglish
                    ? 'Why Goraform?'
                    : 'Miért a goraform?'}
              </p>
              <h2>
                {isVietnamese
                  ? 'Đổi mới kỹ thuật — giải pháp mô-đun dựa trên kinh nghiệm thực tế, được thiết kế để tối ưu hóa thời gian.'
                  : isEnglish
                    ? 'Engineering innovation — modular solutions shaped by real-world experience and designed for optimal time management.'
                    : 'Mérnöki innováció — A valós piaci tapasztalatokra tervezett moduláris megoldás az optimális időgazdálkodásért.'}
              </h2>
            </div>
            {renderAccordion(1)}
            {renderAccordion(3)}
          </div>
          <SlipformAnimation />
          <div className="technology__column technology__column--accordions">
            <div className="technology__slot">{renderAccordion(0)}</div>
            {renderAccordion(2)}
            {renderAccordion(4)}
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
              <h3>
                {isVietnamese
                  ? 'Chế tạo'
                  : isEnglish
                    ? 'Precision'
                    : 'Precíziós'}
                <br />
                {isVietnamese
                  ? 'chính xác'
                  : isEnglish
                    ? 'Manufacturing'
                    : 'Gyártás'}
              </h3>
              <p>
                {isVietnamese
                  ? 'Công nghệ sản xuất đảm bảo độ chính xác đến từng milimét nhờ cắt laser tấm và ống, hàn cường độ cao và liên kết bu lông chính xác.'
                  : isEnglish
                    ? 'Our manufacturing technologies deliver millimetre-level precision through flatbed and tube laser cutting, high-strength welding and precision bolted connections.'
                    : 'A gyártás során alkalmazott technológiák garantálják a milliméterpontos precizitást, ami a síklézeres és csőlézeres megmunkálásnak, a nagy szilárdságú hegesztésnek, valamint a precíziós csavarrögzítéseknek köszönhető.'}
              </p>
            </div>
            <div>
              <h3>
                {isVietnamese ? 'Vận hành' : isEnglish ? 'Simple' : 'Egyszerű'}
                <br />
                {isVietnamese
                  ? 'đơn giản'
                  : isEnglish
                    ? 'Operation'
                    : 'Operáció'}
              </h3>
              <p>
                {isVietnamese
                  ? 'Lắp đặt, điều khiển trượt, di chuyển và bảo trì từ một đội ngũ — với hệ thống thủy lực trực quan cùng đội lắp đặt và kỹ thuật viên lành nghề.'
                  : isEnglish
                    ? 'Installation, slipform control, relocation and servicing from one team—with an intuitive hydraulic system and experienced installation and technical crews.'
                    : 'Telepítés, csúsztatásirányítás, áttelepítés és szervizelés egy kézből – intuitív hidraulikarendszerrel, szakképzett szerelő- és technikuscsapatunkkal.'}
              </p>
            </div>
          </div>
          <ul className="technical-card__specs">
            {specifications[language].map((specification) => (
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
