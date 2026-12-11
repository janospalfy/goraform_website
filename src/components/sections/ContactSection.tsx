import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { assets } from '../../lib/assets';
import { getLanguage, type Language } from '../../lib/language';
import { contactAddress, contactEmail, contactPhone } from '../../lib/site';

interface ContactDetail {
  label: string;
  href?: string;
  lines?: readonly [string, string];
}

const details: Record<Language, ContactDetail[]> = {
  hu: [
    { label: 'GORAFORM Kft.' },
    { label: contactEmail, href: `mailto:${contactEmail}` },
    { label: contactPhone.label, href: contactPhone.href },
    { label: contactAddress.hu.join(' '), lines: contactAddress.hu },
  ],
  en: [
    { label: 'GORAFORM Kft.' },
    { label: contactEmail, href: `mailto:${contactEmail}` },
    { label: contactPhone.label, href: contactPhone.href },
    { label: contactAddress.en.join(' '), lines: contactAddress.en },
  ],
  vi: [
    { label: 'GORAFORM Kft.' },
    { label: contactEmail, href: `mailto:${contactEmail}` },
    { label: contactPhone.label, href: contactPhone.href },
    { label: contactAddress.vi.join(' '), lines: contactAddress.vi },
  ],
};

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

function ContactSection() {
  const language = getLanguage(window.location.pathname);
  const isEnglish = language === 'en';
  const isVietnamese = language === 'vi';
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') ?? ''),
      company: String(formData.get('company') ?? ''),
      email: String(formData.get('email') ?? ''),
      message: String(formData.get('message') ?? ''),
      consent: formData.get('consent') === 'on',
      website: String(formData.get('website') ?? ''),
    };

    setSubmitState('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result: unknown = await response.json();
      const resultError =
        typeof result === 'object' &&
        result !== null &&
        'error' in result &&
        typeof result.error === 'string'
          ? result.error
          : undefined;

      if (!response.ok) {
        setErrorMessage(
          response.status === 429
            ? isVietnamese
              ? 'Bạn đã thử quá nhiều lần. Vui lòng đợi vài phút rồi thử lại.'
              : isEnglish
                ? 'Too many attempts. Please wait a few minutes and try again.'
                : 'Túl sok próbálkozás történt. Kérjük, várjon néhány percet, majd próbálja újra.'
            : resultError === 'email_not_configured'
              ? isVietnamese
                ? `Chức năng gửi tin nhắn chưa được cấu hình. Vui lòng gửi email trực tiếp đến ${contactEmail}.`
                : isEnglish
                  ? `Messaging is not configured yet. Please email us directly at ${contactEmail}.`
                  : `Az üzenetküldés még nincs konfigurálva. Kérjük, írjon közvetlenül az ${contactEmail} címre.`
              : isVietnamese
                ? 'Không thể gửi tin nhắn. Vui lòng thử lại sau.'
                : isEnglish
                  ? 'Your message could not be sent. Please try again later.'
                  : 'Az üzenetet nem sikerült elküldeni. Kérjük, próbálja újra később.',
        );
        setSubmitState('error');
        return;
      }

      setSubmitState('success');
      form.reset();
    } catch (error) {
      console.error('Contact form request failed.', error);
      setErrorMessage(
        isVietnamese
          ? `Dịch vụ hiện không khả dụng. Vui lòng gửi email trực tiếp đến ${contactEmail}.`
          : isEnglish
            ? `The service is unavailable. Please email us directly at ${contactEmail}.`
            : `A kapcsolat nem érhető el. Kérjük, írjon közvetlenül az ${contactEmail} címre.`,
      );
      setSubmitState('error');
    }
  }

  return (
    <section className="contact section" id="kapcsolat">
      <div className="container contact__grid">
        <div className="contact__info">
          <p className="eyebrow">
            {isVietnamese
              ? 'Liên hệ'
              : isEnglish
                ? 'Get in touch'
                : 'Kapcsolatfelvétel'}
          </p>
          <h2>
            {isVietnamese
              ? 'Yêu cầu tư vấn kỹ thuật phù hợp với dự án'
              : isEnglish
                ? 'Request a tailored engineering consultation'
                : 'Kérjen egyedi mérnöki konzultációt!'}
          </h2>
          <p className="contact__lead">
            {isVietnamese
              ? 'Trang web đầy đủ tài liệu của chúng tôi sẽ sớm ra mắt. Trong thời gian chờ đợi, các chuyên gia luôn sẵn sàng hỗ trợ chuẩn bị dự án của bạn.'
              : isEnglish
                ? 'Our full website documentation is coming soon. In the meantime, our specialists are ready to help you prepare your project.'
                : 'Weboldalunk hamarosan elindul a teljes dokumentációval, de szakembereink már most készséggel állnak rendelkezésre projektjeik előkészítésében.'}
          </p>
          <ul className="contact__details">
            {details[language].map(({ label, href, lines }) => (
              <li key={label}>
                <span className="contact__icon" aria-hidden="true">
                  <img src={assets.arrowIcon} alt="" width="15" height="15" />
                </span>
                {href ? (
                  <a href={href}>{label}</a>
                ) : lines ? (
                  <span>
                    {lines[0]}
                    <br />
                    {lines[1]}
                  </span>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="contact-card">
          <div
            className="contact-card__background"
            style={{ borderImageSource: `url("${assets.sectionShape}")` }}
            aria-hidden="true"
          />
          <h3 className="contact-card__title">
            <img src={assets.contactPanel} alt="" width="23" height="23" />
            {isVietnamese
              ? 'Gửi tin nhắn / Yêu cầu báo giá'
              : isEnglish
                ? 'Message / Request a quote'
                : 'Üzenetküldés / Ajánlatkérés'}
          </h3>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div hidden aria-hidden="true">
              <label>
                {isVietnamese
                  ? 'Trang web'
                  : isEnglish
                    ? 'Website'
                    : 'Weboldal'}
                <input
                  autoComplete="off"
                  name="website"
                  tabIndex={-1}
                  type="text"
                />
              </label>
            </div>
            <label>
              <span className="sr-only">
                {isVietnamese
                  ? 'Tên / Người liên hệ'
                  : isEnglish
                    ? 'Name / Contact person'
                    : 'Név / Kapcsolattartó'}
              </span>
              <input
                autoComplete="name"
                disabled={submitState === 'submitting'}
                maxLength={120}
                minLength={2}
                name="name"
                placeholder={
                  isVietnamese
                    ? 'Tên / Người liên hệ'
                    : isEnglish
                      ? 'Name / Contact person'
                      : 'Név / Kapcsolattartó'
                }
                required
              />
            </label>
            <label>
              <span className="sr-only">
                {isVietnamese
                  ? 'Tên công ty'
                  : isEnglish
                    ? 'Company name'
                    : 'Cégnév'}
              </span>
              <input
                autoComplete="organization"
                disabled={submitState === 'submitting'}
                maxLength={160}
                minLength={2}
                name="company"
                placeholder={
                  isVietnamese
                    ? 'Tên công ty'
                    : isEnglish
                      ? 'Company name'
                      : 'Cégnév'
                }
                required
              />
            </label>
            <label>
              <span className="sr-only">
                {isVietnamese
                  ? 'Địa chỉ email'
                  : isEnglish
                    ? 'Email address'
                    : 'E-mail cím'}
              </span>
              <input
                autoComplete="email"
                disabled={submitState === 'submitting'}
                maxLength={254}
                name="email"
                placeholder={
                  isVietnamese
                    ? 'Địa chỉ email'
                    : isEnglish
                      ? 'Email address'
                      : 'E-mail cím'
                }
                required
                type="email"
              />
            </label>
            <label>
              <span className="sr-only">
                {isVietnamese
                  ? 'Thông tin dự án / Câu hỏi'
                  : isEnglish
                    ? 'Project details / Question'
                    : 'Projekt adatai / Kérdés'}
              </span>
              <textarea
                disabled={submitState === 'submitting'}
                maxLength={5000}
                minLength={10}
                name="message"
                placeholder={
                  isVietnamese
                    ? 'Thông tin dự án / Câu hỏi'
                    : isEnglish
                      ? 'Project details / Question'
                      : 'Projekt adatai / Kérdés'
                }
                required
                rows={5}
              />
            </label>
            <label className="contact-form__consent">
              <input
                disabled={submitState === 'submitting'}
                name="consent"
                required
                type="checkbox"
              />
              <span>
                {isVietnamese
                  ? 'Tôi đồng ý cho sử dụng dữ liệu của mình để xử lý yêu cầu. '
                  : isEnglish
                    ? 'I consent to the use of my data to handle my enquiry. '
                    : 'Hozzájárulok az adataim megkeresésem kezeléséhez történő felhasználásához. '}
                <a
                  href={
                    isVietnamese
                      ? '/vi/bao-mat'
                      : isEnglish
                        ? '/en/privacy'
                        : '/adatkezeles'
                  }
                >
                  {isVietnamese
                    ? 'Thông báo bảo vệ dữ liệu'
                    : isEnglish
                      ? 'Privacy policy'
                      : 'Adatkezelési tájékoztató'}
                </a>
              </span>
            </label>
            <button
              className="button button--primary contact-form__submit"
              disabled={submitState === 'submitting'}
              type="submit"
            >
              <ArrowRight
                className="contact-form__submit-arrow"
                aria-hidden="true"
                size={18}
                strokeWidth={1.5}
              />
              <span>
                {submitState === 'submitting'
                  ? isVietnamese
                    ? 'Đang gửi…'
                    : isEnglish
                      ? 'Sending…'
                      : 'küldés…'
                  : isVietnamese
                    ? 'Gửi'
                    : isEnglish
                      ? 'Send'
                      : 'küldés'}
              </span>
            </button>
            {submitState === 'success' ? (
              <p className="contact-form__feedback" role="status">
                {isVietnamese
                  ? 'Cảm ơn bạn. Tin nhắn đã được gửi.'
                  : isEnglish
                    ? 'Thank you. Your message has been sent.'
                    : 'Köszönjük, az üzenetét elküldtük.'}
              </p>
            ) : null}
            {submitState === 'error' ? (
              <p className="contact-form__feedback is-error" role="alert">
                {errorMessage}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
