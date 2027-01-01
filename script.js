/* ==========================================================================
   Bar Ber IWAMURA — Interactive Bilingual Controller & Native Dialogs
   ========================================================================== */

(() => {
  'use strict';

  const translations = {
    en: {
      pageTitle: 'Bar Ber IWAMURA | Kyoto Higashiyama Barbershop — バーバー イワムラ',
      skipToMain: 'Skip to main content',
      brandSub: 'KYOTO HIGASHIYAMA · バーバー イワムラ',
      navLabel: 'Primary navigation',
      langGroupLabel: 'Language selection',
      navServices: 'Services',
      navGallery: 'Gallery',
      navVisit: 'Visit & Hours',

      heroEyebrow: 'Kyoto · Higashiyama · Sanjo-dori',
      heroTitle: 'Timeless Kyoto barbering, crafted with quiet care.',
      heroLead:
        'Just three minutes from Higashiyama Station, Bar Ber IWAMURA is a multi-generational family barbershop known for attentive cuts, classic hot-towel shaves, and warm neighborhood hospitality — welcoming locals and Kyoto visitors alike.',
      ctaMaps: 'Directions on Google Maps',
      ctaCall: 'Call to Reserve · 075-771-7823',

      factHoursLabel: 'Opening Hours',
      factClosedSub: 'Closed Mon, 2nd & 3rd Tue',
      factPaymentLabel: 'Payment',
      factPaymentVal: 'Cash Only (JPY)',
      factPaymentSub: 'No credit cards accepted',
      factAccessLabel: 'Location',
      factAccessVal: 'Higashiyama Sta.',
      factAccessSub: '3 min walk · 2 parking spaces',
      heroBadgeNote: 'Beloved Higashiyama local shop',

      statusOpen: 'Open now in Kyoto',
      statusClosedToday: 'Closed today (regular holiday)',
      statusClosedHours: 'Closed now (8:00–19:30 JST)',

      essentialsAria: 'Before you visit',
      noticeCashTitle: 'Cash Only — No Cards',
      noticeCashText: 'Japanese Yen (JPY) cash only. Nearby ATMs on Sanjo-dori.',
      noticeWelcomeTitle: 'Travelers & Photos Welcome',
      noticeWelcomeText: 'Show a hairstyle photo on your phone — we consult with care.',
      noticeEarlyTitle: 'Open Early from 8:00 AM',
      noticeEarlyText: 'Easy morning stop near Heian Shrine. 2 free parking spaces.',

      servicesEyebrow: 'Menu & Prices',
      servicesTitle: 'Thoughtful grooming, honest prices',
      servicesDesc: 'Select a category below to browse our full menu. All prices are in Japanese Yen (cash only).',
      menuTablistAria: 'Service categories',
      tabAdults: 'Adults',
      tabStudents: 'Students & Kids',
      tabBuzz: 'Buzz Cuts',
      tabOther: 'Shave, Shampoo & Color',

      mAdultCut: 'Haircut',
      mAdultCutDesc: 'Precision scissor cut and tailored finishing.',
      mAdultCutShampoo: 'Cut + Shampoo',
      mAdultCutShampooDesc: 'Haircut followed by a refreshing shampoo and blow-dry.',
      mAdultCutShave: 'Cut + Shave',
      mAdultCutShaveDesc: 'Haircut paired with a classic warm-towel facial shave.',
      tagFullCourse: 'Full Course',
      mAdultFull: 'Cut + Shave + Shampoo',
      mAdultFullDesc: 'The complete traditional Japanese tokoya experience from cut to steamed towel shave and wash.',

      grpUniversity: 'University / College Students',
      grpHighSchool: 'High School Students',
      grpJuniorHigh: 'Junior High School',
      grpElementary: 'Elementary School & Younger',
      grpInfants: 'Infants & Toddlers',
      lblCut: 'Haircut',
      lblCutShampoo: 'Cut + Shampoo',
      lblCutShave: 'Cut + Shave',
      lblCutShaveShampoo: 'Cut + Shave + Shampoo',

      grpBuzzAdult: 'Adults & University Students',
      grpBuzzHigh: 'High School Students',
      grpBuzzJunior: 'Junior High School',
      grpBuzzElem: 'Elementary School & Younger',
      lblBuzz: 'Buzz Cut',
      lblBuzzShampoo: 'Buzz Cut + Shampoo',
      lblBuzzShave: 'Buzz Cut + Shave',
      lblBuzzFull: 'Buzz Cut + Shave + Shampoo',

      grpShaving: 'Shaving',
      lblShaveOnly: 'Shave',
      lblLadiesShave: "Ladies' Shaving (with Facial Massage)",
      tagLadiesSeat: "Ladies' Seat",
      grpShampoo: 'Shampoo & Styling',
      lblShampooDry: 'Shampoo & Blow-Dry',
      lblShampooSet: 'Shampoo & Styling',
      grpColorPerm: 'Color & Perm',
      lblHairColor: 'Hair Color',
      lblBokashiColor: 'Gray Blending (Bokashi Color)',
      lblPerm: 'Perm',

      phraseTitle: 'Helpful Japanese Phrases to Show Your Barber',
      phraseSub: 'Tap any request below to display it clearly in Japanese on your phone screen.',
      p1Summary: "I'd like a haircut and shampoo, please.",
      p1Note: 'Great standard request if you want a haircut and wash without a full face shave.',
      p2Summary: 'Full course (haircut, shampoo & hot-towel shave), please.',
      p2Note: 'The classic Japanese barbershop full service — deeply relaxing.',
      p3Summary: 'Could you cut it like this photo?',
      p3Note: 'The easiest way to communicate your preferred length and silhouette.',
      p4Summary: 'Short on the sides and back, leave a little length on top.',
      p4Note: 'Useful for clean fades, tapers, and classic short cuts.',

      galleryEyebrow: 'Inside & Outside',
      galleryTitle: 'A glimpse of Bar Ber IWAMURA',
      galleryDesc:
        'Spot our green-and-red barber pole along Sanjo-dori and step inside our bright, calm Higashiyama shop. Select any photo to view it larger.',
      zoomLabel: 'View',
      cap0: 'Full view of our two-story Higashiyama storefront',
      cap1: 'Stone pillar plaque & welcoming glass entrance',
      cap2: 'Spotless styling stations & classic navy barber chairs',
      cap3: 'Cozy terracotta waiting lounge & reading corner',

      altStreetSign: 'Signature red, white, and green barber pole and Bar Ber IWAMURA sign along Sanjo-dori',
      altInteriorChairs: 'Clean, bright interior of Bar Ber IWAMURA with navy barber chairs, light wood stations, and warm lighting',
      altWaitingLounge: 'Warm terracotta leather waiting sofa, wooden coat stand, greenery, and reading corner inside Bar Ber IWAMURA',
      altEntrancePlaque: 'Stone entrance pillar with the Bar Ber IWAMURA plaque and glass doorway with warm OPEN sign',
      altFacadeVertical: 'Exterior facade of Bar Ber IWAMURA in Higashiyama, Kyoto, with warm stucco walls and raised metal lettering',

      visitEyebrow: 'Visit Us',
      visitTitle: 'Hours, payment & directions',
      visitDesc:
        'Conveniently located along Sanjo-dori in Higashiyama — a relaxed stroll from Higashiyama Station, Furukawacho Shopping Street, and the Okazaki cultural district.',
      dtShop: 'Shop Name',
      dtHours: 'Hours',
      ddClosed:
        'Closed every Monday, plus the 2nd & 3rd Tuesday of each month. Seasonal holidays (such as New Year) are posted on the front door.',
      dtPayment: 'Payment',
      ddCashBadge: 'Cash Only (Japanese Yen) · No Credit Cards',
      ddCashNote: 'Credit cards, debit cards, and IC/QR payments are not accepted. Please bring JPY cash.',
      dtPhone: 'Reservations & Phone',
      ddPhoneNote: 'Call to book a reservation, check availability, or confirm holiday hours.',
      dtAddress: 'Address',
      ddAddressMain: '134 Nishimachi, Sanjo-dori Shirakawabashi Higashi-iru 2-chome, Higashiyama-ku, Kyoto 605-0037',
      copyAddress: 'Copy Japanese Address',
      copiedAddress: 'Address Copied!',
      openMapsSmall: 'Open in Google Maps',
      dtAccess: 'Access',
      acc1: '<strong>3 min walk</strong> from Higashiyama Station (Kyoto Subway Tozai Line)',
      acc2: '<strong>7 min walk</strong> from Higashiyama Niomon bus stop (Kyoto City Bus)',
      acc3: '<strong>10 min walk</strong> from Sanjo Station (Keihan Main Line)',
      dtParking: 'Parking',
      ddParking: '2 free spaces available next to the shop.',
      mapTitle: 'Map showing Bar Ber IWAMURA in Higashiyama, Kyoto',

      footerDesc:
        'A welcoming multi-generational barbershop along Sanjo-dori in Kyoto Higashiyama. Look for our red, white, and green barber pole.',
      footerNavHeading: 'Explore',
      footerInfoHeading: 'Shop Info',
      footerHours: 'Open 8:00 – 19:30 (Closed Mon, 2nd & 3rd Tue)',
      footerTelLabel: 'Reservations:',
      footerCash: 'Payment: Cash Only (JPY)',
      footerNote: 'Sanjo-dori, Higashiyama-ku, Kyoto',

      lightboxTitle: 'Shop Photo',
      closeBtn: 'Close',
      prevBtn: 'Prev',
      nextBtn: 'Next',
      mobileDockAria: 'Quick actions',
      dockMaps: 'Maps',
      dockCall: 'Call to Reserve'
    },

    ja: {
      pageTitle: 'バーバー イワムラ（Bar Ber IWAMURA）｜京都・東山 三条通の理容室',
      skipToMain: 'メインコンテンツへ移動',
      brandSub: '京都・東山｜バーバー イワムラ',
      navLabel: 'メインナビゲーション',
      langGroupLabel: '言語の切り替え',
      navServices: 'メニュー',
      navGallery: '店内写真',
      navVisit: 'アクセス・営業時間',

      heroEyebrow: '京都・東山・三条通',
      heroTitle: '東山の街角で、親切・丁寧な理容を代々。',
      heroLead:
        '地下鉄東山駅から徒歩約3分。赤・白・緑のサインポールが目印の「バーバー イワムラ」は、ご家族で営む地域密着の理容室です。丁寧なカットやお顔剃り、女性専用席でのレディースシェービングまで、地元の皆さまも京都観光の方も温かくお迎えいたします。',
      ctaMaps: 'Googleマップで道順を見る',
      ctaCall: 'お電話で予約 · 075-771-7823',

      factHoursLabel: '営業時間',
      factClosedSub: '定休：毎週月曜・第2・第3火曜',
      factPaymentLabel: 'お支払い方法',
      factPaymentVal: '現金のみ',
      factPaymentSub: 'カード・電子マネー不可',
      factAccessLabel: 'アクセス',
      factAccessVal: '地下鉄「東山駅」すぐ',
      factAccessSub: '徒歩約3分・駐車場2台あり',
      heroBadgeNote: '東山で親しまれる街の床屋さん',

      statusOpen: '営業中（京都時間）',
      statusClosedToday: '本日は定休日です',
      statusClosedHours: '営業時間外（8:00〜19:30）',

      essentialsAria: 'ご来店前のご案内',
      noticeCashTitle: 'お支払いは現金のみです',
      noticeCashText: '日本円の現金のみ対応（カード・電子マネー不可）。',
      noticeWelcomeTitle: 'スタイル写真のお持ち込み歓迎',
      noticeWelcomeText: 'ご希望の写真をお見せください。丁寧にご相談いたします。',
      noticeEarlyTitle: '朝8:00から営業・駐車場あり',
      noticeEarlyText: 'お出かけ前にも便利。店舗横に駐車場2台分あります。',

      servicesEyebrow: 'メニュー・料金表',
      servicesTitle: '丁寧な施術を、良心的な料金で',
      servicesDesc: 'カテゴリを選んで料金をご覧いただけます。お支払いは日本円の現金のみとなります。',
      menuTablistAria: 'メニューカテゴリ',
      tabAdults: '一般カット',
      tabStudents: '学生・お子様',
      tabBuzz: '丸刈り',
      tabOther: '顔剃り・カラー・その他',

      mAdultCut: 'カット',
      mAdultCutDesc: '髪質や骨格に合わせた丁寧なカットと仕上げ。',
      mAdultCutShampoo: 'カット＋シャンプー',
      mAdultCutShampooDesc: 'カット後にすっきり爽快なシャンプーとブロー。',
      mAdultCutShave: 'カット＋シェービング',
      mAdultCutShaveDesc: 'カットに心地よいお顔剃りを組み合わせたコース。',
      tagFullCourse: '定番フルコース',
      mAdultFull: 'カット＋シェービング＋シャンプー',
      mAdultFullDesc: 'カット・蒸しタオルでのお顔剃り・シャンプーまで揃う理容室ならではの総合コース。',

      grpUniversity: '学生（大学・専門など）',
      grpHighSchool: '高校',
      grpJuniorHigh: '中学',
      grpElementary: '小学生以下',
      grpInfants: '乳児',
      lblCut: 'カット',
      lblCutShampoo: 'カット＋シャンプー',
      lblCutShave: 'カット＋シェービング',
      lblCutShaveShampoo: 'カット＋シェービング＋シャンプー',

      grpBuzzAdult: '丸刈り 一般・学生',
      grpBuzzHigh: '丸刈り 高校',
      grpBuzzJunior: '丸刈り 中学',
      grpBuzzElem: '丸刈り 小学生以下',
      lblBuzz: '丸刈',
      lblBuzzShampoo: '丸刈＋シャンプー',
      lblBuzzShave: '丸刈＋シェービング',
      lblBuzzFull: '丸刈＋シェービング＋シャンプー',

      grpShaving: 'シェービング',
      lblShaveOnly: 'シェービング',
      lblLadiesShave: 'レディースシェービング（マッサージ付）',
      tagLadiesSeat: '女性専用席あり',
      grpShampoo: 'シャンプー',
      lblShampooDry: 'シャンプードライ',
      lblShampooSet: 'シャンプーセット',
      grpColorPerm: 'カラー・パーマ',
      lblHairColor: 'ヘアカラー',
      lblBokashiColor: 'ぼかしカラー',
      lblPerm: 'パーマ',

      phraseTitle: '海外のお客様向け・オーダーフレーズ集',
      phraseSub: '海外からのお客様がスタッフへ希望を伝えやすい日英フレーズです。タップして開けます。',
      p1Summary: 'カットとシャンプーをお願いします（Haircut & Shampoo）',
      p1Note: 'お顔剃りなしのシンプルなカット＋シャンプーをご希望の時に。',
      p2Summary: 'カット・シャンプー・お顔剃りのフルコースをお願いします',
      p2Note: '日本の床屋さんならではの蒸しタオルお顔剃り付きコースです。',
      p3Summary: 'この写真のような感じでお願いします',
      p3Note: 'スマホの写真を見せながら、長さや雰囲気を伝える際に便利です。',
      p4Summary: '横と後ろは短め、トップは少し長さを残してください',
      p4Note: 'すっきり短めのスタイルやフェードをご希望の時に。',

      galleryEyebrow: '店舗・店内ギャラリー',
      galleryTitle: 'バーバー イワムラの雰囲気',
      galleryDesc:
        '三条通の緑が入ったサインポールから、清潔感あふれる店内まで。写真をクリックすると大きくご覧いただけます。',
      zoomLabel: '拡大',
      cap0: '東山・三条通に佇む二階建ての店舗外観',
      cap1: '石積みの柱に掲げた看板と明るい入口',
      cap2: '明るく清潔な施術スペースとクラシックな理容椅子',
      cap3: '温かみのあるテラコッタ色の待合ソファ',

      altStreetSign: '三条通沿いの赤・白・緑のサインポールとBar Ber IWAMURAの看板',
      altInteriorChairs: '明るく清潔なバーバー イワムラの店内と理容椅子',
      altWaitingLounge: 'テラコッタ色の待合ソファとコート掛けのある待合スペース',
      altEntrancePlaque: '石造りの柱に掲げられたBar Ber IWAMURAのプレートとOPEN札のある入口ドア',
      altFacadeVertical: '京都・東山にあるバーバー イワムラの建物全景',

      visitEyebrow: '店舗情報・アクセス',
      visitTitle: '営業時間・お支払い・地図',
      visitDesc:
        '地下鉄東山駅から徒歩約3分。三条通沿い、古川町商店街や平安神宮・岡崎エリアからもすぐの便利な立地です。',
      dtShop: '店舗名',
      dtHours: '営業時間',
      ddClosed:
        '定休日：毎週月曜日、第2・第3火曜日（年末年始などの特別休業日は店頭カレンダーにてお知らせいたします）',
      dtPayment: 'お支払い方法',
      ddCashBadge: '現金のみ（クレジットカード・電子マネー不可）',
      ddCashNote: '恐れ入りますが、お支払いは日本円の現金にてお願いいたします。',
      dtPhone: 'ご予約・お電話',
      ddPhoneNote: 'ご予約・空き状況の確認はお電話にて承っております。',
      dtAddress: '住所',
      ddAddressMain: '〒605-0037 京都府京都市東山区三条通白川橋東入二丁目西町134',
      copyAddress: '住所をコピーする',
      copiedAddress: 'コピーしました',
      openMapsSmall: 'Googleマップで開く',
      dtAccess: 'アクセス',
      acc1: '京都市営地下鉄東西線「東山駅」より<strong>徒歩約3分</strong>',
      acc2: '京都市営バス「東山仁王門」バス停より<strong>徒歩約7分</strong>',
      acc3: '京阪本線「三条駅」より<strong>徒歩約10分</strong>',
      dtParking: '駐車場',
      ddParking: 'あり（店舗横に2台分）',
      mapTitle: '京都・東山 バーバー イワムラの地図',

      footerDesc:
        '京都・東山 三条通で代々親しまれる理容室「バーバー イワムラ」。赤・白・緑のサインポールが目印です。',
      footerNavHeading: 'メニュー',
      footerInfoHeading: '店舗案内',
      footerHours: '営業時間 8:00〜19:30（月曜・第2・3火曜定休）',
      footerTelLabel: 'ご予約・TEL：',
      footerCash: 'お支払い：現金のみ',
      footerNote: '京都府京都市東山区三条通',

      lightboxTitle: '店内・外観写真',
      closeBtn: '閉じる',
      prevBtn: '前へ',
      nextBtn: '次へ',
      mobileDockAria: 'クイック操作',
      dockMaps: '地図',
      dockCall: '電話で予約'
    }
  };

  const galleryItems = [
    { src: './images/facade-final.jpg', capKey: 'cap0', altKey: 'altFacadeVertical' },
    { src: './images/entrance-final.jpg', capKey: 'cap1', altKey: 'altEntrancePlaque' },
    { src: './images/interior-final.jpg', capKey: 'cap2', altKey: 'altInteriorChairs' },
    { src: './images/lounge-final.jpg', capKey: 'cap3', altKey: 'altWaitingLounge' }
  ];

  let currentLang = 'en';
  let currentGalleryIndex = 0;

  // Detect initial language from URL query (?lang=ja|en), localStorage, or browser
  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'ja' || urlLang === 'en') return urlLang;

    try {
      const saved = localStorage.getItem('iwamura_lang');
      if (saved === 'ja' || saved === 'en') return saved;
    } catch (_) {
      // Ignore storage restrictions
    }

    const browserLang = (navigator.language || '').toLowerCase();
    return browserLang.startsWith('ja') ? 'ja' : 'en';
  }

  // Compute live Kyoto JST shop status (8:00-19:30, closed Mon & 2nd/3rd Tue)
  function updateKyotoOpenStatus() {
    const pill = document.getElementById('open-status-pill');
    const textEl = document.getElementById('open-status-text');
    if (!pill || !textEl) return;

    const dict = translations[currentLang];
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Tokyo',
      weekday: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false
    }).formatToParts(now);

    const getPart = (type) => parts.find((p) => p.type === type)?.value || '';
    const weekday = getPart('weekday'); // Mon, Tue, ...
    const dayOfMonth = parseInt(getPart('day'), 10);
    const hour = parseInt(getPart('hour'), 10);
    const minute = parseInt(getPart('minute'), 10);

    const nthOccurrence = Math.ceil(dayOfMonth / 7);
    const isRegularHoliday =
      weekday === 'Mon' || (weekday === 'Tue' && (nthOccurrence === 2 || nthOccurrence === 3));

    const totalMinutes = hour * 60 + minute;
    const isWithinHours = totalMinutes >= 8 * 60 && totalMinutes < 19 * 60 + 30;

    if (!isRegularHoliday && isWithinHours) {
      pill.className = 'status-pill status-pill--open';
      textEl.textContent = dict.statusOpen;
    } else if (isRegularHoliday) {
      pill.className = 'status-pill status-pill--closed';
      textEl.textContent = dict.statusClosedToday;
    } else {
      pill.className = 'status-pill status-pill--closed';
      textEl.textContent = dict.statusClosedHours;
    }
  }

  function applyLanguage(lang, persist = true) {
    currentLang = lang === 'ja' ? 'ja' : 'en';
    const dict = translations[currentLang];

    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) {
        el.setAttribute('alt', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key] !== undefined) {
        el.setAttribute('title', dict[key]);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isSelected = btn.getAttribute('data-lang-btn') === currentLang;
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    updateKyotoOpenStatus();
    renderLightboxItem();

    if (persist) {
      try {
        localStorage.setItem('iwamura_lang', currentLang);
      } catch (_) {
        // Ignore storage restrictions
      }
    }
  }

  // Language switcher listeners
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang-btn'));
    });
  });

  // Accessible Tabbed Menu Controller (click + keyboard Arrow/Home/End)
  const menuTablist = document.querySelector('#menu-tabs [role="tablist"]');
  if (menuTablist) {
    const tabs = Array.from(menuTablist.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

    function activateTab(index, moveFocus = false) {
      tabs.forEach((tab, i) => {
        const isActive = i === index;
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
        if (panels[i]) {
          panels[i].hidden = !isActive;
        }
      });
      if (moveFocus && tabs[index]) {
        tabs[index].focus();
        tabs[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(index, false));
      tab.addEventListener('keydown', (e) => {
        let nextIndex = null;
        if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          e.preventDefault();
          activateTab(nextIndex, true);
        }
      });
    });
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // Copy Japanese address button
  const copyBtn = document.getElementById('copy-address-btn');
  if (copyBtn) {
    const jpAddress = '〒605-0037 京都府京都市東山区三条通白川橋東入二丁目西町134 バーバー イワムラ';
    let copyTimer = null;

    copyBtn.addEventListener('click', async () => {
      const labelSpan = copyBtn.querySelector('span');
      try {
        await navigator.clipboard.writeText(jpAddress);
      } catch (_) {
        const temp = document.createElement('textarea');
        temp.value = jpAddress;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }

      if (labelSpan) {
        labelSpan.textContent = translations[currentLang].copiedAddress;
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          labelSpan.textContent = translations[currentLang].copyAddress;
        }, 2200);
      }
    });
  }

  // Photo Gallery Lightbox (Native <dialog>)
  const lightboxDialog = document.getElementById('lightbox-dialog');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  function renderLightboxItem() {
    if (!lightboxImg || !lightboxCaption) return;
    const item = galleryItems[currentGalleryIndex];
    const dict = translations[currentLang];
    lightboxImg.src = item.src;
    lightboxImg.alt = dict[item.altKey] || '';
    lightboxCaption.textContent = `${currentGalleryIndex + 1} / ${galleryItems.length} — ${dict[item.capKey] || ''}`;
  }

  function openLightbox(index) {
    currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    renderLightboxItem();
    if (lightboxDialog && !lightboxDialog.open) {
      lightboxDialog.showModal();
    }
  }

  document.querySelectorAll('[data-gallery-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-gallery-index'), 10);
      openLightbox(Number.isNaN(idx) ? 0 : idx);
    });
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
      renderLightboxItem();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
      renderLightboxItem();
    });
  }

  if (lightboxDialog) {
    lightboxDialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
        renderLightboxItem();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
        renderLightboxItem();
      }
    });
    lightboxDialog.addEventListener('close', () => {
      lightboxDialog.returnValue = '';
    });
  }

  // Fallback for <dialog closedby="any"> on browsers without native support (e.g. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) {
          dialog.close();
        }
      });
    }
  }

  // Current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Initialize language & live Kyoto status
  applyLanguage(resolveInitialLang(), false);
  setInterval(updateKyotoOpenStatus, 60000);
})();
