export const contactEmail = 'info@goraform.com';

export const navigationItems = [
  { label: 'Technológia', href: '/#technologia' },
  { label: 'referenciák', href: '/referenciak' },
  { label: 'gyártás', href: '/gyartas' },
  { label: 'rólunk', href: '/#rolunk' },
  { label: 'partnereink', href: '/#partnereink' },
] as const;

export const companyDetails = [
  { label: 'GORAFORM Kft.', href: undefined, icon: 'building' },
  { label: contactEmail, href: `mailto:${contactEmail}`, icon: 'mail' },
  { label: '+36 (30) 123-4567', href: 'tel:+36301234567', icon: 'phone' },
  { label: 'Magyarország', href: undefined, icon: 'map' },
] as const;
