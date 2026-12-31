/**
 * ==========================================================
 * ROYAL DIGITAL WEDDING INVITATION - LOGIC & INTERACTIONS
 * Loads all data dynamically from data.js
 * ==========================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. تهيئة البيانات من data.js
  initWeddingData();

  // 2. تشغيل العداد التنازلي لأيام الفرح
  initCountdown();

  // 3. تشغيل ميزة التمرير التلقائي الذكي للجوال وكافة الأجهزة (Smart Auto-Scroll)
  initAutoScroll();

  // 4. تشغيل تساقط بتلات الورد والبريق الذهبي على كامل الشاشة
  initGlobalPetals();

  // 5. زر حفظ الموعد في التقويم
  initSaveDateButton();

  // 6. تشغيل نموذج تأكيد الحضور (RSVP)
  initRSVPForm();
});

/**
 * دمج وتعبئة البيانات من data.js في جميع عناصر الصفحة
 */
function initWeddingData() {
  if (typeof weddingData === 'undefined') return;

  // الواجهة الأولى (Hero Section)
  const heroTop = document.getElementById('heroTopName');
  const heroSep = document.getElementById('heroSeparator');
  const heroBottom = document.getElementById('heroBottomName');
  const heroDate = document.getElementById('heroDate');
  const heroVideo = document.getElementById('heroVideo');

  if (heroTop) heroTop.textContent = weddingData.couple.heroTopName;
  if (heroSep) heroSep.textContent = weddingData.couple.heroSeparator;
  if (heroBottom) heroBottom.textContent = weddingData.couple.heroBottomName;
  if (heroDate) heroDate.textContent = weddingData.couple.heroDate;
  if (heroVideo && weddingData.media && weddingData.media.heroVideo) {
    heroVideo.src = weddingData.media.heroVideo;
  }

  // السيكشن الثاني (بطاقة الدعوة الملكية)
  const cardFamilyTitle = document.getElementById('cardFamilyTitle');
  const cardBasmalah = document.getElementById('cardBasmalah');
  const cardAyah = document.getElementById('cardAyah');
  const cardSurahInfo = document.getElementById('cardSurahInfo');
  const cardIntroAr = document.getElementById('cardIntroAr');
  const cardBrideMentionAr = document.getElementById('cardBrideMentionAr');
  const cardDateAr = document.getElementById('cardDateAr');
  const cardVenueAr = document.getElementById('cardVenueAr');
  const cardArrivalTimeAr = document.getElementById('cardArrivalTimeAr');

  if (cardFamilyTitle && (weddingData.invitationCard.headingAr || weddingData.couple.headingAr)) {
    cardFamilyTitle.textContent = weddingData.invitationCard.headingAr || weddingData.couple.headingAr;
  }
  // البسملة تُعرض كمخطوطة ذهبية مجسمة فاخرة ومطابقة للأصل
  // if (cardBasmalah) cardBasmalah.textContent = weddingData.invitationCard.basmalah;
  if (cardAyah) {
    if (weddingData.invitationCard.ayahLine1 && weddingData.invitationCard.ayahLine2) {
      cardAyah.innerHTML = `<span class="ayah-line">${weddingData.invitationCard.ayahLine1}</span><span class="ayah-line">${weddingData.invitationCard.ayahLine2}</span>`;
    } else if (weddingData.invitationCard.ayah) {
      cardAyah.textContent = weddingData.invitationCard.ayah;
    }
  }
  if (cardSurahInfo) cardSurahInfo.textContent = weddingData.invitationCard.surahInfo;
  if (cardIntroAr) cardIntroAr.textContent = weddingData.invitationCard.introAr;
  if (cardBrideMentionAr) {
    cardBrideMentionAr.textContent = (weddingData.invitationCard.brideMentionAr || '').replace(/,\s*$/, '');
  }
  if (cardDateAr) cardDateAr.textContent = weddingData.schedule.dateAr;
  if (cardVenueAr) {
    cardVenueAr.innerHTML = `<span class="card-venue-hall-ar">${weddingData.venue.hallNameAr}</span><span class="card-venue-city">${weddingData.venue.cityAr}, ${weddingData.venue.countryAr}</span>`;
  }
  if (cardArrivalTimeAr) cardArrivalTimeAr.textContent = `Arrival ${weddingData.schedule.timeAr}`;

  // النصوص الإنجليزية في البطاقة
  const cardBasmalahEn = document.getElementById('cardBasmalahEn');
  const cardAyahEn = document.getElementById('cardAyahEn');
  const cardSurahInfoEn = document.getElementById('cardSurahInfoEn');
  const cardBodyEn = document.getElementById('cardBodyEn');
  const cardArrivalTimeEn = document.getElementById('cardArrivalTimeEn');

  if (cardBasmalahEn) cardBasmalahEn.textContent = weddingData.invitationCard.basmalahEn;
  if (cardAyahEn) cardAyahEn.textContent = weddingData.invitationCard.ayahEn;
  if (cardSurahInfoEn) cardSurahInfoEn.textContent = weddingData.invitationCard.surahInfoEn;
  if (cardBodyEn) cardBodyEn.textContent = weddingData.invitationCard.bodyEn;
  if (cardArrivalTimeEn) cardArrivalTimeEn.textContent = weddingData.schedule.arrivalTimeEn;

  // قسم التقويم
  const calTitle = document.getElementById('calendarMonthTitle');
  const calSubDate = document.getElementById('calendarSubDateAr');
  if (calTitle && weddingData.schedule.monthEn) calTitle.textContent = weddingData.schedule.monthEn;
  if (calSubDate && weddingData.schedule.dateDisplayShortAr) calSubDate.textContent = weddingData.schedule.dateDisplayShortAr;

  // قسم الفوتر
  const footerFamilyHeader = document.getElementById('footerFamilyHeader');
  const footerCoupleNames = document.getElementById('footerCoupleNames');
  if (footerFamilyHeader && weddingData.couple.headingAr) {
    footerFamilyHeader.textContent = weddingData.couple.headingAr;
  }
  if (footerCoupleNames && weddingData.couple.bride && weddingData.couple.groom) {
    const brideStr = (weddingData.couple.bride.familyAr ? `${weddingData.couple.bride.nameAr} ${weddingData.couple.bride.familyAr}` : weddingData.couple.bride.nameAr).trim();
    const groomStr = (weddingData.couple.groom.familyAr ? `${weddingData.couple.groom.nameAr} ${weddingData.couple.groom.familyAr}` : weddingData.couple.groom.nameAr).trim();
    footerCoupleNames.textContent = `${groomStr} & ${brideStr} • 2027`;
  }

  // رابط الانستقرام للمصمم في الفوتر
  const designerBadge = document.querySelector('.designer-badge');
  if (designerBadge && weddingData.designer && weddingData.designer.instagramUrl) {
    designerBadge.href = weddingData.designer.instagramUrl;
  }
}

