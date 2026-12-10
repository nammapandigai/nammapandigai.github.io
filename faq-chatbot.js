(() => {
  if (document.querySelector('namma-faq')) return;
  const site = 'https://nammapandigai.in/';
  const live = location.hostname === 'nammapandigai.in';
  const answers = [
    {
      en: 'Kit prices', ta: 'கிட் விலை',
      match: /price|cost|how much|299|499|விலை|எவ்வளவு|vilai/i,
      english: 'School Explorer Mini is ₹299 per combo. Kutty Explorer is ₹499 per combo. Décor items start at ₹99. Confirm final pricing and delivery through an enquiry.',
      tamil: 'School Explorer Mini ஒரு தொகுப்புக்கு ₹299. Kutty Explorer ஒரு தொகுப்புக்கு ₹499. அலங்காரப் பொருட்கள் ₹99 முதல் கிடைக்கும். இறுதி விலை மற்றும் விநியோக விவரங்களுக்கு விசாரிக்கவும்.',
      link: '#kits'
    },
    {
      en: 'School Explorer Mini', ta: 'School Explorer Mini',
      match: /mini|மினி/i,
      english: 'School Explorer Mini is listed for ages over 3. It includes an activity storybook, Pongal décor with a decorative pot, a paper puzzle and a certificate. It costs ₹299 per combo.',
      tamil: 'School Explorer Mini 3 வயதுக்கு மேற்பட்ட குழந்தைகளுக்கானது. செயற்பாடுகளுடன் கூடிய கதைப்புத்தகம், அலங்காரப் பானையுடன் பொங்கல் அலங்காரம், காகிதப் புதிர் மற்றும் சான்றிதழ் இதில் உள்ளன. ஒரு தொகுப்பு ₹299.',
      link: '#kits'
    },
    {
      en: 'Kutty Explorer', ta: 'Kutty Explorer',
      match: /kutty|குட்டி/i,
      english: 'Kutty Explorer is listed for ages 3–6. It includes a clay pot and paint, an activity storybook, décor, a paper puzzle, kolam stencils, a seed ball and a certificate. It costs ₹499 per combo.',
      tamil: 'Kutty Explorer 3–6 வயது குழந்தைகளுக்கானது. களிமண் பானை, வண்ணம், செயற்பாடுகளுடன் கூடிய கதைப்புத்தகம், அலங்காரம், காகிதப் புதிர், கோல அச்சுகள், விதைப்பந்து மற்றும் சான்றிதழ் இதில் உள்ளன. ஒரு தொகுப்பு ₹499.',
      link: '#kits'
    },
    {
      en: 'Ages', ta: 'வயது',
      match: /age|years? old|வயது|vayasu/i,
      english: 'School Explorer Mini is listed for ages over 3. Kutty Explorer is listed for ages 3–6.',
      tamil: 'School Explorer Mini 3 வயதுக்கு மேற்பட்ட குழந்தைகளுக்கானது. Kutty Explorer 3–6 வயது குழந்தைகளுக்கானது.',
      link: '#kits'
    },
    {
      en: 'Storybook preview', ta: 'கதைப்புத்தக முன்னோட்டம்',
      match: /book|story|preview|pdf|கதை|புத்தக/i,
      english: 'Keerthi & Bhavya Celebrate Pongal is a 12-page illustrated A5 print edition in Tamil and English. The website has a free two-page preview.',
      tamil: 'கீர்த்தியும் பவ்யாவும் பொங்கல் கொண்டாடும் கதை, தமிழ் மற்றும் ஆங்கிலத்தில் படங்களுடன் கூடிய 12 பக்க A5 அச்சுப் புத்தகம். இரண்டு பக்க முன்னோட்டம் இலவசம்.',
      link: 'Keerthi_Bhavya_Pongal_Storybook_A5.pdf'
    },
    {
      en: 'Décor', ta: 'அலங்காரம்',
      match: /decor|décor|banner|thoran|balloon|magnet|அலங்கார|தோரண|பலூன்/i,
      english: 'Individual décor items start at ₹99. The site lists wall hangings, thoran, Tamil or English banners, fridge magnets, balloons and kolam powder. Confirm final prices and availability by enquiry.',
      tamil: 'தனித்தனி அலங்காரப் பொருட்கள் ₹99 முதல் கிடைக்கும். சுவர் அலங்காரம், தோரணம், தமிழ் அல்லது ஆங்கிலப் பதாகை, குளிர்சாதனப் பெட்டி காந்தங்கள், பலூன்கள் மற்றும் கோலப்பொடி ஆகியவை பட்டியலில் உள்ளன. இறுதி விலை மற்றும் இருப்பு குறித்து விசாரிக்கவும்.',
      link: '#decor'
    },
    {
      en: 'Orders and delivery', ta: 'ஆர்டர் மற்றும் விநியோகம்',
      match: /ship|delivery|deliver|bulk|order|buy|stock|availab|contact|email|enquir|விநியோக|ஆர்டர்|மொத்த|இருப்பு|தொடர்பு|விசார/i,
      english: 'Use the enquiry form for individual and bulk orders. Include your quantities and delivery area or PIN code. NammaPandigai confirms availability, shipping and final pricing in response to your enquiry.',
      tamil: 'தனிப்பட்ட அல்லது மொத்த ஆர்டர்களுக்கு விசாரணைப் படிவத்தைப் பயன்படுத்துங்கள். தேவையான எண்ணிக்கையையும் விநியோகப் பகுதி அல்லது அஞ்சல் குறியீட்டையும் குறிப்பிடுங்கள். இருப்பு, விநியோகம் மற்றும் இறுதி விலை குறித்து நம்ம பண்டிகையிடம் உறுதிப்படுத்திக் கொள்ளுங்கள்.',
      link: '#quote'
    }
  ];
  const fallback = {
    english: 'I don’t have an answer for that. Try a topic above or send NammaPandigai an enquiry.',
    tamil: 'இந்தக் கேள்விக்கான பதில் என்னிடம் இல்லை. மேலுள்ள தலைப்புகளில் ஒன்றைத் தேர்ந்தெடுக்கவும் அல்லது நம்ம பண்டிகையிடம் விசாரிக்கவும்.',
    link: '#quote'
  };
  const host = document.createElement('namma-faq');
  document.body.append(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `
    <style>
      :host{font:15px/1.5 system-ui,sans-serif;color:#321c24}
      *{box-sizing:border-box}
      [hidden]{display:none!important}
      button,input{font:inherit}
      button{cursor:pointer}
      button:focus-visible,input:focus-visible,a:focus-visible{outline:2px solid #a51043;outline-offset:2px}
      #launch,#box{position:fixed;right:16px;z-index:1000}
      #launch{bottom:calc(76px + env(safe-area-inset-bottom));background:#860a4c;color:white;border:0;border-radius:24px;padding:11px 17px;font-weight:750;box-shadow:0 4px 16px #321c2440}
      #box{bottom:calc(134px + env(safe-area-inset-bottom));width:min(365px,calc(100vw - 32px));height:min(500px,calc(100dvh - 150px));background:#fff8e9;border:1px solid #e7c7ce;border-radius:18px;box-shadow:0 8px 36px #321c2440;display:flex;flex-direction:column;overflow:hidden}
      header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;background:#860a4c;color:white}
      header button{border:1px solid #fff8e9;border-radius:8px;background:white;color:#660538;padding:5px 9px}
      #content{padding:12px;min-height:0;overflow:auto;flex:1}
      #topics{display:flex;flex-wrap:wrap;gap:6px}
      #topics button{border:1px solid #e2becb;border-radius:14px;background:white;color:#73063d;padding:6px 10px}
      #answer{margin:12px 0 0;padding:11px;border:1px solid #ebd8b9;border-radius:11px;background:white}
      #answer p{margin:0 0 6px}
      a{color:#810541;font-weight:700;text-decoration:underline}
      form{display:flex;gap:6px;padding:10px;background:white;border-top:1px solid #ebd8b9}
      input{min-width:0;flex:1;border:1px solid #cdaeb9;border-radius:8px;padding:7px;color:#321c24;font-size:16px}
      form button{border:0;border-radius:8px;padding:7px 10px;background:#860a4c;color:white}
    </style>
    <button id="launch" type="button" aria-expanded="false" aria-controls="box">FAQ · உதவி</button>
    <section id="box" hidden aria-labelledby="title" lang="en">
      <header><strong id="title"></strong><div>
        <button id="language" type="button"></button>
        <button id="close" type="button">×</button>
      </div></header>
      <div id="content"><div id="topics"></div><div role="status" aria-live="polite"><div id="answer"></div></div></div>
      <form><input required maxlength="160" autocomplete="off"><button id="send" type="submit"></button></form>
    </section>`;
  const get = (id) => root.getElementById(id);
  const launch = get('launch');
  const box = get('box');
  const input = root.querySelector('input');
  let tamil = false;
  let selected = null;

  function renderAnswer(scroll = false) {
    const result = get('answer');
    result.replaceChildren();
    if (!selected) {
      result.textContent = tamil ? 'ஒரு தலைப்பைத் தேர்ந்தெடுக்கவும் அல்லது கேள்வியைக் கேளுங்கள்.' : 'Pick a topic or type a question.';
      return;
    }
    const paragraph = document.createElement('p');
    paragraph.textContent = tamil ? selected.tamil : selected.english;
    const link = document.createElement('a');
    link.href = live && selected.link.startsWith('#') ? selected.link : new URL(selected.link, site).href;
    const labels = {
      '#quote': ['Go to enquiry form', 'விசாரணைப் படிவம்'],
      '#kits': ['View kits', 'தொகுப்புகளைப் பார்க்க'],
      '#decor': ['View décor', 'அலங்காரப் பொருட்களைப் பார்க்க']
    };
    link.textContent = (labels[selected.link] || ['Open free PDF preview', 'இலவச PDF முன்னோட்டம்'])[Number(tamil)];
    if (live && selected.link.startsWith('#')) link.addEventListener('click', () => toggle(false));
    result.append(paragraph, link);
    if (scroll) get('content').scrollTop = get('content').scrollHeight;
  }

  function renderLanguage() {
    box.lang = tamil ? 'ta' : 'en';
    get('title').textContent = tamil ? 'நம்ம பண்டிகை உதவி' : 'NammaPandigai FAQ';
    get('language').textContent = tamil ? 'English' : 'தமிழ்';
    get('language').lang = tamil ? 'en' : 'ta';
    get('close').setAttribute('aria-label', tamil ? 'மூடு' : 'Close FAQ');
    input.placeholder = tamil ? 'உங்கள் கேள்வி' : 'Your question';
    input.setAttribute('aria-label', input.placeholder);
    get('send').textContent = tamil ? 'கேள்' : 'Ask';
    get('topics').replaceChildren(...answers.map((answer) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = tamil ? answer.ta : answer.en;
      button.addEventListener('click', () => {
        selected = answer;
        renderAnswer(true);
      });
      return button;
    }));
    renderAnswer();
  }

  function toggle(open) {
    box.hidden = !open;
    launch.setAttribute('aria-expanded', String(open));
    (open ? get('close') : launch).focus();
  }

  get('language').addEventListener('click', () => {
    tamil = !tamil;
    renderLanguage();
  });
  get('close').addEventListener('click', () => toggle(false));
  launch.addEventListener('click', () => toggle(box.hidden));
  box.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') toggle(false);
  });
  root.querySelector('form').addEventListener('submit', (event) => {
    event.preventDefault();
    const question = input.value.normalize('NFC').trim();
    if (!question) return;
    const matches = answers.filter((answer) => answer.match.test(question));
    selected = matches.find((answer) => answer.link === '#quote') ||
      matches.find((answer) => answer === answers[1] || answer === answers[2]) ||
      matches[0] || fallback;
    input.value = '';
    renderAnswer(true);
  });
  renderLanguage();
})();
