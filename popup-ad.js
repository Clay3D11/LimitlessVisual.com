// Pop-up ad (#studio-ad in index.html, styles in popup-ad.css).
// Like the Studio site's pop-up ad: shows on every page load, 1.2s after
// the page opens. Never on top of another open dialog, the project cart,
// or the mobile menu.
(() => {
  const ad = document.getElementById('studio-ad');
  if (!ad || typeof ad.showModal !== 'function') return;

  const FIRST_DELAY = 1200; // ms after load (same as the Studio site)
  const RETRY_DELAY = 3000; // ms between checks while the visitor is busy
  const video = ad.querySelector('video');

  // Coming back from Stripe checkout: don't interrupt with an ad
  if (new URLSearchParams(location.search).has('checkout')) return;

  const visitorIsBusy = () =>
    document.hidden ||
    document.querySelector('dialog[open]') ||
    document.body.classList.contains('cart-open') ||
    document.body.classList.contains('menu-open');

  const openAd = () => {
    if (visitorIsBusy()) {
      setTimeout(openAd, RETRY_DELAY);
      return;
    }
    if (video && !video.src) video.src = video.dataset.src;
    ad.showModal();
    video?.play().catch(() => {});
  };

  ad.addEventListener('close', () => video?.pause());

  // Close buttons, lanes (script.js opens their pricing dialog) and CTAs
  ad.querySelectorAll('[data-ad-close]').forEach((element) => {
    element.addEventListener('click', () => ad.close());
  });

  // Click on the backdrop closes it
  ad.addEventListener('click', (event) => {
    if (event.target === ad) ad.close();
  });

  setTimeout(openAd, FIRST_DELAY);
})();