/**
 * ==========================================================
 * عداد الأيام التنازلي ليوم الفرح (Wedding Countdown Timer)
 * ==========================================================
 */
function initCountdown() {
  const targetDateStr = weddingData?.schedule?.countdownDate || "2027-09-25T18:00:00-04:00";
  const targetTime = new Date(targetDateStr).getTime();

  const daysEl = document.getElementById('countdownDays');
  const hoursEl = document.getElementById('countdownHours');
  const minsEl = document.getElementById('countdownMinutes');
  const secsEl = document.getElementById('countdownSeconds');
  const highlightTextEl = document.getElementById('countdownDaysHighlightText');
  const titleEl = document.getElementById('countdownTitle');
  const subtitleEl = document.getElementById('countdownSubtitle');

  if (weddingData?.countdown?.titleAr && titleEl) titleEl.textContent = weddingData.countdown.titleAr;
  if (weddingData?.countdown?.subtitleAr && subtitleEl) subtitleEl.textContent = weddingData.countdown.subtitleAr;

  function update() {
    const now = new Date().getTime();
    const distance = targetTime - now;

    if (distance <= 0) {
      if (daysEl) daysEl.textContent = "00";
      if (hoursEl) hoursEl.textContent = "00";
      if (minsEl) minsEl.textContent = "00";
      if (secsEl) secsEl.textContent = "00";
      if (highlightTextEl) {
        highlightTextEl.textContent = weddingData?.countdown?.completedMessage || "May God bless you both and bring you together in goodness";
      }
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');

    if (highlightTextEl) {
      highlightTextEl.textContent = `Only ${days} days and ${hours} hours until our wedding`;
    }
  }

  update();
  setInterval(update, 1000);
}

/**
 * ==========================================================
 * ميزة التمرير التلقائي الذكي لكافة الأجهزة والجوال (Mobile-Ready Auto-Scroll)
 * تتيح التمرير اليدوي بحرية كاملة دون أي ممانعة أو تعليق
 * ==========================================================
 */
function initAutoScroll() {
  const config = weddingData?.autoScroll || {
    enabled: true,
    speed: 0.90,
    startDelay: 2000,
    pauseOnTouchDuration: 3500
  };

  const toggleBtn = document.getElementById('autoScrollToggleBtn');
  const labelEl = document.getElementById('autoScrollLabel');
  const container = document.getElementById('interior-stage');
  const scrollElement = document.scrollingElement || document.documentElement || document.body;

  let isAutoScrolling = config.enabled !== false;
  let isUserInteracting = false;
  let isFormFocused = false;
  let resumeTimeout = null;
  let animationFrameId = null;
  let lastTimestamp = null;
  let envelopeOpenTime = null;

  function isContainerScrolling() {
    return container && container.scrollHeight > container.clientHeight;
  }

  function getScrollTop() {
    if (isContainerScrolling()) {
      return container.scrollTop;
    }
    return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
  }

  function getMaxScroll() {
    if (isContainerScrolling()) {
      return Math.max(0, container.scrollHeight - container.clientHeight);
    }
    return Math.max(0,
      document.body.scrollHeight,
      document.documentElement.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.offsetHeight,
      document.body.clientHeight,
      document.documentElement.clientHeight
    ) - window.innerHeight;
  }

  let currentScrollY = getScrollTop();

  function doScroll(y) {
    if (isContainerScrolling()) {
      container.scrollTop = y;
    } else {
      window.scrollTo(0, y);
    }
  }

  function updateButtonUI() {
    if (!toggleBtn) return;
    if (isAutoScrolling) {
      toggleBtn.classList.add('active');
      if (labelEl) labelEl.textContent = "Pause scrolling";
      document.documentElement.classList.add('autoscrolling');
    } else {
      toggleBtn.classList.remove('active');
      if (labelEl) labelEl.textContent = "Auto-scroll";
      document.documentElement.classList.remove('autoscrolling');
    }
  }

  function step(timestamp) {
    if (!window.isEnvelopeOpen) {
      currentScrollY = 0;
      lastTimestamp = null;
      envelopeOpenTime = null;
      animationFrameId = requestAnimationFrame(step);
      return;
    }

    // إعطاء مهلة لطيفة ثانية واحدة بعد فتح الظرف لتمكين الضيف من رؤية ترويسة الدعوة
    if (!envelopeOpenTime) {
      envelopeOpenTime = timestamp;
      lastTimestamp = timestamp;
      currentScrollY = getScrollTop();
      animationFrameId = requestAnimationFrame(step);
      return;
    }

    if (timestamp - envelopeOpenTime < 1400) {
      lastTimestamp = timestamp;
      currentScrollY = getScrollTop();
      animationFrameId = requestAnimationFrame(step);
      return;
    }

    if (!lastTimestamp) lastTimestamp = timestamp;
    const delta = Math.min((timestamp - lastTimestamp) / 16.666, 2.0);
    lastTimestamp = timestamp;

    if (isAutoScrolling && !isUserInteracting && !isFormFocused) {
      const maxScroll = getMaxScroll();
      const actualY = getScrollTop();

      // مزامنة المتغير التراكمي فقط عند حدوث سحب يدوي يتجاوز 3 بكسل (لتفادي تقريب الأعداد الصحيحة)
      if (Math.abs(actualY - currentScrollY) > 3) {
        currentScrollY = actualY;
      }

      if (currentScrollY < maxScroll - 4) {
        currentScrollY += (config.speed || 0.90) * delta;
        doScroll(currentScrollY);
      } else {
        isAutoScrolling = false;
        updateButtonUI();
      }
    } else {
      currentScrollY = getScrollTop();
    }

    animationFrameId = requestAnimationFrame(step);
  }

  // جدولة استئناف التمرير بعد انتهاء لمس المستخدم للشاشة
  function scheduleResume() {
    if (resumeTimeout) clearTimeout(resumeTimeout);
    resumeTimeout = setTimeout(() => {
      if (isFormFocused) return;
      currentScrollY = getScrollTop();
      isUserInteracting = false;
      lastTimestamp = null;
    }, config.pauseOnTouchDuration || 3500);
  }

  // إيقاف مؤقت فوري وسلس بمجرد لمس المستخدم للشاشة أو التمرير اليدوي
  function pauseAutoScrollTemporarily() {
    currentScrollY = getScrollTop();
    isUserInteracting = true;
    if (resumeTimeout) clearTimeout(resumeTimeout);
  }

  // أحداث اللمس والمؤشر: إيقاف التمرير التلقائي فور لمس الشاشة لمنح المستخدم حرية تامة
  function onTouchStart(e) {
    if (toggleBtn && (toggleBtn === e.target || toggleBtn.contains(e.target))) {
      return;
    }
    pauseAutoScrollTemporarily();
  }

  function onTouchMove(e) {
    if (toggleBtn && (toggleBtn === e.target || toggleBtn.contains(e.target))) {
      return;
    }
    pauseAutoScrollTemporarily();
  }

  function onTouchEnd() {
    scheduleResume();
  }

  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });

  window.addEventListener('wheel', () => {
    pauseAutoScrollTemporarily();
    scheduleResume();
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', 'Home', 'End'].includes(e.code)) {
      pauseAutoScrollTemporarily();
      scheduleResume();
    }
  }, { passive: true });

  // منع التمرير التلقائي نهائياً أثناء كتابة الضيف في حقول تأكيد الحضور
  document.addEventListener('focusin', (e) => {
    if (e.target && (e.target.matches('input, textarea, select') || e.target.closest('#rsvpForm'))) {
      isFormFocused = true;
      isUserInteracting = true;
      if (resumeTimeout) clearTimeout(resumeTimeout);
    }
  });

  document.addEventListener('focusout', (e) => {
    if (e.target && (e.target.matches('input, textarea, select') || e.target.closest('#rsvpForm'))) {
      isFormFocused = false;
      scheduleResume();
    }
  });

  // التبديل اليدوي بالضغط على الزر (حدث click فقط لمنع التكرار المزدوج على الجوال)
  if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      isAutoScrolling = !isAutoScrolling;
      isUserInteracting = false;
      if (resumeTimeout) {
        clearTimeout(resumeTimeout);
        resumeTimeout = null;
      }

      currentScrollY = getScrollTop();
      lastTimestamp = null;
      updateButtonUI();
    });
  }

  // بدء التمرير التلقائي
  updateButtonUI();
  animationFrameId = requestAnimationFrame(step);
}

