/* ECF tap-to-enlarge lightbox: click any picture (not the logo) to enlarge. */
(function () {
  var style = document.createElement('style');
  style.textContent =
    'img.ecf-zoomable{cursor:zoom-in}' +
    '#ecf-lightbox{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;flex-direction:column;background:rgba(1,20,45,.94);padding:20px;box-sizing:border-box}' +
    '#ecf-lightbox.open{display:flex}' +
    '#ecf-lightbox img{max-width:96vw;max-height:84vh;width:auto;height:auto;object-fit:contain;background:#fff;border-radius:10px;box-shadow:0 12px 48px rgba(0,0,0,.55)}' +
    '#ecf-lightbox figcaption{color:#eaf6fb;font:15px/1.45 Inter,system-ui,sans-serif;text-align:center;margin-top:14px;max-width:900px}' +
    '#ecf-lightbox-close{position:absolute;top:14px;right:18px;width:44px;height:44px;border:2px solid #97E7F5;border-radius:50%;background:#01377D;color:#fff;font-size:24px;line-height:1;cursor:pointer}';
  document.head.appendChild(style);

  var box = document.createElement('div');
  box.id = 'ecf-lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Enlarged picture');
  box.innerHTML = '<button id="ecf-lightbox-close" aria-label="Close enlarged picture">&times;</button><img alt=""><figcaption></figcaption>';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  var cap = box.querySelector('figcaption');
  var lastFocus = null;

  function close() {
    box.classList.remove('open');
    big.removeAttribute('src');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  function open(img) {
    lastFocus = img;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    var fig = img.closest('figure');
    var fc = fig ? fig.querySelector('figcaption') : null;
    cap.textContent = fc ? fc.textContent : (img.alt || '');
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
    box.querySelector('#ecf-lightbox-close').focus();
  }
  box.addEventListener('click', function (e) { if (e.target === box || e.target.id === 'ecf-lightbox-close') close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) close(); });

  document.querySelectorAll('img').forEach(function (img) {
    var src = img.getAttribute('src') || '';
    if (src.indexOf('logo.svg') !== -1 || img.closest('.logo') || img.closest('.logobox')) return;
    img.classList.add('ecf-zoomable');
    img.title = 'Tap to enlarge';
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Enlarge picture: ' + (img.alt || 'picture'));
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); } });
  });
})();
