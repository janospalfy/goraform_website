import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { assets } from '../../lib/assets';
import { getContactFormConfig } from '../../lib/contact-config';

const details = [
  { label: 'GORAFORM Kft.' },
  { label: 'info@goraform.hu', href: 'mailto:info@goraform.hu' },
  { label: '+36 (30) 123-4567', href: 'tel:+36301234567' },
  { label: 'Magyarország' },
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
            {details.map(({ label, href }) => (
              <li key={label}>
                <span className="contact__icon" aria-hidden="true">
                  <img src={assets.arrowIcon} alt="" width="15" height="15" />
                </span>
                {href ? <a href={href}>{label}</a> : <span>{label}</span>}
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
            Üzenetküldés / Ajánlatkérés
          </h3>

          {!config.enabled ? (
            <p className="contact-card__notice" role="status">
              Az adatkezelési tájékoztató véglegesítéséig az űrlap nem fogad
              üzeneteket. Kérjük, vegye fel velünk a kapcsolatot e-mailben.
            </p>
          ) : null}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div hidden aria-hidden="true">
              <label>
                Weboldal
                <input
                  autoComplete="off"
                  name="website"
                  tabIndex={-1}
                  type="text"
                />
              </label>
            </div>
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
              <ArrowRight
                className="contact-form__submit-arrow"
                aria-hidden="true"
                size={18}
                strokeWidth={1.5}
              />
              <span>{submitState === 'submitting' ? 'küldés…' : 'küldés'}</span>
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
