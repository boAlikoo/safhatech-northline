import { pick } from './i18n.js';

export function getWhatsAppUrl(gym, message = '') {
  if (gym.demo) return null;
  const number = (gym.contacts.whatsapp ?? '').replace(/[\s()+-]/g, '');
  if (!/^[1-9]\d{6,14}$/.test(number)) return null;
  const url = new URL(`https://wa.me/${number}`);
  if (message) url.searchParams.set('text', message);
  return url.href;
}

// The WhatsApp message in the visitor's language. `offerWord` is the translated "Offer" label.
export function getInquiry(gym, offer, lang = 'en', offerWord = 'Offer') {
  const message = offer
    ? `${offerWord}: ${pick(offer.title, lang)}\n${pick(offer.inquiry, lang) || pick(gym.inquiry, lang)}`
    : pick(gym.inquiry, lang);
  return { message, url: getWhatsAppUrl(gym, message) };
}
