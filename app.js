(() => {
  'use strict';

  const PHONE = '+15515004317';
  const EMAIL = 'lucarluisidetailing@gmail.com';

  const STAGE_ITEMS = [
    {
      img: 'assets/full-detail.jpg',
      alt: 'Freshly detailed dark blue metallic sedan',
      title: 'Full Exterior & Wheel Reset',
      desc: 'Safe hand wash, bug and road-film removal, spotless glass, and clean matte tire dressing.'
    },
    {
      img: 'assets/paint-correction.jpg',
      alt: 'Mirror-gloss dark metallic hood',
      title: 'Deep Gloss & Paint Clarity',
      desc: 'Removes dull wash haze and road film so metallic and dark finishes reflect cleanly.'
    },
    {
      img: 'assets/steam-cleaning.jpg',
      alt: 'Spotless leather seats and clean dashboard',
      title: 'Fresh, Non-Greasy Cabin Reset',
      desc: 'Deep cleaning for seats, vents, cupholders, and carpets with a clean OEM matte finish.'
    },
    {
      img: 'assets/headlight-restoration.jpg',
      alt: 'Crystal-clear restored headlight lens',
      title: 'Clear Headlight Restoration',
      desc: 'Strips cloudy oxidation from lenses for sharper night visibility and a cleaner front end.'
    }
  ];

  let vehicle = 'Sedan / Coupe';
  let service = 'Full Interior & Exterior Detail';

  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const stageImg = document.getElementById('stage-img');
  const stageTitle = document.getElementById('stage-title');
  const stageDesc = document.getElementById('stage-desc');

  const vehicleBtns = Array.from(document.querySelectorAll('[data-vehicle]'));
  const serviceBtns = Array.from(document.querySelectorAll('[data-service]'));
  const cardPickBtns = Array.from(document.querySelectorAll('[data-pick-service]'));
  const modelInput = document.getElementById('vehicle-model');
  const previewEl = document.getElementById('quote-preview');
  const smsLink = document.getElementById('sms-link');
  const emailLink = document.getElementById('email-link');

  function updateQuote() {
    const model = modelInput ? modelInput.value.trim() : '';
    const vehicleText = model ? `${model} (${vehicle})` : vehicle;
    const msg = `Hi Luca, I'd like a quote for ${service} on my ${vehicleText}.`;

    if (previewEl) previewEl.textContent = msg;
    if (smsLink) smsLink.href = `sms:${PHONE}?&body=${encodeURIComponent(msg)}`;
    if (emailLink) {
      emailLink.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Detailing Quote: ${service}`)}&body=${encodeURIComponent(msg)}`;
    }
    for (const btn of vehicleBtns) btn.setAttribute('aria-pressed', String(btn.dataset.vehicle === vehicle));
    for (const btn of serviceBtns) btn.setAttribute('aria-pressed', String(btn.dataset.service === service));
  }

  for (const btn of tabBtns) {
    btn.addEventListener('click', () => {
      const item = STAGE_ITEMS[Number(btn.dataset.tab)];
      if (!item) return;
      for (const other of tabBtns) other.setAttribute('aria-selected', String(other === btn));
      if (stageImg) { stageImg.src = item.img; stageImg.alt = item.alt; }
      if (stageTitle) stageTitle.textContent = item.title;
      if (stageDesc) stageDesc.textContent = item.desc;
    });
  }

  for (const btn of vehicleBtns) btn.addEventListener('click', () => { vehicle = btn.dataset.vehicle; updateQuote(); });
  for (const btn of serviceBtns) btn.addEventListener('click', () => { service = btn.dataset.service; updateQuote(); });
  for (const btn of cardPickBtns) {
    btn.addEventListener('click', () => {
      service = btn.dataset.pickService;
      updateQuote();
      document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
  if (modelInput) modelInput.addEventListener('input', updateQuote);

  updateQuote();
})();
