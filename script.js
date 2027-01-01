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
      ctaMaps: 'Directions on Google Maps',
      ctaCall: 'Call to Reserve · 075-771-7823',

      factHoursLabel: 'Opening Hours',
      factClosedSub: 'Closed Mon, 2nd & 3rd Tue',
      factPaymentLabel: 'Payment',
      factPaymentVal: 'Cash & QR Only',
      factPaymentSub: 'No card payments accepted',
      factAccessLabel: 'Location',
      factAccessVal: 'Higashiyama Sta.',
      factAccessSub: '3 min walk from station',

      statusOpen: 'Open now in Kyoto',
      statusClosedToday: 'Closed today (regular holiday)',
      statusClosedHours: 'Closed now (8:00–19:30 JST)',

      essentialsAria: 'Before you visit',
      noticeCashTitle: 'Cash & QR Only — No Cards',
      noticeCashText: 'Japanese Yen (JPY) cash & QR payments only. No cards.',
      noticeWelcomeTitle: 'Travelers & Photos Welcome',
      noticeWelcomeText: 'Show a hairstyle photo on your phone — we consult with care.',
      noticeEarlyTitle: 'Open Early from 8:00 AM',
      noticeEarlyText: 'Easy morning stop along Sanjo-dori near Heian Shrine.',

      servicesEyebrow: 'Menu & Prices',
      servicesTitle: 'Thoughtful grooming, honest prices',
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

      galleryEyebrow: 'Inside & Outside',
      galleryTitle: 'A glimpse of Bar Ber IWAMURA',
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
      dtShop: 'Shop Name',
      dtHours: 'Hours',
      ddClosed:
        'Closed every Monday, plus the 2nd & 3rd Tuesday of each month. Seasonal holidays (such as New Year) are posted on the front door.',
      dtPayment: 'Payment',
      ddCashBadge: 'Cash & QR Payments Only · No Card Payments',
      ddCashNote: 'Credit and debit cards are not accepted. Please pay with JPY cash or QR payment.',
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
      mapTitle: 'Map showing Bar Ber IWAMURA in Higashiyama, Kyoto',

      footerNavHeading: 'Explore',
      footerInfoHeading: 'Shop Info',
      footerHours: 'Open 8:00 – 19:30 (Closed Mon, 2nd & 3rd Tue)',
      footerTelLabel: 'Reservations:',
      footerCash: 'Payment: Cash & QR Only (No Cards)',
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
      ctaMaps: 'Googleマップで道順を見る',
      ctaCall: 'お電話で予約 · 075-771-7823',

      factHoursLabel: '営業時間',
      factClosedSub: '定休：毎週月曜・第2・第3火曜',
      factPaymentLabel: 'お支払い方法',
      factPaymentVal: '現金・QR決済のみ',
      factPaymentSub: 'カード決済不可',
      factAccessLabel: 'アクセス',
      factAccessVal: '地下鉄「東山駅」すぐ',
      factAccessSub: '地下鉄東西線 徒歩約3分',

      statusOpen: '営業中（京都時間）',
      statusClosedToday: '本日は定休日です',
      statusClosedHours: '営業時間外（8:00〜19:30）',

      essentialsAria: 'ご来店前のご案内',
      noticeCashTitle: '現金・QR決済のみ（カード不可）',
      noticeCashText: '日本円の現金とQR決済に対応。クレジットカード不可。',
      noticeWelcomeTitle: 'スタイル写真のお持ち込み歓迎',
      noticeWelcomeText: 'ご希望の写真をお見せください。丁寧にご相談いたします。',
      noticeEarlyTitle: '朝8:00から営業',
      noticeEarlyText: 'お仕事前や平安神宮・三条通散策の前にも立ち寄りやすい時間です。',

      servicesEyebrow: 'メニュー・料金表',
      servicesTitle: '丁寧な施術を、良心的な料金で',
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

      galleryEyebrow: '店舗・店内ギャラリー',
      galleryTitle: 'バーバー イワムラの雰囲気',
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
      dtShop: '店舗名',
      dtHours: '営業時間',
      ddClosed:
        '定休日：毎週月曜日、第2・第3火曜日（年末年始などの特別休業日は店頭カレンダーにてお知らせいたします）',
      dtPayment: 'お支払い方法',
      ddCashBadge: '現金・QR決済のみ（カード決済不可）',
      ddCashNote: 'クレジットカード・デビットカードはご利用いただけません。現金またはQR決済にてお支払いください。',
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
      mapTitle: '京都・東山 バーバー イワムラの地図',

      footerNavHeading: 'メニュー',
      footerInfoHeading: '店舗案内',
      footerHours: '営業時間 8:00〜19:30（月曜・第2・3火曜定休）',
      footerTelLabel: 'ご予約・TEL：',
      footerCash: 'お支払い：現金・QR決済のみ（カード不可）',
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
  const lightboxClose = document.getElementById('lightbox-close');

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
      if (lightboxClose) lightboxClose.focus();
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

  // Ensure fresh visits always start at the top hero section (unless URL has an explicit section hash)
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  if (!window.location.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  // Defer Google Maps iframe src until the Visit Us section approaches the viewport
  // Prevents the embedded map from stealing focus and auto-scrolling the page on load
  const mapIframe = document.getElementById('shop-map-iframe');
  if (mapIframe && mapIframe.dataset.src) {
    const loadMap = () => {
      if (!mapIframe.src && mapIframe.dataset.src) {
        mapIframe.src = mapIframe.dataset.src;
      }
    };

    if (window.location.hash === '#visit') {
      loadMap();
    } else if ('IntersectionObserver' in window) {
      const mapObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            loadMap();
            mapObserver.disconnect();
          }
        },
        { rootMargin: '200px 0px' }
      );
      mapObserver.observe(mapIframe);
    } else {
      loadMap();
    }

    document.querySelectorAll('a[href="#visit"]').forEach((link) => {
      link.addEventListener('click', loadMap, { once: true });
    });
  }

  // Initialize language & live Kyoto status
  applyLanguage(resolveInitialLang(), false);
  setInterval(updateKyotoOpenStatus, 60000);

  // Scroll-Driven Parallax Fallback for browsers without native view-timeline support
  if (
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const heroMedia = document.querySelector('.hero__media');
    const heroMainImg = document.querySelector('.hero__main-img');
    const heroInset = document.querySelector('.hero__inset');
    const galleryFrames = Array.from(document.querySelectorAll('.gallery-card__media'));
    const activeElements = new Set();
    let rafId = null;

    const clamp01 = (v) => Math.max(0, Math.min(1, v));

    function updateParallax() {
      rafId = null;
      const vh = window.innerHeight || 1;

      if (heroMedia && activeElements.has(heroMedia)) {
        const r = heroMedia.getBoundingClientRect();
        const p = clamp01((vh * 0.15 - r.top) / (r.height + vh * 0.15));
        if (heroMainImg) {
          const yPct = -5 + p * 10;
          heroMainImg.style.transform = `translateY(${yPct.toFixed(2)}%) scale(1.12)`;
        }
        if (heroInset) {
          const yPx = 12 - p * 54;
          heroInset.style.transform = `translateY(${yPx.toFixed(1)}px)`;
        }
      }

      galleryFrames.forEach((frame) => {
        if (!activeElements.has(frame)) return;
        const img = frame.querySelector('.gallery-card__img');
        if (!img) return;
        const r = frame.getBoundingClientRect();
        const p = clamp01((vh - r.top) / (vh + r.height));
        const yPct = -7 + p * 14;
        img.style.transform = `translateY(${yPct.toFixed(2)}%) scale(1.16)`;
      });
    }

    function scheduleUpdate() {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateParallax);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) activeElements.add(entry.target);
          else activeElements.delete(entry.target);
        });

        if (activeElements.size > 0) {
          window.addEventListener('scroll', scheduleUpdate, { passive: true });
          window.addEventListener('resize', scheduleUpdate, { passive: true });
          scheduleUpdate();
        } else {
          window.removeEventListener('scroll', scheduleUpdate);
          window.removeEventListener('resize', scheduleUpdate);
        }
      },
      { threshold: 0 }
    );

    if (heroMedia) observer.observe(heroMedia);
    galleryFrames.forEach((frame) => observer.observe(frame));
  }
})();