/**
 * تساقط بتلات الورد والبريق الذهبي الناعم عبر كامل الشاشة
 */
function initGlobalPetals() {
  const canvas = document.getElementById('globalPetalsCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const petals = [];
  const petalCount = 18;

  for (let i = 0; i < petalCount; i++) {
    petals.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 9 + 6,
      speedY: Math.random() * 0.7 + 0.3,
      speedX: Math.random() * 0.4 - 0.2,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 1.2,
      opacity: Math.random() * 0.45 + 0.25,
      color: Math.random() > 0.4 ? '#d8b990' : '#c99e74'
    });
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    petals.forEach((p) => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotSpeed;

      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -20) p.x = canvas.width + 20;
      if (p.x > canvas.width + 20) p.x = -20;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;

      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.ellipse(0, 0, p.size * 0.7, p.size * 0.38, Math.PI / 4, 0, 2 * Math.PI);
      ctx.fill();

      ctx.restore();
    });

    requestAnimationFrame(render);
  }

  render();
}

/**
 * زر حفظ التاريخ في التقويم (ملف iCal قياسي يعمل على كافة أجهزة الهواتف والكمبيوتر)
 */
function initSaveDateButton() {
  const saveDateBtn = document.getElementById('saveDateBtn');
  if (!saveDateBtn) return;

  saveDateBtn.addEventListener('click', (e) => {
    e.preventDefault();
    downloadICalFile();
  });
}

