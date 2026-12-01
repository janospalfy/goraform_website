interface ContactFormConfig {
  enabled: boolean;
  consentText: string;
  privacyPolicyUrl: string;
}

function isValidPolicyUrl(url: string): boolean {
  if (url.startsWith('/') && !url.startsWith('//')) return true;

  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getContactFormConfig(): ContactFormConfig {
  const consentText = import.meta.env.VITE_CONTACT_CONSENT_TEXT?.trim() ?? '';
  const privacyPolicyUrl =
    import.meta.env.VITE_PRIVACY_POLICY_URL?.trim() ?? '';
  const policyUrlIsValid = isValidPolicyUrl(privacyPolicyUrl);

  return {
    enabled:
      import.meta.env.VITE_CONTACT_FORM_ENABLED === 'true' &&
      consentText.length > 0 &&
      policyUrlIsValid,
    consentText,
    privacyPolicyUrl: policyUrlIsValid ? privacyPolicyUrl : '',
  };
}
