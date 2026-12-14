import ContactSection from '../components/sections/ContactSection';
import { assets } from '../lib/assets';
import { getLanguage } from '../lib/language';

const pageContent = {
  hu: {
    title: 'Gyártás',
    lead: 'A GORAFORM moduláris acél csúszózsalu-egységei minimális helyszíni élőmunka-igénnyel, szabadalom alatt álló folyamatos falvastagság-csökkentő mechanizmussal és kimagasló beruházói megtérüléssel optimalizálja az ipari kivitelezést.',
    eyebrow: 'Precíziós csúszózsalu-fejlesztés és gyártás',
  },
  en: {
    title: 'Manufacturing',
    lead: 'GORAFORM modular steel slipform units optimise industrial construction with minimal on-site labour, a patented continuous wall-thickness reduction mechanism and highly efficient resource and time management.',
    eyebrow: 'Precision slipform development and manufacturing',
  },
  vi: {
    title: 'Sản xuất',
    lead: 'Các mô-đun cốp pha trượt bằng thép của GORAFORM tối ưu hóa thi công công nghiệp nhờ nhu cầu nhân công tại công trường tối thiểu, cơ chế giảm liên tục chiều dày tường được cấp bằng sáng chế và quản lý nguồn lực, thời gian hiệu quả.',
    eyebrow: 'Phát triển và sản xuất cốp pha trượt chính xác',
  },
};

const manufacturingDetails = {
  hu: [
    {
      title: 'Gyártás\u00ADtechnológiai háttér',
      text: 'Az elemek méretpontosságát sík- és csőlézeres vágással, minősített hegesztéssel és nagy teherbírású csavarkötésekkel biztosítjuk. A gyári előszerelésnek és kalibrációnak köszönhetően a modulok a helyszínen utánigazítás és helyszíni alakítás nélkül, pontosan illeszkednek egymáshoz.',
    },
    {
      title: 'Gyors szerviz és alkatrészpótlás',
      text: 'Mivel a tervezés és a gyártás is egy kézben van, bármilyen helyszíni módosítási igény, kiegészítő elem vagy kopóalkatrész pótlása rövid átfutással, közvetlenül a gyártóbázisunkról megoldható – beleértve a hidraulikus egységek hátterét is.',
    },
    {
      title: 'Egyedi kontúrok és tartós acél kirekesztések',
      text: 'A Standard, Dynamic és szűk helyekre tervezett Extra alapegységek mellett projektre szabott szögtörő elemeket és 5 mm-es, térben hajlított acél kirekesztő kereteket is gyártunk. Ezek kiváltják a nedvességtől beduzzadó és elmozduló fa kirekesztő dobozokat: csúsztatás közben pontosan tartják a nyílások méretét, bontás után pedig újra felhasználhatók.',
    },
    {
      title: 'Rendkívül erős acél vázszerkezet',
      text: 'A zsaluegységeket nem darabokban küldjük ki az építkezésre: a főbb elemek a műhelyben előszerelve és beállítva kerülnek kamionra. Ennek köszönhetően a helyszínen nincs hetekig tartó összeállítás vagy nagy területet lefoglaló deponálás – az egységek lerakodás után közvetlenül a falra daruzhatók.',
    },
  ],
  en: [
    {
      title: 'Manufacturing technology',
      text: 'We ensure dimensional accuracy with sheet and tube laser cutting, certified welding and high-strength bolted connections. Factory pre-assembly and calibration allow modules to fit precisely on site without further adjustment or fabrication.',
    },
    {
      title: 'Fast servicing and parts replacement',
      text: 'Because design and manufacturing are handled by one team, on-site modifications, extra components and wear parts can be supplied quickly and directly from our manufacturing base—including hydraulic unit support.',
    },
    {
      title: 'Custom contours and durable steel blockouts',
      text: 'Alongside Standard, Dynamic and compact Extra base units, we manufacture project-specific corner elements and 5 mm spatially bent steel blockout frames. They replace wooden boxes that swell and shift when exposed to moisture, hold opening dimensions during slipforming and can be reused after removal.',
    },
    {
      title: 'Exceptionally strong steel frame',
      text: 'We do not ship the formwork units to the construction site in pieces: the main components are pre-assembled and adjusted in our workshop before transport. This avoids weeks of on-site assembly and storage over a large area—the units can be lifted directly onto the wall after unloading.',
    },
  ],
  vi: [
    {
      title: 'Công nghệ sản xuất',
      text: 'Chúng tôi đảm bảo độ chính xác kích thước bằng cắt laser tấm và ống, hàn được chứng nhận và liên kết bu lông chịu tải cao. Nhờ lắp ráp và hiệu chỉnh trước tại nhà máy, các mô-đun khớp chính xác tại công trường mà không cần điều chỉnh hay gia công thêm.',
    },
    {
      title: 'Bảo trì nhanh và thay thế phụ tùng',
      text: 'Vì thiết kế và sản xuất được thực hiện bởi cùng một đội ngũ, các yêu cầu điều chỉnh tại công trường, bộ phận bổ sung và phụ tùng hao mòn có thể được cung cấp nhanh chóng trực tiếp từ cơ sở sản xuất, kể cả cho các bộ phận thủy lực.',
    },
    {
      title: 'Đường biên tùy chỉnh và khuôn chừa lỗ bằng thép bền bỉ',
      text: 'Ngoài các mô-đun Standard, Dynamic và Extra cho không gian hẹp, chúng tôi còn sản xuất các phần tử góc theo dự án và khung chừa lỗ bằng thép dày 5 mm được uốn không gian. Chúng thay thế hộp gỗ dễ phồng và dịch chuyển do ẩm, giữ chính xác kích thước lỗ mở khi trượt và có thể tái sử dụng.',
    },
    {
      title: 'Khung thép đặc biệt vững chắc',
      text: 'Các bộ cốp pha không được vận chuyển rời đến công trường: các bộ phận chính được lắp ráp và điều chỉnh trước tại xưởng. Nhờ vậy không cần nhiều tuần lắp ráp hoặc diện tích lưu kho lớn tại công trường; các bộ phận có thể được cẩu trực tiếp lên tường sau khi dỡ hàng.',
    },
  ],
};