function downloadICalFile() {
  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Royal Wedding//Invitation//AR
BEGIN:VEVENT
UID:wedding-andrew-daisy-2027@wedding.com
DTSTAMP:20261223T120000Z
DTSTART:20270925T220000Z
DTEND:20270926T020000Z
SUMMARY:Andrew Clark & Daisy Davis’s Wedding
DESCRIPTION:The Clark Wedding — Join us for Andrew Clark and Daisy Davis’s wedding
LOCATION:Brooklyn Botanic Garden, Brooklyn, NY
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', 'wedding-invitation-09-25-2027.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  showToast('Wedding date saved to your calendar');
}

/**
 * نموذج تأكيد الحضور (RSVP)
 */
function initRSVPForm() {
  const form = document.getElementById('rsvpForm');
  if (!form) return;

  const guestNameInput = document.getElementById('guestName');
  const nameError = document.getElementById('nameError');
  const attendYesBtn = document.getElementById('attendYesBtn');
  const attendNoBtn = document.getElementById('attendNoBtn');
  const attendanceChoice = document.getElementById('attendanceChoice');
  const attendanceError = document.getElementById('attendanceError');
  const guestCountField = document.getElementById('guestCountField');
  const guestCountInput = document.getElementById('guestCount');
  const stepperMinusBtn = document.getElementById('stepperMinusBtn');
  const stepperPlusBtn = document.getElementById('stepperPlusBtn');
  const stepperValue = document.getElementById('stepperValue');
  const guestNote = document.getElementById('guestNote');
  const rsvpSubmitBtn = document.getElementById('rsvpSubmitBtn');
  const rsvpSuccessMessage = document.getElementById('rsvpSuccessMessage');

  // إزالة رسائل الخطأ عند الكتابة في حقل الاسم
  if (guestNameInput) {
    guestNameInput.addEventListener('input', () => {
      guestNameInput.classList.remove('input-error');
      if (nameError) nameError.classList.remove('visible');
    });
  }

  // خيارات الحضور (Pill Buttons)
  function setAttendance(choice) {
    if (attendanceChoice) attendanceChoice.value = choice;
    if (attendanceError) attendanceError.classList.remove('visible');

    if (choice === 'yes') {
      if (attendYesBtn) attendYesBtn.classList.add('active');
      if (attendNoBtn) attendNoBtn.classList.remove('active');
      if (guestCountField) guestCountField.style.display = 'block';
    } else if (choice === 'no') {
      if (attendNoBtn) attendNoBtn.classList.add('active');
      if (attendYesBtn) attendYesBtn.classList.remove('active');
      if (guestCountField) guestCountField.style.display = 'none';
    }
  }

  if (attendYesBtn) {
    attendYesBtn.addEventListener('click', () => setAttendance('yes'));
  }
  if (attendNoBtn) {
    attendNoBtn.addEventListener('click', () => setAttendance('no'));
  }

  // عداد الضيوف Stepper (min 1, max 10)
  let currentGuestCount = 1;
  function updateStepper(newCount) {
    currentGuestCount = Math.min(10, Math.max(1, newCount));
    if (guestCountInput) guestCountInput.value = currentGuestCount;
    if (stepperValue) stepperValue.textContent = currentGuestCount;
    if (stepperMinusBtn) stepperMinusBtn.disabled = currentGuestCount <= 1;
    if (stepperPlusBtn) stepperPlusBtn.disabled = currentGuestCount >= 10;
  }

  if (stepperMinusBtn) {
    stepperMinusBtn.addEventListener('click', () => {
      updateStepper(currentGuestCount - 1);
    });
  }
  if (stepperPlusBtn) {
    stepperPlusBtn.addEventListener('click', () => {
      updateStepper(currentGuestCount + 1);
    });
  }
  updateStepper(1);

  // إرسال النموذج والتحقق من صحة المدخلات
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = guestNameInput ? guestNameInput.value.trim() : '';
    const attendance = attendanceChoice ? attendanceChoice.value.trim() : '';
    const note = guestNote ? guestNote.value.trim() : '';

    let hasError = false;

    // التحقق من الاسم
    if (!name) {
      if (guestNameInput) guestNameInput.classList.add('input-error');
      if (nameError) nameError.classList.add('visible');
      hasError = true;
    }

    // التحقق من خيار الحضور
    if (!attendance) {
      if (attendanceError) attendanceError.classList.add('visible');
      hasError = true;
    }

    if (hasError) {
      if (!name && guestNameInput) {
        guestNameInput.focus();
      }
      return;
    }

    const guests = attendance === 'yes' ? (parseInt(guestCountInput?.value, 10) || 1) : 0;

    // حفظ في LocalStorage بالصيغة المطلوبة مع الحقول الجديدة
    const rsvpPayload = {
      name,
      attending: attendance, // "yes" | "no"
      guests,                // Guests (1-10) or 0
      note,
      date: new Date().toISOString()
    };

    const rsvpList = JSON.parse(localStorage.getItem('wedding_rsvp_list') || '[]');
    rsvpList.push(rsvpPayload);
    localStorage.setItem('wedding_rsvp_list', JSON.stringify(rsvpList));

    // تعطيل الإرسال المتكرر وتثبيت النموذج
    if (rsvpSubmitBtn) {
      rsvpSubmitBtn.disabled = true;
      rsvpSubmitBtn.style.pointerEvents = 'none';
      rsvpSubmitBtn.textContent = 'Your RSVP has been sent ✓';
    }
    if (guestNameInput) guestNameInput.disabled = true;
    if (attendYesBtn) attendYesBtn.disabled = true;
    if (attendNoBtn) attendNoBtn.disabled = true;
    if (stepperMinusBtn) stepperMinusBtn.disabled = true;
    if (stepperPlusBtn) stepperPlusBtn.disabled = true;
    if (guestNote) guestNote.disabled = true;

    // إظهار الرسالة الذهبية الناعمة
    if (rsvpSuccessMessage) {
      rsvpSuccessMessage.style.display = 'block';
      rsvpSuccessMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}

function showToast(message) {
  const toast = document.getElementById('toastAlert');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}
