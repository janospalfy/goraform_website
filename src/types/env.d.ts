/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONTACT_FORM_ENABLED?: string;
  readonly VITE_PRIVACY_POLICY_URL?: string;
  readonly VITE_CONTACT_CONSENT_TEXT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
