// api.js — Loads content from content.json with a simulated delay

// Helper: wait for a random time between 1000ms and 1500ms
function simulateDelay() {
  const ms = Math.floor(Math.random() * 500) + 1000;
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

// Helper: fetch and parse content.json (cached after first load)
let cachedContent = null;

async function loadContent() {
  if (cachedContent) return cachedContent;

  const response = await fetch('./data/content.json');

  if (!response.ok) {
    throw new Error('Could not load content.json — ' + response.status);
  }

  cachedContent = await response.json();
  return cachedContent;
}

// Get navigation data
async function getNavigation() {
  await simulateDelay();
  const content = await loadContent();
  return content.navigation;
}

// Get hero section data
async function getHeroContent() {
  await simulateDelay();
  const content = await loadContent();
  return content.hero;
}

// Get features section data (includes products + carousel config)
async function getFeaturesContent() {
  await simulateDelay();
  const content = await loadContent();
  return {
    ...content.featuresSection,
    carousel: content.carousel,
  };
}

const Api = { getNavigation, getHeroContent, getFeaturesContent };

export default Api;
