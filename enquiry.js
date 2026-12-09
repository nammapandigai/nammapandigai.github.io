'use strict';

const businessEmail = 'nammapandigai3@gmail.com';
const products = {
  mini: { label: 'School Explorer Mini', price: 299 },
  classic: { label: 'Kutty Explorer', price: 499 }
};
const decorItems = {
  wall: { label: 'Pongal Wall Hangings', price: 199 },
  thoran: { label: 'Pongal Thoran', price: 199 },
  banner: { label: 'Pongal Banner (Tamil / English)', price: 199 },
  magnet: { label: 'Pongal Fridge Magnets', price: 199 },
  balloons: { label: 'Pongal Balloons', price: 99 },
  kolam: { label: 'Pongal Kolam Powder', price: 199 }
};
const money = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
});
const field = id => document.getElementById(id);
const form = field('enquiry-form');
let audience = 'school';

function syncEnquiry() {
  const product = products[field('kind').value];
  const decorOnly = !product;
  const item = decorItems[field('decoradd').value];

  field('kitqty-field').hidden = decorOnly;
  field('students').disabled = decorOnly;
  field('decorlabel').textContent = decorOnly ? 'Choose a décor item' : 'Add a décor item (optional)';
  field('decoradd').required = decorOnly;
  field('decor-placeholder').textContent = decorOnly ? 'Select an item' : 'No add-on';
  field('decorqty-field').hidden = !item;
  field('decorqty').disabled = !item;

  const comboQuantity = product ? field('students').valueAsNumber : 0;
  const decorQuantity = item ? field('decorqty').valueAsNumber : 0;
  const total = comboQuantity * (product?.price ?? 0) + decorQuantity * (item?.price ?? 0);
  const validQuantity = field('students').validity.valid && field('decorqty').validity.valid;
  field('estimate').textContent = decorOnly && !item ? 'Select a décor item' :
    validQuantity ? money.format(total) : 'Enter a valid quantity';
  return { product, item, comboQuantity, decorQuantity, total };
}

function setAudience(next) {
  audience = next;
  document.querySelectorAll('[data-audience]').forEach(button => {
    const selected = button.dataset.audience === audience;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  field('namelabel').textContent = audience === 'home' ? 'Your name' : 'School / organisation contact';
  field('school').placeholder = audience === 'home' ? 'Your name' : 'School / organisation and contact name';
}

function choose(kind, decorKey) {
  field('kind').value = kind;
  if (decorKey) field('decoradd').value = decorKey;
  syncEnquiry();
  location.hash = 'quote';
  field(kind === 'decor' ? 'decoradd' : 'kind').focus({ preventScroll: true });
}

function enquiry() {
  const quote = syncEnquiry();
  const valueOrDash = id => field(id).value.trim() || '—';
  const lines = [
    'Vanakkam NammaPandigai team,',
    '',
    'I’d like to enquire about the following items from your Pongal 2027 collection.',
    '',
    'Enquiry type: ' + (audience === 'home' ? 'Individual' : 'Bulk'),
    'Name: ' + valueOrDash('school'),
    'Reply email: ' + valueOrDash('email'),
    'Contact number: ' + valueOrDash('contact'),
    'Delivery area / PIN: ' + valueOrDash('delivery'),
    'Preferred date: ' + valueOrDash('eventdate'),
    'Product: ' + (quote.product?.label ?? 'Add-on Decors only')
  ];
  if (quote.product) lines.push('Combos: ' + quote.comboQuantity + ' × ' + money.format(quote.product.price));
  if (quote.item) lines.push('Décor item: ' + quote.item.label + ' — ' + quote.decorQuantity + ' × ' + money.format(quote.item.price));
  lines.push('Notes: ' + valueOrDash('notes'),
    'Estimated subtotal: ' + money.format(quote.total),
    '', 'Could you confirm availability, the final price and delivery options for my location?');
  return lines.join('\n');
}

async function copyText(message, status, fallback) {
  try {
    await navigator.clipboard.writeText(message);
    if (fallback) fallback.hidden = true;
    if (status) status.textContent = 'Copied. You can paste the enquiry into email or WhatsApp.';
  } catch {
    if (fallback) {
      fallback.value = message;
      fallback.hidden = false;
      fallback.select();
      status.textContent = 'Select and copy the enquiry below.';
    } else {
      window.prompt('Copy the message below', message);
    }
  }
}

document.querySelectorAll('[data-audience]').forEach(button => {
  button.addEventListener('click', () => setAudience(button.dataset.audience));
});
form.addEventListener('input', syncEnquiry);
form.addEventListener('change', syncEnquiry);

field('copyquote').addEventListener('click', () => {
  if (form.reportValidity()) copyText(enquiry(), field('copy-status'), field('copy-fallback'));
});
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const subject = 'NammaPandigai 2027 — ' + (audience === 'home' ? 'Individual' : 'Bulk') + ' enquiry';
  location.href = 'mailto:' + businessEmail + '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(enquiry());
});
syncEnquiry();
