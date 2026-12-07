// Preserve the full phone number in the UI; dial only the main number.
// Android dialers vary in their handling of extensions.
export function phoneUrl(phone) {
  const main = String(phone ?? '').split(/\s*(?:ext\.?|extension|x|#)\s*/i)[0];
  const digits = main.replace(/[^\d]/g, '');
  if (!digits) throw new Error('No valid phone number.');
  return `tel:${main.trim().startsWith('+') ? '+' : ''}${digits}`;
}
export function emailUrl(email) {
  return `mailto:${encodeURIComponent(String(email)).replace(/%40/g, '@')}`;
}
export function websiteUrl(website) {
  const value = String(website ?? '').trim();
  if (!value || /\s/.test(value)) throw new Error('Invalid website.');
  const url = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  if (!/^https?:\/\/[a-z0-9.-]+\.[a-z]{2,}(?:[/:?#]|$)/i.test(url)) throw new Error('Invalid website.');
  return url;
}
export function mapUrl(lat, lng) {
  if (lat == null || lng == null || String(lat).trim() === '' || String(lng).trim() === '') throw new Error('Missing coordinates.');
  const a = Number(lat), b = Number(lng);
  if (!Number.isFinite(a) || !Number.isFinite(b) || Math.abs(a) > 90 || Math.abs(b) > 180) throw new Error('Invalid coordinates.');
  return `geo:${a},${b}?q=${a},${b}`;
}
