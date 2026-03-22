// carousel.js — responsive carousel: desktop 2+peek, tablet 1+peek, mobile 1 full

function initCarousel(config, totalItems) {

  const track = document.getElementById('carousel-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const wrapper = track ? track.parentElement : null;

  if (!track || !prevBtn || !nextBtn || !wrapper) return;

  let currentIndex = 0;
  let touchStartX = 0;

  // ─── Container left offset — aligns card 1 with title text ───────────────
  function getContainerLeft() {
    const el = document.querySelector('.container');
    if (!el) return 24;
    return el.getBoundingClientRect().left;
  }

  function applyWrapperPadding() {
    wrapper.style.paddingLeft = getContainerLeft() + 'px';
  }

  // ─── Breakpoint helpers ───────────────────────────────────────────────────
  function isMobile() { return window.innerWidth <= 640; }
  function isTablet() { return window.innerWidth > 640 && window.innerWidth <= 1024; }
  function isDesktop() { return window.innerWidth > 1024; }

  // ─── Full cards visible (not counting peek) ─────────────────────────────── 
  function getFullCardsInView() {
    if (isDesktop()) return 2;
    return 1; // tablet + mobile
  }

  // ─── Peek fraction ──────────────────────────────────────────────────────── 
  function getPeekFraction() {
    if (isMobile()) return 0;
    return 0.5;
  }

  // ─── Gap between cards ────────────────────────────────────────────────────
  function getGap() {
    if (isMobile()) return 12;  // --space-3
    if (isTablet()) return 16;  // --space-4
    return 24;                  // --space-6
  }

  // ─── Max scrollable index ─────────────────────────────────────────────────
  function getMaxIndex() {
    return Math.max(0, totalItems - getFullCardsInView());
  }

  // ─── Card width ─────────────────────────────────────────────────────────── 
  function getCardWidth() {
    const left = getContainerLeft();
    const usable = wrapper.offsetWidth - left;
    const full = getFullCardsInView();
    const peek = getPeekFraction();
    const gap = getGap();
    return (usable - full * gap) / (full + peek);
  }

  function getSlideOffset() {
    return currentIndex * (getCardWidth() + getGap());
  }

  function setCardWidths() {
    const w = getCardWidth();
    track.querySelectorAll('.product-card').forEach(function (card) {
      card.style.flex = '0 0 ' + w + 'px';
      card.style.minWidth = w + 'px';
    });
    // Also sync the CSS gap to match JS gap
    track.style.gap = getGap() + 'px';
  }

  // ─── Progress indicator ───────────────────────────────────────────────────
  function updateProgress() {
    const progressEl = document.querySelector('.carousel__progress');
    if (!progressEl) return;

    const activeSeg = Math.min(currentIndex + getFullCardsInView(), totalItems);

    progressEl.innerHTML = '';
    for (var i = 1; i <= totalItems; i++) {
      var seg = document.createElement('span');
      seg.className = 'carousel__progress-seg ' + (i === activeSeg ? 'active' : 'rest');
      progressEl.appendChild(seg);
    }
  }

  // ─── Button states ────────────────────────────────────────────────────────
  function updateNav() {
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= getMaxIndex();
  }

  // ─── Slide ────────────────────────────────────────────────────────────────
  function slideTo(newIndex, animate) {
    currentIndex = Math.max(0, Math.min(newIndex, getMaxIndex()));
    track.style.transition = (animate === false) ? 'none' : 'transform 300ms ease';
    track.style.transform = 'translateX(-' + getSlideOffset() + 'px)';
    updateNav();
    updateProgress();
  }

  // ─── Events ───────────────────────────────────────────────────────────────
  prevBtn.addEventListener('click', function () { slideTo(currentIndex - 1); });
  nextBtn.addEventListener('click', function () { slideTo(currentIndex + 1); });

  // Touch swipe
  track.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', function (e) {
    const dist = touchStartX - e.changedTouches[0].clientX;
    if (dist > 50) slideTo(currentIndex + 1);
    else if (dist < -50) slideTo(currentIndex - 1);
  });

  // Resize
  let resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      applyWrapperPadding();
      currentIndex = Math.min(currentIndex, getMaxIndex());
      setCardWidths();
      slideTo(currentIndex, false);
    }, 150);
  });

  // ─── Init ─────────────────────────────────────────────────────────────────
  applyWrapperPadding();
  setCardWidths();
  slideTo(0);
}

const Carousel = { init: initCarousel };
export default Carousel;