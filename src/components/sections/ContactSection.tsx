import { Building2, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { assets } from '../../lib/assets';
import { getContactFormConfig } from '../../lib/contact-config';

const details = [
  { label: 'GORAFORM Kft.', icon: Building2 },
  { label: 'info@goraform.hu', icon: Mail, href: 'mailto:info@goraform.hu' },
  { label: '+36 (30) 123-4567', icon: Phone, href: 'tel:+36301234567' },
  { label: 'Magyarország', icon: MapPin },
];

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

function ContactSection() {
  const config = getContactFormConfig();
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!config.enabled) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') ?? ''),
      company: String(formData.get('company') ?? ''),
      email: String(formData.get('email') ?? ''),
      message: String(formData.get('message') ?? ''),
      consent: formData.get('consent') === 'on',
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
          resultError === 'email_not_configured'
            ? 'Az üzenetküldés még nincs konfigurálva. Kérjük, írjon közvetlenül az info@goraform.hu címre.'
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
        'A kapcsolat nem érhető el. Kérjük, írjon közvetlenül az info@goraform.hu címre.',
      );
      setSubmitState('error');
    }
  }

  return (
    <section className="contact section" id="kapcsolat">
      <picture className="contact__shape" aria-hidden="true">
        <img src={assets.shapeUnion} alt="" width="740" height="777" />
      </picture>
      <div className="container contact__grid">
        <div className="contact__info">
          <p className="eyebrow">Kapcsolatfelvétel</p>
          <h2>Kérjen egyedi mérnöki konzultációt!</h2>
          <p className="contact__lead">
            Weboldalunk hamarosan elindul a teljes dokumentációval, de
            szakembereink már most készséggel állnak rendelkezésre projektjeik
            előkészítésében.
          </p>
          <ul className="contact__details">
            {details.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <span className="contact__icon">
                  <Icon aria-hidden="true" />
                </span>
                {href ? <a href={href}>{label}</a> : <span>{label}</span>}
              </li>
            ))}
          </ul>
        </div>

        <div className="contact-card">
          <img
            className="contact-card__background"
            src={assets.sectionShape}
            alt=""
            width="635"
            height="605"
          />
          <h3 className="contact-card__title">
            <img src={assets.contactPanel} alt="" width="23" height="23" />
            Üzenetküldés / Ajánlatkérés
          </h3>

          {!config.enabled ? (
            <p className="contact-card__notice" role="status">
              Az adatkezelési tájékoztató véglegesítéséig az űrlap nem fogad
              üzeneteket. Kérjük, vegye fel velünk a kapcsolatot e-mailben.
            </p>
          ) : null}

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span className="sr-only">Név / Kapcsolattartó</span>
              <input
                autoComplete="name"
                disabled={!config.enabled || submitState === 'submitting'}
                maxLength={120}
                minLength={2}
                name="name"
                placeholder="Név / Kapcsolattartó"
                required
              />
            </label>
            <label>
              <span className="sr-only">Cégnév</span>
              <input
                autoComplete="organization"
                disabled={!config.enabled || submitState === 'submitting'}
                maxLength={160}
                minLength={2}
                name="company"
                placeholder="Cégnév"
                required
              />
            </label>
            <label>
              <span className="sr-only">E-mail cím</span>
              <input
                autoComplete="email"
                disabled={!config.enabled || submitState === 'submitting'}
                maxLength={254}
                name="email"
                placeholder="E-mail cím"
                required
                type="email"
              />
            </label>
            <label>
              <span className="sr-only">Projekt adatai / Kérdés</span>
              <textarea
                disabled={!config.enabled || submitState === 'submitting'}
                maxLength={5000}
                minLength={10}
                name="message"
                placeholder="Projekt adatai / Kérdés"
                required
                rows={5}
              />
            </label>
            <label className="contact-form__consent">
              <input
                disabled={!config.enabled || submitState === 'submitting'}
                name="consent"
                required
                type="checkbox"
              />
              <span>
                {config.enabled
                  ? config.consentText
                  : 'Hozzájárulás beállítás alatt'}
                {config.enabled ? (
                  <>
                    {' '}
                    <a href={config.privacyPolicyUrl}>
                      Adatkezelési tájékoztató
                    </a>
                  </>
                ) : null}
              </span>
            </label>
            <button
              className="button button--primary contact-form__submit"
              disabled={!config.enabled || submitState === 'submitting'}
              type="submit"
            >
              <span>{submitState === 'submitting' ? 'küldés…' : 'küldés'}</span>
              <picture className="contact-form__submit-icon">
                <source
                  media="(max-width: 800px)"
                  srcSet={assets.mobileSubmitIcon}
                />
                <img src={assets.submitIcon} alt="" width="13" height="13" />
              </picture>
            </button>
            {submitState === 'success' ? (
              <p className="contact-form__feedback" role="status">
                Köszönjük, az üzenetét elküldtük.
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
