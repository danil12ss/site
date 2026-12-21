/* Yandex Metrika — shared by all eight pages. */
(function (w, d) {
  const id = 115240879;
  if (w.lbMetrika115240879 || d.querySelector('script[src*="mc.yandex.ru/metrika/tag.js?id=115240879"]')) return;
  w.lbMetrika115240879 = true;
  if (!w.ym) {
    w.ym = function () { (w.ym.a = w.ym.a || []).push(arguments); };
    w.ym.l = Date.now();
  }
  if (!d.querySelector('script[src*="mc.yandex.ru/metrika/tag.js"]')) {
    const tag = d.createElement('script');
    tag.async = true;
    tag.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + id;
    d.head.appendChild(tag);
  }
  w.ym(id, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: false
  });
})(window, document);

(function () {
  const start = () => {
    (function () {
      const menu = document.querySelector('.lb-menu');
      const modal = document.getElementById('lb-bonus-modal');
      const chest = document.querySelector('.floating-chest');
      const closeButton = modal.querySelector('.lb-modal__close');
      const action = modal.querySelector('.lb-modal__btn');
      const page = document.querySelector('.page');
      let lastFocus, timer;

      function showBonus() {
        clearTimeout(timer);
        if (modal.classList.contains('is-open')) return;
        lastFocus = document.activeElement;
        menu.open = false;
        modal.classList.add('is-open');
        if (page) page.inert = true;
        chest.inert = true;
        closeButton.focus({preventScroll:true});
      }
      function hideBonus() {
        modal.classList.remove('is-open');
        if (page) page.inert = false;
        chest.inert = false;
        const target = lastFocus && lastFocus !== document.body && lastFocus.getClientRects().length ? lastFocus : chest;
        target.focus({preventScroll:true});
      }
      chest.addEventListener('click',showBonus);
      modal.querySelectorAll('[data-lb-modal-close]').forEach(node => node.addEventListener('click',hideBonus));
      document.addEventListener('keydown', function(e) {
        if (modal.classList.contains('is-open')) {
          if (e.key === 'Escape') hideBonus();
          if (e.key === 'Tab') {
            e.preventDefault();
            (document.activeElement === closeButton ? action : closeButton).focus();
          }
        } else if (e.key === 'Escape' && menu.open) {
          menu.open=false;
          menu.querySelector('summary').focus();
        }
      });
      document.addEventListener('click', function(e) {
        if (!menu.contains(e.target) || e.target.closest('a')) menu.open=false;
      });
      document.querySelectorAll('.accordion-header').forEach(button=>{
        button.addEventListener('click',function(){
          let expanded = button.parentElement.classList.toggle('active');
          button.setAttribute('aria-expanded',String(expanded));
          button.nextElementSibling.inert = !expanded;
          button.nextElementSibling.setAttribute('aria-hidden',String(!expanded));
        });
      });
      // Only open automatically on the landing page, once per tab.
      if (document.body.hasAttribute('data-home')) {
        const key='lb-first-view';
        let seen=false;
        try { seen=sessionStorage.getItem(key)==='yes'; } catch(e) {}
        if (!seen && !location.hash) {
          timer=setTimeout(function(){
            if (document.hidden || menu.open || window.scrollY>80 || document.activeElement !== document.body) return;
            try { sessionStorage.setItem(key,'yes'); } catch(e) {}
            showBonus();
          },5000);
          document.addEventListener('pointerdown',()=>clearTimeout(timer),{once:true});
          document.addEventListener('keydown',()=>clearTimeout(timer),{once:true});
        }
      }
    })();

  };
  if (document.documentElement.hasAttribute('data-lb-entry')) {
    window.addEventListener('lb-admitted', start, {once:true});
  } else start();
})();
