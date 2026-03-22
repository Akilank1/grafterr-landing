// components.js — Builds HTML strings for each section

// ─── Navbar ───────────────────────────────────────────────────────────────────
function renderNavbar(nav) {
  const linkItems = nav.links.map(function (link) {
    return `<li><a class="navbar__link" href="${link.href}">${link.label}</a></li>`;
  }).join('');

  return `
    <nav class="navbar" role="navigation" aria-label="Main navigation">
      <div class="container">
        <div class="navbar__inner">
          <a href="/" class="navbar__logo" aria-label="${nav.logo.alt}">
            <span>${nav.logo.alt}</span>
          </a>
          <ul class="navbar__links" role="list">${linkItems}</ul>
          <a href="${nav.cta.href}" class="btn btn-gradient navbar__cta">${nav.cta.label}</a>
        </div>
      </div>
    </nav>
  `;
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function renderHero(hero) {
  return `
    <section class="hero" aria-label="Hero">
      <div class="floating-shapes" aria-hidden="true">
        <div class="shape shape--teardrop"> 
          <svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 40 L0 40 A40 40 0 0 1 80 40 Z" fill="#4ECDC4"/>
          </svg>
        </div>
        <div class="shape shape--rectangle">
        <svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
  <path d="M0 80 L0 20 A60 60 0 0 1 60 80 Z" fill="#FF6B6B"/>
</svg></div>
      </div>
      <div class="container">
        <div class="hero__inner fade-in">
          <h1 class="hero__headline">
            <span>${hero.headlinePrefix}</span>
            <span class="hero__headline--gradient">${hero.headlineGradient}</span>
          </h1>
          <p class="hero__subheadline">${hero.subheadline}</p>
          <a href="${hero.cta.href}" class="btn btn-gradient">${hero.cta.label}</a>
        </div>
      </div>
    </section>
  `;
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function renderProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-card__label">${product.name}</div>
      <div class="product-card__image-wrapper">
        <img
          class="product-card__image"
          src="${product.image}"
          alt="${product.alt}"
          loading="lazy"
        />
      </div>
    </article>
  `;
}

// ─── Features Section ─────────────────────────────────────────────────────────
function renderFeatures(features) {
  const allCards = features.products.map(renderProductCard).join('');

  return `
    <section class="features" aria-label="Features"> 

      <div class="features__inner">

        <!-- Heading stays within container -->
        <header class="features__header fade-in">
          <h2 class="features__title">
            ${features.title}
            <span class="features__title--accent">${features.titleAccent}</span>
            ${features.titleSuffix}
          </h2>
          <p class="features__subtitle">${features.subtitle}</p>
        </header>

        <!--
          Progress indicator — 3 equal segments, one per card.
          Only the active card's segment is dark. JS renders them on init.
        -->
        <div class="carousel__progress" aria-hidden="true"></div>

        <!-- Full-bleed carousel -->
        <div class="features__carousel fade-in">
          <div class="carousel" id="products-carousel">
            <div class="carousel__track-wrapper">
              <div class="carousel__track" id="carousel-track">
                ${allCards}
              </div>
            </div>

            <!-- Buttons — centered below cards, always visible -->
            <nav class="carousel__nav" aria-label="Carousel navigation">
              <button class="carousel__btn" id="carousel-prev" aria-label="Previous product">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              <button class="carousel__btn" id="carousel-next" aria-label="Next product">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </nav>

          </div>
        </div>

      </div>
    </section>
  `;
}

// ─── Skeletons ────────────────────────────────────────────────────────────────
function renderHeroSkeleton() {
  return `
    <section class="hero" aria-busy="true">
      <div class="container">
        <div class="hero__inner">
          <div class="skeleton skeleton-hero__title-1"></div>
          <div class="skeleton skeleton-hero__title-2"></div>
          <div class="skeleton skeleton-hero__sub-1"></div>
          <div class="skeleton skeleton-hero__sub-2"></div>
          <div class="skeleton skeleton-hero__btn"></div>
        </div>
      </div>
    </section>
  `;
}

function renderFeaturesSkeleton() {
  const cards = Array.from({ length: 3 }, function () {
    return `
      <div class="skeleton-card">
        <div class="skeleton skeleton-card__label"></div>
        <div class="skeleton skeleton-card__image"></div>
      </div>
    `;
  }).join('');

  return `
    <section class="features" aria-busy="true">
      <div class="features__inner">
        <div class="features__header">
          <div class="skeleton skeleton-features__title"></div>
          <div class="skeleton skeleton-features__subtitle"></div>
          <div class="skeleton skeleton-features__subtitle-2" style="margin-top:0.5rem"></div>
        </div>
        <div style="display:flex;gap:1.5rem;margin-top:2rem;padding:0 var(--container-padding);">
          ${cards}
        </div>
      </div>
    </section>
  `;
}

// ─── Error ────────────────────────────────────────────────────────────────────
function renderError(message, onRetryClick) {
  const el = document.createElement('div');
  el.className = 'error-overlay active';
  el.setAttribute('role', 'alert');
  el.innerHTML = `
    <div class="error-icon" aria-hidden="true">⚠️</div>
    <h2>Something went wrong</h2>
    <p>${message || "We couldn't load the page content. Please try again."}</p>
    <button class="btn-retry" id="retry-btn">Try again</button>
  `;
  el.querySelector('#retry-btn').addEventListener('click', onRetryClick);
  return el;
}

const Components = {
  renderNavbar, renderHero, renderFeatures, renderProductCard,
  renderHeroSkeleton, renderFeaturesSkeleton, renderError,
};

export default Components;