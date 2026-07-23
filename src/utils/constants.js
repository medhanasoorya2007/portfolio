export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const SECTION_IDS = NAV_LINKS.map((l) => l.id);

// Replace these with your own EmailJS credentials to enable real email delivery.
export const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export const isEmailjsConfigured = () =>
  !EMAILJS.serviceId.startsWith('YOUR_') &&
  !EMAILJS.templateId.startsWith('YOUR_') &&
  !EMAILJS.publicKey.startsWith('YOUR_');
