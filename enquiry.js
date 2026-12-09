'use strict';

const businessEmail = 'nammapandigai3@gmail.com';
const products = {
  mini: { label: 'School Explorer Mini', price: 249 },
  classic: { label: 'Clay Pot Explorer', price: 499 },
  decor: { label: 'Add-on Decors', price: 1999 }
};
const money = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
});
const field = id => document.getElementById(id);
const form = field('enquiry-form');
let audience = 'school';
let previousProduct = field('kind').value;

function syncEnquiry() {
  const kind = field('kind').value;
  const isDecor = kind === 'decor';
  const addDecor = !isDecor && field('decoradd').value === 'yes';
  const showKolam = isDecor || addDecor;

  field('quantitylabel').textContent = isDecor
    ? 'Number of décor bundles'
    : audience === 'home' ? 'Number of kits' : 'Number of students';
  field('decoradd-field').hidden = isDecor;
  field('decoradd').disabled = isDecor;
  field('decorqty-field').hidden = !addDecor;
  field('decorqty').disabled = !addDecor;
  field('kolam-field').hidden = !showKolam;
  field('kolam').disabled = !showKolam;

  const quantity = field('students').valueAsNumber;
  const bundles = addDecor ? field('decorqty').valueAsNumber : 0;
  const product = products[kind];
  const total = quantity * product.price + bundles * products.decor.price;
  const validQuantity = field('students').validity.valid && field('decorqty').validity.valid;
  field('estimate').textContent = validQuantity ? money.format(total) : 'Enter a valid quantity';
  return { product, quantity, bundles, showKolam, total };
}

function setAudience(next) {
  if (next !== audience) {
    const quantity = field('students');
    if (field('kind').value !== 'decor' &&
        quantity.value === (audience === 'school' ? '40' : '1')) {
      quantity.value = next === 'home' ? '1' : '40';
    }
    audience = next;
  }
  document.querySelectorAll('[data-audience]').forEach(button => {
    const selected = button.dataset.audience === audience;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  field('namelabel').textContent = audience === 'home'
    ? 'Your name' : 'School / coordinator name';
  field('school').placeholder = audience === 'home'
    ? 'Name of parent / family' : 'School name and coordinator';
  syncEnquiry();
}

function selectProduct(kind) {
  if (kind !== previousProduct && (kind === 'decor' || previousProduct === 'decor')) {
    field('students').value = kind === 'decor' || audience === 'home' ? '1' : '40';
  }
  field('kind').value = kind;
  previousProduct = kind;
  syncEnquiry();
}

function choose(kind) {
  selectProduct(kind);
  location.hash = 'quote';
  field('kind').focus({ preventScroll: true });
}

function enquiry() {
  const quote = syncEnquiry();
  const valueOrDash = id => field(id).value.trim() || '—';
  const lines = [
    'Vanakkam! I would like a quote for NammaPandigai.in’s Kutty Pongal Explorer 2027.',
    '',
    'Enquiry type: ' + (audience === 'home' ? 'Family / Home' : 'School / Bulk'),
    'Name: ' + valueOrDash('school'),
    'Reply email: ' + valueOrDash('email'),
    'Contact number: ' + valueOrDash('contact'),
    'Delivery area / PIN: ' + valueOrDash('delivery'),
    'Preferred date: ' + valueOrDash('eventdate'),
    'Product: ' + quote.product.label,
    field('quantitylabel').textContent + ': ' + quote.quantity
  ];
  if (field('kind').value !== 'decor') lines.push('Additional décor bundles: ' + quote.bundles);
  if (quote.showKolam) lines.push('Optional kolam powder: ' + valueOrDash('kolam'));
  lines.push('Notes: ' + valueOrDash('notes'),
    'Indicative subtotal: ' + money.format(quote.total),
    '', 'Please confirm inclusions, final pricing, tax and delivery.');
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

function copyPitch() {
  copyText('Vanakkam! Explore NammaPandigai.in’s Kutty Pongal Explorer 2027. ' +
    'Discover a bilingual storybook, 12-piece puzzle, kolam, clay-pot painting, décor and a grow-a-plant activity. ' +
    'For school or family enquiries, email ' + businessEmail + '.');
}

document.querySelectorAll('[data-audience]').forEach(button => {
  button.addEventListener('click', () => setAudience(button.dataset.audience));
});
field('kind').addEventListener('change', event => selectProduct(event.target.value));
form.addEventListener('input', event => {
  if (event.target.id !== 'kind') syncEnquiry();
});

field('copyquote').addEventListener('click', () => {
  if (form.reportValidity()) copyText(enquiry(), field('copy-status'), field('copy-fallback'));
});
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const subject = 'NammaPandigai 2027 — ' + (audience === 'home' ? 'Family' : 'School') + ' enquiry';
  location.href = 'mailto:' + businessEmail + '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(enquiry());
});
syncEnquiry();