const domesticSupply = {
  hu: {
    title: 'Közvetlen hazai gyártás\nés ellátás',
    text: 'Saját magyarországi gyártókapacitással, raktárkészlettel és gyors alkatrész-utánpótlással dolgozunk. Ügyfeleinknek így nem kell külföldi bérleti rendszerekhez, közvetítőkhöz vagy nehezen kiszámítható szállítási határidőkhöz alkalmazkodniuk.',
  },
  en: {
    title: 'Direct domestic manufacturing\nand supply',
    text: 'We operate our own manufacturing capacity in Hungary, maintain stock and provide rapid parts replenishment. Our customers do not have to rely on foreign rental systems, intermediaries or unpredictable delivery times.',
  },
  vi: {
    title: 'Sản xuất và cung ứng\ntrực tiếp trong nước',
    text: 'Chúng tôi có năng lực sản xuất riêng tại Hungary, duy trì kho hàng và cung cấp phụ tùng nhanh chóng. Khách hàng không cần phụ thuộc vào hệ thống thuê nước ngoài, trung gian hoặc thời hạn giao hàng khó dự đoán.',
  },
};

function Subpage() {
  const language = getLanguage(window.location.pathname);
  const content = pageContent[language];
  const details = manufacturingDetails[language];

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
          <div className="subpage-intro">
            <div className="subpage-intro__text">
              <p className="eyebrow">{content.eyebrow}</p>
              <div className="subpage-details subpage-details--stack">
                {details.slice(0, 2).map((feature) => (
                  <div key={feature.title} className="subpage-detail">
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="subpage-intro__photo" aria-hidden="true">
              <img
                src={assets.manufacturingPhoto}
                alt=""
                width="475"
                height="672"
                loading="lazy"
              />
            </div>
          </div>

          <div className="subpage-details subpage-details--row2">
            {details.slice(2).map((feature) => (
              <div key={feature.title} className="subpage-detail">
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="manufacturing-highlight">
          <img src={assets.strabag02} alt="" loading="lazy" />
          <div className="container">
            <div className="manufacturing-highlight__text">
              <h3>{domesticSupply[language].title}</h3>
              <p>{domesticSupply[language].text}</p>
            </div>
          </div>
        </aside>
      </section>
      <ContactSection />
    </main>
  );
}

export default Subpage;
