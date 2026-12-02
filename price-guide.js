// Walker Bathrooms — Page 2 (price guide)
// The calendar section is ALWAYS visible. Card buttons only anchor-scroll to #calendar.

document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

const label = document.getElementById('selected-tier');

document.querySelectorAll('[data-tier]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tier = btn.getAttribute('data-tier');
    try { sessionStorage.setItem('selectedTier', tier); } catch (e) { /* storage unavailable */ }
    if (label) {
      label.textContent = `You're interested in: ${tier}`;
      label.classList.add('is-visible');
    }
    // TODO: pass selected tier into the GHL calendar embed's hidden field
    // (e.g. a custom field / URL parameter on the calendar iframe src) once the embed is added.
  });
});
