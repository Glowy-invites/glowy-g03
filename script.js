/**
 * ============================================================================
 * WASM (وسم) WEDDING INVITATION CONTROLLER
 * Integrates Stage 1: Pristine Envelope Opening
 * with Stage 2: Full W1 Royal Wedding Interior Experience
 * ============================================================================
 */

window.isEnvelopeOpen = false;

document.addEventListener('DOMContentLoaded', () => {
  const openingStage = document.getElementById('opening-stage');
  const interiorStage = document.getElementById('interior-stage');
  const envelopeContainer = document.getElementById('envelope-container');
  const envelopeVideo = document.getElementById('envelope-video');
  const waxSealHotspot = document.getElementById('wax-seal-hotspot');
  const replayBtn = document.getElementById('replay-btn');

  let isOpening = false;
  let isMuted = false;
  let hasTransitioned = false;

  // Pre-load and pause at frame 0
  if (envelopeVideo) {
    envelopeVideo.load();
    envelopeVideo.currentTime = 0;
    envelopeVideo.pause();
    envelopeVideo.muted = isMuted;

    // Detect end of opening movement (~7.6s - 8s) to transition to interior
    envelopeVideo.addEventListener('timeupdate', () => {
      if (envelopeVideo.currentTime >= 7.6 && !hasTransitioned) {
        transitionToInterior();
      }
    });

    envelopeVideo.addEventListener('ended', () => {
      if (!hasTransitioned) {
        transitionToInterior();
      }
    });
  }

  // Trigger Opening Sequence
  function triggerOpening() {
    if (isOpening) return;
    isOpening = true;

    if (envelopeContainer) {
      envelopeContainer.classList.add('opening-active');
    }

    if (envelopeVideo) {
      envelopeVideo.muted = isMuted;
      const playPromise = envelopeVideo.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn('Audio auto-play policy restriction:', err);
          envelopeVideo.muted = true;
          isMuted = true;
          envelopeVideo.play();
        });
      }
    }
  }

  // Click on Wax Seal Hotspot
  if (waxSealHotspot) {
    waxSealHotspot.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerOpening();
    });
  }

  // Click on Envelope Container
  if (envelopeContainer) {
    envelopeContainer.addEventListener('click', () => {
      triggerOpening();
    });
  }

  // Smooth Transition to Interior
  function transitionToInterior() {
    if (hasTransitioned) return;
    hasTransitioned = true;

    // تم فتح الظرف: تفعيل السكرول وإظهار زر التحكم بالتمرير
    document.body.classList.add('envelope-opened');
    document.documentElement.classList.add('envelope-opened');

    // Hide opening stage
    if (openingStage) {
      openingStage.classList.add('stage-hidden');
    }

    // Reveal W1 interior
    setTimeout(() => {
      if (interiorStage) {
        interiorStage.classList.add('stage-active');
        interiorStage.scrollTop = 0;
        window.isEnvelopeOpen = true;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 350);
  }

  // Replay Opening Action
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      hasTransitioned = false;
      isOpening = false;
      window.isEnvelopeOpen = false;

      // إخفاء السكرول والزر وقفل الصفحة للمرحلة الأولى
      document.body.classList.remove('envelope-opened');
      document.documentElement.classList.remove('envelope-opened');

      // Scroll back to top
      window.scrollTo({ top: 0, behavior: 'instant' });

      // Hide interior
      if (interiorStage) {
        interiorStage.classList.remove('stage-active');
      }

      // Reset video
      if (envelopeVideo) {
        envelopeVideo.pause();
        envelopeVideo.currentTime = 0;
      }

      if (envelopeContainer) {
        envelopeContainer.classList.remove('opening-active');
      }

      // Show opening stage
      setTimeout(() => {
        if (openingStage) {
          openingStage.classList.remove('stage-hidden');
        }
      }, 350);
    });
  }
});
