// main.js — Starts the app: fetches data, shows skeletons, renders content

import Api        from './api.js';
import Components from './components.js';
import Carousel   from './carousel.js';

// ─── Get page placeholders ────────────────────────────────────────────────────
const navPlaceholder      = document.getElementById('nav-placeholder');
const heroPlaceholder     = document.getElementById('hero-placeholder');
const featuresPlaceholder = document.getElementById('features-placeholder');
const errorContainer      = document.getElementById('error-container');

// ─── Show skeletons while data loads ─────────────────────────────────────────
function showSkeletons() {
  // Nav skeleton
  navPlaceholder.innerHTML = `
    <nav class="navbar">
      <div class="container">
        <div class="navbar__inner">
          <div class="skeleton" style="width:110px; height:28px; border-radius:6px;"></div>
          <div style="display:flex; gap:2rem;">
            <div class="skeleton" style="width:70px; height:18px; border-radius:4px;"></div>
            <div class="skeleton" style="width:70px; height:18px; border-radius:4px;"></div>
          </div>
          <div class="skeleton" style="width:110px; height:38px; border-radius:999px;"></div>
        </div>
      </div>
    </nav>
  `;

  // Hero skeleton
  heroPlaceholder.innerHTML = Components.renderHeroSkeleton();

  // Features skeleton
  featuresPlaceholder.innerHTML = Components.renderFeaturesSkeleton();
}

// ─── Show error message with a Retry button ───────────────────────────────────
function showError(message) {
  errorContainer.innerHTML = '';
  const errorEl = Components.renderError(message, startApp); // retry = run startApp again
  errorContainer.appendChild(errorEl);
}

// ─── Clear any previous error ────────────────────────────────────────────────
function clearError() {
  errorContainer.innerHTML = '';
}

// ─── Main function: fetch everything and render ───────────────────────────────
async function startApp() {
  clearError();
  showSkeletons();

  try {
    // Fetch all three sections at the same time
    const [nav, hero, features] = await Promise.all([
      Api.getNavigation(),
      Api.getHeroContent(),
      Api.getFeaturesContent(),
    ]);

    // Render navbar
    navPlaceholder.innerHTML = Components.renderNavbar(nav);

    // Render hero
    heroPlaceholder.innerHTML = Components.renderHero(hero);

    // Render features
    featuresPlaceholder.innerHTML = Components.renderFeatures(features);

    // Start the carousel (needs to run after features HTML is in the page)
    Carousel.init(features.carousel, features.products.length);

  } catch (error) {
    console.error('Failed to load page content:', error);
    showError(error.message || 'Unable to load the page. Please try again.');
  }
}

// ─── Run when the page is ready ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', startApp);
