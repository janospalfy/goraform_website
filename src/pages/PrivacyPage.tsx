import { contactEmail, contactPhone } from '../lib/site';
import { getLanguage } from '../lib/language';

function PrivacyPage() {
  const isEnglish = getLanguage(window.location.pathname) === 'en';
  const isVietnamese = getLanguage(window.location.pathname) === 'vi';
  const content = isVietnamese
    ? {
        title: 'Thông báo bảo vệ dữ liệu',
        effective: 'Có hiệu lực từ ngày 11 tháng 12 năm 2026',
        controllerHeading: 'I. THÔNG TIN ĐƠN VỊ KIỂM SOÁT DỮ LIỆU',
        nameLabel: 'Tên',
        addressLabel: 'Trụ sở',
        mailingAddressLabel: 'Địa chỉ thư tín',
        companyNumberLabel: 'Số đăng ký doanh nghiệp',
        taxNumberLabel: 'Mã số thuế',
        emailLabel: 'Email',
        phoneLabel: 'Điện thoại',
        websiteLabel: 'Trang web',
        dataHeading: 'II. PHẠM VI VÀ MỤC ĐÍCH XỬ LÝ DỮ LIỆU',
        contactHeading: '2.1. Liên hệ',
        contactBeforeWebsite:
          'Mục đích xử lý dữ liệu được cung cấp qua biểu mẫu liên hệ trên ',
        contactAfterWebsite:
          ' (tên/người liên hệ, tên công ty, địa chỉ email, số điện thoại và thông tin trong tin nhắn) là trả lời yêu cầu và liên lạc. Trang web không hỗ trợ giao kết hợp đồng hoặc tải tệp trực tiếp. Cơ sở pháp lý là sự đồng ý của bạn (Điều 6(1)(a) GDPR) hoặc, nếu yêu cầu nhằm bắt đầu trao đổi kinh doanh cụ thể, thực hiện các bước trước khi giao kết hợp đồng theo yêu cầu của bạn (Điều 6(1)(b) GDPR).',
        retentionHeading: '2.2. Thời hạn xử lý dữ liệu',
        retention:
          'Công ty xóa dữ liệu cá nhân được cung cấp khi liên hệ sau một năm kể từ lần liên hệ cuối cùng, trừ khi chủ thể dữ liệu yêu cầu xóa hoặc rút lại sự đồng ý sớm hơn. (Nếu có gửi bản tin chuyên môn hoặc thông báo, dữ liệu được xử lý cho đến khi rút lại sự đồng ý hoặc hủy đăng ký.)',
        onlineHeading: 'III. COOKIE VÀ SỰ HIỆN DIỆN TRỰC TUYẾN',
        onlineIntro:
          'Khi truy cập trang web, chúng tôi sử dụng bảng cài đặt cookie dựa trên sự đồng ý chủ động (opt-in).',
        onlineItems: [
          {
            label: 'Phân tích',
            text: 'Google Analytics (ẩn danh địa chỉ IP).',
          },
          {
            label: 'Mạng xã hội / nền tảng chuyên môn',
            text: 'Nếu bạn theo liên kết từ trang web đến nền tảng bên ngoài (ví dụ LinkedIn, YouTube) hoặc liên hệ với chúng tôi tại đó, chính sách bảo mật của nền tảng đó cũng được áp dụng.',
          },
        ],
        securityHeading: 'IV. LƯU TRỮ VÀ BẢO MẬT DỮ LIỆU',
        securityIntro:
          'Công ty sử dụng bảo vệ và phản ứng tại điểm cuối (EDR) hiện đại cùng xác thực đa yếu tố (MFA) để bảo vệ dữ liệu được cung cấp qua trang web và dữ liệu kỹ thuật.',
        hostingLabel: 'Nhà cung cấp dịch vụ lưu trữ',
        rackhostName: 'Rackhost Zrt.',
        rackhostAddress: '6722 Szeged, Tisza Lajos körút 41., Hungary',
        rackhostExtra:
          'Tin nhắn qua biểu mẫu liên hệ được gửi đến Goraform Kft. qua dịch vụ SMTP của Rackhost. Để ngăn ngừa lạm dụng, máy chủ ghi lại địa chỉ IP và thời điểm gửi biểu mẫu. Các bản ghi cũ hơn 10 phút được xóa vào lần gửi tiếp theo; nếu không có lần gửi tiếp theo, chúng được giữ lại cho đến khi đó.',
        rightsHeading: 'V. QUYỀN CỦA CHỦ THỂ DỮ LIỆU',
        rightsIntro: 'Quyền của bạn theo GDPR và luật bảo vệ dữ liệu Hungary:',
        rights: [
          {
            title: 'Quyền được thông tin và truy cập',
            text: 'Bạn có thể yêu cầu thông tin về dữ liệu cá nhân của bạn mà chúng tôi xử lý.',
          },
          {
            title: 'Quyền chuyển dữ liệu',
            text: 'Bạn có thể yêu cầu nhận dữ liệu ở định dạng máy đọc được (.csv hoặc .xml).',
          },
          {
            title: 'Chỉnh sửa, rút lại sự đồng ý và xóa',
            text: 'Bạn có thể yêu cầu chỉnh sửa hoặc xóa dữ liệu, hoặc rút lại sự đồng ý qua địa chỉ',
          },
          {
            title: 'Phản đối việc lập hồ sơ',
            text: 'Bạn có quyền yêu cầu không bị đưa vào quy trình ra quyết định tự động lập hồ sơ dựa trên dữ liệu cá nhân của bạn.',
          },
        ],
        remediesHeading: 'VI. THỰC HIỆN QUYỀN VÀ KHIẾU NẠI',
        remediesIntro:
          'Nếu có câu hỏi hoặc khiếu nại về xử lý dữ liệu, vui lòng liên hệ trước với chúng tôi tại',
        authority:
          'Cơ quan Quốc gia Hungary về Bảo vệ Dữ liệu và Tự do Thông tin (NAIH): 1055 Budapest, Falk Miksa utca 9–11.',
        court:
          'Tòa án: tòa án có thẩm quyền tại nơi cư trú hoặc tạm trú của bạn.',
        cookieNoticeHeading: 'THÔNG BÁO VỀ COOKIE',
        cookieIntro:
          'Trang web www.goraform.com sử dụng cookie để vận hành an toàn, cải thiện trải nghiệm người dùng và phân tích thống kê lượt truy cập.',
        definitionHeading: '1. Cookie là gì?',
        definition:
          'Cookie là các tệp văn bản nhỏ được trình duyệt lưu trên thiết bị của bạn. Cookie giúp trang web nhận diện thiết bị, ghi nhớ cài đặt (ví dụ ngôn ngữ) hoặc thu thập thống kê truy cập ẩn danh.',
        typesHeading: '2. Các loại cookie và cơ sở pháp lý',
        tableCaption:
          'Loại cookie, mục đích, cơ sở pháp lý và thời hạn lưu trữ',
        tableHeaders: [
          'Loại cookie',
          'Mục đích',
          'Cơ sở pháp lý',
          'Thời hạn lưu trữ',
        ],
        cookieRows: [
          [
            'Thiết yếu (kỹ thuật)',
            'Cần thiết cho hoạt động an toàn và các chức năng cơ bản của trang web.',
            'Lợi ích hợp pháp (không thể tắt)',
            'Đến hết phiên',
          ],
          [
            'Thống kê (phân tích)',
            'Giúp hiểu những trang nào được quan tâm (ví dụ Google Analytics).',
            'Sự đồng ý (mặc định tắt)',
            '1–2 năm',
          ],
          [
            'Tiếp thị (quảng cáo)',
            'Đo lường hiệu quả chiến dịch chuyên môn (ví dụ LinkedIn / Meta Pixel, nếu hoạt động).',
            'Sự đồng ý (mặc định tắt)',
            '3–6 tháng',
          ],
        ],
        thirdPartyHeading: '3. Cookie của bên thứ ba',
        thirdPartyIntro:
          'Trang web có thể chạy mã từ các nhà cung cấp bên ngoài sau:',
        thirdParties: [
          'Google Analytics: phân tích dữ liệu truy cập (ẩn danh địa chỉ IP).',
          'YouTube / Vimeo: cookie cần thiết để phát video nhúng.',
          'Pixel tiếp thị (tùy chọn): chỉ chạy khi có sự đồng ý chủ động.',
        ],
        choicesHeading: '4. Các lựa chọn của bạn (quản lý sự đồng ý)',
        choicesIntro: 'Bạn có quyền:',
        choices: [
          'Trong lần truy cập đầu tiên, sử dụng nút “Từ chối tất cả” để tắt mọi cookie không thiết yếu chỉ bằng một lần nhấp.',
          'Thay đổi cài đặt bất cứ lúc nào qua liên kết “Cài đặt cookie” ở chân trang.',
          'Xóa cookie đã lưu trong cài đặt trình duyệt.',
        ],
        cookieContactHeading: '5. Liên hệ',
        cookieContact:
          'Nếu có câu hỏi về việc sử dụng cookie, vui lòng liên hệ:',
      }
    : isEnglish
      ? {
          title: 'Privacy Policy',
          effective: 'Effective: 11 December 2026',
          controllerHeading: 'I. DATA CONTROLLER DETAILS',
          nameLabel: 'Name',
          addressLabel: 'Registered office',
          mailingAddressLabel: 'Mailing address',
          companyNumberLabel: 'Company registration number',
          taxNumberLabel: 'Tax number',
          emailLabel: 'Email',
          phoneLabel: 'Phone',
          websiteLabel: 'Website',
          dataHeading: 'II. SCOPE AND PURPOSE OF DATA PROCESSING',
          contactHeading: '2.1. Contacting us',
          contactBeforeWebsite:
            'The purpose of processing the data provided through the contact form on ',
          contactAfterWebsite:
            ' (name/contact person, company name, email address, phone number and information included in the message) is to respond to enquiries and communicate with you. The website does not support contract conclusion or direct file uploads. The legal basis is your consent (Article 6(1)(a) GDPR) or, where the enquiry initiates specific business discussions, steps taken at your request before entering into a contract (Article 6(1)(b) GDPR).',
          retentionHeading: '2.2. Retention period',
          retention:
            'The Company deletes personal data provided during contact one year after the last contact, unless the data subject requests deletion earlier or withdraws consent. (If professional newsletters or information notices are sent, where such a service is active, we process the data until consent is withdrawn or the recipient unsubscribes.)',
          onlineHeading: 'III. COOKIES AND ONLINE PRESENCE',
          onlineIntro:
            'When you visit the website, we use an active, opt-in cookie settings panel.',
          onlineItems: [
            {
              label: 'Analytics',
              text: 'Google Analytics (with IP anonymisation).',
            },
            {
              label: 'Social media / professional platforms',
              text: 'If you follow links from the website to external platforms (e.g. LinkedIn, YouTube), or contact us there, the platform’s own privacy policy also applies.',
            },
          ],
          securityHeading: 'IV. DATA STORAGE AND SECURITY',
          securityIntro:
            'The Company uses modern endpoint detection and response (EDR) and multi-factor authentication (MFA) to protect data provided through the website and technical data.',
          hostingLabel: 'Hosting provider',
          rackhostName: 'Rackhost Zrt.',
          rackhostAddress: '41 Tisza Lajos körút, 6722 Szeged, Hungary',
          rackhostExtra:
            'Contact form messages are sent to Goraform Kft. using Rackhost’s SMTP service. To prevent abuse, the server records the submitter’s IP address and form submission times. Entries older than 10 minutes are deleted on the next submission attempt; if there is no further attempt, they remain until then.',
          rightsHeading: 'V. YOUR RIGHTS',
          rightsIntro: 'Under the GDPR and Hungarian data protection law:',
          rights: [
            {
              title: 'Right to information and access',
              text: 'You may request information about the personal data we process about you.',
            },
            {
              title: 'Data portability',
              text: 'You may request your data in a machine-readable format (.csv or .xml).',
            },
            {
              title: 'Rectification, withdrawal and erasure',
              text: 'You may request correction or erasure of your data, or withdraw your consent by contacting us at',
            },
            {
              title: 'Objection to profiling',
              text: 'You may request not to be subject to an automated decision-making process that profiles you based on your personal data.',
            },
          ],
          remediesHeading: 'VI. EXERCISING YOUR RIGHTS AND COMPLAINTS',
          remediesIntro:
            'If you have a question or complaint about data processing, please contact us first at',
          authority:
            'Hungarian National Authority for Data Protection and Freedom of Information (NAIH): 9–11 Falk Miksa Street, 1055 Budapest, Hungary',
          court:
            'Court: the court having jurisdiction at your place of residence or stay.',
          cookieNoticeHeading: 'COOKIE POLICY',
          cookieIntro:
            'We use cookies on www.goraform.com to operate the website securely, improve the user experience and analyse visitor statistics.',
          definitionHeading: '1. What are cookies?',
          definition:
            'Cookies are small text files stored by your browser on your device. They allow the website to recognise your device, remember your settings (e.g. language selection) or collect anonymous visitor statistics.',
          typesHeading: '2. Cookie types and legal basis',
          tableCaption:
            'Cookie types, purposes, legal bases and retention periods',
          tableHeaders: ['Cookie type', 'Purpose', 'Legal basis', 'Retention'],
          cookieRows: [
            [
              'Essential (Technical)',
              'Required for the secure operation and basic functions of the website.',
              'Legitimate interest (cannot be disabled)',
              'Until the end of the session',
            ],
            [
              'Statistics (Analytics)',
              'Helps us understand which subpages are popular (e.g. Google Analytics).',
              'Consent (off by default)',
              '1–2 years',
            ],
            [
              'Marketing (Advertising)',
              'Measuring the effectiveness of professional campaigns (e.g. LinkedIn / Meta Pixel, if active).',
              'Consent (off by default)',
              '3–6 months',
            ],
          ],
          thirdPartyHeading: '3. Third-party cookies',
          thirdPartyIntro:
            'The website may run code from the following external service providers:',
          thirdParties: [
            'Google Analytics: analysing visitor data (with IP address anonymisation).',
            'YouTube / Vimeo: cookies required to play embedded videos.',
            'Marketing pixels (optional): run only with active consent.',
          ],
          choicesHeading: '4. Your choices (Consent Management)',
          choicesIntro: 'You have the right to:',
          choices: [
            'On your first visit, use the “Reject all” button to disable all non-essential cookies with one click.',
            'Change your settings at any time using the “Cookie settings” link in the footer.',
            'Delete cookies already stored in your browser using its settings.',
          ],
          cookieContactHeading: '5. Contact',
          cookieContact:
            'If you have questions about our use of cookies, please contact us at:',
        }
      : {
          title: 'Adatkezelési tájékoztató',
          effective: 'Hatályos: 2026. december 11-től',
          controllerHeading: 'I. AZ ADATKEZELŐ ADATAI',
          nameLabel: 'Név',
          addressLabel: 'Székhely',
          mailingAddressLabel: 'Levelezési cím',
          companyNumberLabel: 'Cégjegyzékszám',
          taxNumberLabel: 'Adószám',
          emailLabel: 'E-mail',
          phoneLabel: 'Telefonszám',
          websiteLabel: 'Honlap',
          dataHeading: 'II. A KEZELT ADATOK KÖRE ÉS CÉLJA',
          contactHeading: '2.1. Kapcsolatfelvétel',
          contactBeforeWebsite: 'A honlapon (',
          contactAfterWebsite:
            ') található kapcsolatfelvételi űrlapon megadott adatok (Név / Kapcsolattartó neve, Cégnév, E-mail cím, Telefonszám, valamint az üzenetben megadott információk) kezelésének célja a beérkező megkeresések megválaszolása és a kapcsolattartás. A honlapon szerződéskötésre és közvetlen fájlfeltöltésre nincs lehetőség. Az adatkezelés jogalapja az Ön önkéntes hozzájárulása (GDPR 6. cikk (1) bekezdés a) pont), illetve – amennyiben a megkeresés konkrét üzleti egyeztetés kezdeményezésére irányul – a szerződéskötést megelőző lépések megtétele (GDPR 6. cikk (1) bekezdés b) pont).',
          retentionHeading: '2.2. Az adatkezelés időtartama',
          retention:
            'A Társaság a kapcsolatfelvétel során megadott személyes adatokat az utolsó kapcsolatfelvételtől számított 1 év elteltével törli, kivéve, ha az érintett korábban kéri azok törlését vagy visszavonja hozzájárulását. (Szakmai hírlevél vagy tájékoztató küldése esetén – amennyiben ilyen működik – az adatokat a hozzájárulás visszavonásáig, illetve leiratkozásig kezeljük.)',
          onlineHeading: 'III. COOKIE-K (SÜTIK) ÉS ONLINE JELENLÉT',
          onlineIntro:
            'A honlap látogatásakor egy aktív hozzájáruláson alapuló (opt-in) süti-kezelő panelt alkalmazunk.',
          onlineItems: [
            {
              label: 'Analitika',
              text: 'Google Analytics (IP-anonimizálással).',
            },
            {
              label: 'Közösségi média / szakmai platformok',
              text: 'Amennyiben a honlapról külső felületekre (pl. LinkedIn, YouTube) lép át, vagy ott lép velünk kapcsolatba, az adatkezelésre az adott platform saját adatvédelmi szabályzata is irányadó.',
            },
          ],
          securityHeading: 'IV. AZ ADATOK TÁROLÁSA ÉS BIZTONSÁGA',
          securityIntro:
            'A honlapon keresztül megadott és technikai adatok védelmére a Társaság modern végponti védelmet (EDR) és többtényezős hitelesítést (MFA) alkalmaz.',
          hostingLabel: 'Tárhelyszolgáltató',
          rackhostName: 'Rackhost Zrt.',
          rackhostAddress: '6722 Szeged, Tisza Lajos körút 41.',
          rackhostExtra:
            'Az űrlapon beküldött üzeneteket a Rackhost SMTP-szolgáltatásán keresztül továbbítjuk a Goraform Kft. részére. A visszaélések megelőzésére a kiszolgáló rögzíti a beküldő IP-címét és az űrlapbeküldési időpontokat. A 10 percnél régebbi bejegyzéseket a következő beküldési kísérletkor törli; újabb kísérlet hiányában addig megmaradnak.',
          rightsHeading: 'V. AZ ÉRINTETT JOGAI',
          rightsIntro: 'Az Ön jogai a GDPR és a hazai Infotv. alapján:',
          rights: [
            {
              title: 'Tájékoztatáshoz és hozzáféréshez való jog',
              text: 'Kérheti, hogy tájékoztassuk a kezelt személyes adatairól.',
            },
            {
              title: 'Hordozhatóság',
              text: 'Kérheti adatainak géppel olvasható (.csv vagy .xml) formátumban történő kiadását.',
            },
            {
              title: 'Helyesbítés, visszavonás és törlés',
              text: 'Kérheti adatai módosítását, hozzájárulásának visszavonását vagy adatai törlését az',
            },
            {
              title: 'Tiltakozás profilalkotás ellen',
              text: 'Joga van kérni, hogy ne kerüljön be olyan automatizált döntéshozatali folyamatba, amely személyes adatai alapján profilozná Önt.',
            },
          ],
          remediesHeading: 'VI. JOGÉRVÉNYESÍTÉS',
          remediesIntro:
            'Ha adatkezeléssel kapcsolatos kérdése vagy panasza merül fel, kérjük, először vegye fel velünk a kapcsolatot az',
          authority:
            'Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH): 1055 Budapest, Falk Miksa utca 9–11.',
          court:
            'Bíróság: az Ön lakóhelye vagy tartózkodási helye szerinti törvényszék.',
          cookieNoticeHeading: 'SÜTI (COOKIE) TÁJÉKOZTATÓ',
          cookieIntro:
            'A www.goraform.com weboldalon sütiket használunk a weboldal biztonságos működtetése, a felhasználói élmény javítása és a látogatottsági statisztikák elemzése érdekében.',
          definitionHeading: '1. Mik azok a sütik (cookie-k)?',
          definition:
            'A sütik kisméretű szöveges fájlok, amelyeket a böngészője tárol az Ön eszközén. Lehetővé teszik, hogy a Honlap felismerje az Ön eszközét, megjegyezze a beállításait (pl. nyelvválasztás), vagy névtelen statisztikákat gyűjtsön a látogatottságról.',
          typesHeading: '2. A sütik típusai és jogalapja',
          tableCaption: 'A sütik típusai, célja, jogalapja és megőrzési ideje',
          tableHeaders: ['Süti típusa', 'Célja', 'Jogalap', 'Megőrzés'],
          cookieRows: [
            [
              'Alapvető (Technikai)',
              'A honlap biztonságos működéséhez és az alapfunkciókhoz szükségesek.',
              'Jogos érdek (Nem kikapcsolható)',
              'Munkamenet végéig',
            ],
            [
              'Statisztikai (Analitikai)',
              'Segít megérteni, mely aloldalak népszerűek (pl. Google Analytics).',
              'Hozzájárulás (Alapértelmezetten ki)',
              '1–2 év',
            ],
            [
              'Marketing (Hirdetési)',
              'Szakmai kampányok hatékonyságának mérése (pl. LinkedIn / Meta Pixel – amennyiben aktív).',
              'Hozzájárulás (Alapértelmezetten ki)',
              '3–6 hónap',
            ],
          ],
          thirdPartyHeading: '3. Harmadik féltől származó sütik',
          thirdPartyIntro:
            'A Honlap az alábbi külső szolgáltatók kódjait futtathatja:',
          thirdParties: [
            'Google Analytics: Látogatottsági adatok elemzésére (IP-cím anonimizálással).',
            'YouTube / Vimeo: A beágyazott videók lejátszásához szükséges sütik.',
            'Marketing pixelek (opcionális): Kizárólag aktív hozzájárulás esetén futnak.',
          ],
          choicesHeading:
            '4. Az Ön választási lehetőségei (Consent Management)',
          choicesIntro: 'Önnek joga van:',
          choices: [
            'A honlap első látogatásakor a „Mindent elutasít” gombbal egyetlen kattintással letiltani az összes nem alapvető sütit.',
            'Bármikor módosítani a beállításait a láblécben található „Süti beállítások” linken keresztül.',
            'A böngészője beállításaiban törölni a már elhelyezett sütiket.',
          ],
          cookieContactHeading: '5. Kapcsolat',
          cookieContact:
            'Amennyiben kérdése van a sütik használatával kapcsolatban, kérjük, írjon a következő címre:',
        };

  const address = isVietnamese
    ? '2600 Vác, Hattyú utca 47, tòa B, tầng 1, cửa 2, Hungary'
    : isEnglish
      ? '2600 Vác, Hattyú utca 47, Building B, 1st floor, Door 2'
      : '2600 Vác, Hattyú utca 47. B. ép. 1. em. 2. ajtó';

  return (
    <main className="privacy-page">
      <div className="container">
        <h1>{content.title}</h1>
        <p>{content.effective}</p>

        <section>
          <h2>{content.controllerHeading}</h2>
          <ul>
            <li>
              <strong>{content.nameLabel}:</strong> Goraform Kft.
            </li>
            <li>
              <strong>{content.addressLabel}:</strong> {address}
            </li>
            <li>
              <strong>{content.mailingAddressLabel}:</strong> {address}
            </li>
            <li>
              <strong>{content.companyNumberLabel}:</strong> 13-09-248291
            </li>
            <li>
              <strong>{content.taxNumberLabel}:</strong> 33090821-2-13
            </li>
            <li>
              <strong>{content.emailLabel}:</strong>{' '}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </li>
            <li>
              <strong>{content.phoneLabel}:</strong>{' '}
              <a href={contactPhone.href}>{contactPhone.label}</a>
            </li>
            <li>
              <strong>{content.websiteLabel}:</strong>{' '}
              <a href="https://www.goraform.com">www.goraform.com</a>
            </li>
          </ul>
        </section>

        <section>
          <h2>{content.dataHeading}</h2>
          <h3>{content.contactHeading}</h3>
          <p>
            {content.contactBeforeWebsite}
            <a href="https://www.goraform.com">www.goraform.com</a>
            {content.contactAfterWebsite}
          </p>
          <h3>{content.retentionHeading}</h3>
          <p>{content.retention}</p>
        </section>

        <section>
          <h2>{content.onlineHeading}</h2>
          <p>{content.onlineIntro}</p>
          <ul>
            {content.onlineItems.map((item) => (
              <li key={item.label}>
                <strong>{item.label}:</strong> {item.text}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{content.securityHeading}</h2>
          <p>{content.securityIntro}</p>
          <ul>
            <li>
              <strong>{content.hostingLabel}:</strong> {content.rackhostName} (
              {content.rackhostAddress},{' '}
              <a href="mailto:info@rackhost.hu">info@rackhost.hu</a>)
            </li>
          </ul>
          <p>{content.rackhostExtra}</p>
        </section>

        <section>
          <h2>{content.rightsHeading}</h2>
          <p>{content.rightsIntro}</p>
          <ol>
            {content.rights.map((right, index) => (
              <li key={right.title}>
                <strong>{right.title}:</strong> {right.text}
                {index === 2 ? (
                  <>
                    {' '}
                    <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
                  </>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>{content.remediesHeading}</h2>
          <p>
            {content.remediesIntro}{' '}
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
          <ul>
            <li>
              {content.authority} (
              <a href="mailto:ugyfelszolgalat@naih.hu">
                ugyfelszolgalat@naih.hu
              </a>
              )
            </li>
            <li>{content.court}</li>
          </ul>
        </section>

        <section>
          <h2>{content.cookieNoticeHeading}</h2>
          <p>{content.cookieIntro}</p>
          <h3>{content.definitionHeading}</h3>
          <p>{content.definition}</p>
          <h3>{content.typesHeading}</h3>
          <div
            className="privacy-table-wrapper"
            role="region"
            aria-label={content.tableCaption}
            tabIndex={0}
          >
            <table className="privacy-cookie-table">
              <caption>{content.tableCaption}</caption>
              <thead>
                <tr>
                  {content.tableHeaders.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.cookieRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>{content.thirdPartyHeading}</h3>
          <p>{content.thirdPartyIntro}</p>
          <ul>
            {content.thirdParties.map((provider) => (
              <li key={provider}>{provider}</li>
            ))}
          </ul>
          <h3>{content.choicesHeading}</h3>
          <p>{content.choicesIntro}</p>
          <ul>
            {content.choices.map((choice) => (
              <li key={choice}>{choice}</li>
            ))}
          </ul>
          <h3>{content.cookieContactHeading}</h3>
          <p>
            {content.cookieContact}{' '}
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
        </section>
      </div>
    </main>
  );
}

export default PrivacyPage;
